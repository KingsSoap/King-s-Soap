import { test, expect } from '@playwright/test';

const BASE_URL = process.env.PW_BASE_URL || 'http://localhost:5173';
const product = {
  id: 'cart-test-product',
  name: 'Lavender Soap',
  price: 8,
  stock: 5,
  image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20'%3E%3Crect width='20' height='20' fill='%238B6B4A'/%3E%3C/svg%3E",
};
const testUser = {
  id: '00000000-0000-4000-8000-000000000001',
  email: 'cart-test@example.com',
  app_metadata: { role: 'authenticated', provider: 'email', providers: ['email'] },
  user_metadata: { first_name: 'Cart' },
  aud: 'authenticated',
};

async function setUpCart(page, signedIn) {
  let quantity = 1;
  let cartDeleted = false;

  if (signedIn) {
    const token = [
      Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url'),
      Buffer.from(JSON.stringify({ sub: testUser.id, role: 'authenticated', exp: Math.floor(Date.now() / 1000) + 3600 })).toString('base64url'),
      'test-signature',
    ].join('.');

    await page.route('**/auth/v1/**', async (route) => {
      const { pathname } = new URL(route.request().url());
      const method = route.request().method();
      if (pathname === '/auth/v1/token' && method === 'POST') {
        await route.fulfill({
          json: {
            access_token: token,
            token_type: 'bearer',
            expires_in: 3600,
            refresh_token: 'test-refresh-token',
            user: testUser,
          },
        });
      } else if (pathname === '/auth/v1/user' && method === 'GET') {
        await route.fulfill({ json: testUser });
      } else {
        throw new Error(`Unexpected authentication request: ${method} ${pathname}`);
      }
    });

    await page.route('**/rest/v1/cart?*', async (route) => {
      const method = route.request().method();
      if (method === 'GET') {
        await route.fulfill({
          json: [{
            id: 'cart-test-row',
            quantity,
            product_ID: product.id,
            product: {
              id: product.id,
              name: product.name,
              price: product.price,
              stock: product.stock,
              product_images: [{ image_url: product.image, display_order: 0 }],
            },
          }],
        });
      } else if (method === 'PATCH') {
        quantity = route.request().postDataJSON().quantity;
        await route.fulfill({ status: 204 });
      } else if (method === 'DELETE') {
        cartDeleted = true;
        await route.fulfill({ status: 204 });
      } else {
        throw new Error(`Unexpected cart request: ${method}`);
      }
    });

    await page.goto('/login');
    await page.getByPlaceholder('Email Address', { exact: true }).fill(testUser.email);
    await page.getByPlaceholder('Password', { exact: true }).fill('test-password');
    await page.getByRole('button', { name: 'Log In', exact: true }).click();
    await expect(page.getByRole('button', { name: 'Account menu' })).toBeVisible();
  } else {
    await page.goto('/');
    await page.evaluate((item) => {
      localStorage.setItem('guestCart', JSON.stringify([{ ...item, quantity: 1 }]));
    }, product);
  }

  await page.goto('/cart');
  await expect(page.getByRole('link', { name: product.name, exact: true })).toBeVisible();
  return { wasCartDeleted: () => cartDeleted };
}

test.describe('Cart products and simulated checkout', () => {
  test.use({
    baseURL: BASE_URL,
    storageState: { cookies: [], origins: [] },
    viewport: { width: 1440, height: 900 },
  });

  for (const signedIn of [false, true]) {
    const customer = signedIn ? 'signed-in user' : 'guest';

    test(`${customer} can view and update a cart item`, async ({ page }) => {
      await setUpCart(page, signedIn);

      const image = page.getByRole('img', { name: product.name, exact: true });
      await expect(image).toBeVisible();
      await expect(image).toHaveAttribute('src', product.image);
      await expect(page.getByRole('link', { name: product.name, exact: true })).toBeVisible();
      await expect(page.getByText('$8.00', { exact: true })).toBeVisible();

      const increase = page.getByRole('button', { name: `Increase quantity of ${product.name}` });
      const decrease = page.getByRole('button', { name: `Decrease quantity of ${product.name}` });
      const quantity = increase.locator('..').locator('span');
      const total = page.getByRole('heading', { name: /Estimated Total:/ });

      await expect(quantity).toHaveText('1');
      await expect(decrease).toBeDisabled();
      await expect(total).toHaveText('Estimated Total: $8.00');
      await increase.click();
      await expect(quantity).toHaveText('2');
      await expect(total).toHaveText('Estimated Total: $16.00');

      await page.reload();
      await expect(quantity).toHaveText('2');
      await expect(total).toHaveText('Estimated Total: $16.00');
      await decrease.click();
      await expect(quantity).toHaveText('1');
      await expect(total).toHaveText('Estimated Total: $8.00');
    });

    for (const checkoutType of ['shipping', 'pickup']) {
      test(`${customer} completes a simulated ${checkoutType} checkout`, async ({ page }) => {
        const cart = await setUpCart(page, signedIn);
        const checkoutPath = '/__test_checkout';
        const sessionId = 'test-checkout-session';

        await page.route('**/api/checkout/create-session', async (route) => {
          await route.fulfill({
            json: { url: new URL(checkoutPath, BASE_URL).href },
          });
        });
        await page.route(`**${checkoutPath}`, async (route) => {
          await route.fulfill({
            contentType: 'text/html',
            body: `<a href="/paymentSuccessful?session_id=${sessionId}">Complete simulated payment</a>`,
          });
        });
        await page.route(`**/api/checkout/orders/by-session/${sessionId}`, async (route) => {
          await route.fulfill({
            json: {
              order: {
                total_amount: 16,
                order_items: [{ id: 'order-item', quantity: 2, products: { name: product.name } }],
              },
            },
          });
        });

        await page.getByRole('button', { name: `Increase quantity of ${product.name}` }).click();
        await expect(page.getByRole('heading', { name: /Estimated Total:/ })).toHaveText('Estimated Total: $16.00');
        if (!signedIn) {
          await page.getByLabel('Email Address').fill('guest@example.com');
        } else {
          await expect(page.getByLabel('Email Address')).toHaveCount(0);
        }

        const [request] = await Promise.all([
          page.waitForRequest('**/api/checkout/create-session'),
          page.getByRole('button', {
            name: checkoutType === 'shipping' ? 'Shipping Checkout' : 'Local Pickup Checkout',
          }).click(),
        ]);
        const payload = request.postDataJSON();
        expect(payload.checkoutType).toBe(checkoutType);
        expect(payload.email).toBe(signedIn ? testUser.email : 'guest@example.com');
        if (signedIn) {
          expect(payload.userId).toBe(testUser.id);
          expect(request.headers().authorization).toMatch(/^Bearer /);
        } else {
          expect(payload.userId).toMatch(/^guest_/);
          expect(payload.items).toMatchObject([{ id: product.id, quantity: 2 }]);
        }

        await page.getByRole('link', { name: 'Complete simulated payment' }).click();
        await expect(page.getByRole('heading', { name: 'Payment Successful!' })).toBeVisible();
        await expect(page.getByText(`${product.name} x2`)).toBeVisible();
        await expect(page.getByText('$16.00', { exact: true })).toBeVisible();
        if (signedIn) {
          await expect.poll(cart.wasCartDeleted).toBe(true);
        } else {
          await expect.poll(() => page.evaluate(() => localStorage.getItem('guestCart'))).toBeNull();
        }
      });
    }
  }
});

test.describe('Cart UI and Checkout Edge Case Tests', () => {

  test.beforeEach(async ({ page }) => {
    // Navigate to local app
    await page.goto('http://localhost:5173');
    // Ensure localStorage is cleared so we start with an empty cart
    await page.evaluate(() => localStorage.clear());
    // Open the Cart page/overlay
    await page.goto('http://localhost:5173/cart');
  });

  test('Empty Cart UI elements and initial states are visible', async ({ page }) => {
    // 1. Verify Header and Empty Message
    await expect(page.locator('h1', { hasText: 'Your Cart' })).toBeVisible();
    await expect(page.locator('text=Your cart is empty.')).toBeVisible();

    // 2. Verify Estimated Total text and subtext
    const totalHeading = page.locator('h2', { hasText: 'Estimated Total:' });
    await expect(totalHeading).toBeVisible();
    await expect(totalHeading).toHaveText('Estimated Total: $0.00');
    await expect(page.locator('text=Shipping and taxes calculated at checkout')).toBeVisible();
  });

  test('Checkout buttons are disabled when the cart is empty', async ({ page }) => {
    // Verify Shipping Checkout button is disabled
    const shippingBtn = page.getByRole('button', { name: 'Shipping Checkout' });
    await expect(shippingBtn).toBeVisible();
    await expect(shippingBtn).toBeDisabled();

    // Verify Local Pickup Checkout button is disabled
    const pickupBtn = page.getByRole('button', { name: 'Local Pickup Checkout' });
    await expect(pickupBtn).toBeVisible();
    await expect(pickupBtn).toBeDisabled();
  });

  test('Guest email input field and instructions render correctly', async ({ page }) => {
    // Verify Email label, red asterisk, and helper instructions
    await expect(page.locator('label[for="guest-email"]')).toHaveText('Email Address *');
    await expect(page.locator('text=Required for order confirmation & receipt')).toBeVisible();

    // Test typing an email into the input
    const emailInput = page.locator('#guest-email');
    await expect(emailInput).toBeVisible();
    await emailInput.fill('stevenavarrojr@gmail.com');
    await expect(emailInput).toHaveValue('stevenavarrojr@gmail.com');
  });

  test('Discount code elements and disabled empty apply button work correctly', async ({ page }) => {
    // Verify Discount Code heading and input placeholder
    await expect(page.locator('label[for="discount-code"]')).toHaveText('Discount Code');
    const discountInput = page.locator('#discount-code');
    await expect(discountInput).toBeVisible();
    await expect(discountInput).toHaveAttribute('placeholder', 'Enter code');

    // Verify Apply button is disabled when input is empty
    const applyBtn = page.getByRole('button', { name: 'Apply' });
    await expect(applyBtn).toBeVisible();
    await expect(applyBtn).toBeDisabled();

    // Type a code and check that Apply button becomes enabled
    await discountInput.fill('SOAP10');
    await expect(applyBtn).toBeEnabled();
  });

  test('Overlay close button dismisses or navigates back', async ({ page }) => {
    const closeBtn = page.getByRole('button', { name: 'Close cart' });
    await expect(closeBtn).toBeVisible();
    await closeBtn.click();
    await expect(page).toHaveURL('http://localhost:5173/shop');
    await expect(page.getByRole('heading', { name: 'Your Cart' })).not.toBeVisible();
  });

});