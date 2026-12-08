import { test, expect } from "@playwright/test";

// ============================================================
// LOGIN PAGE END-TO-END
// Covers: successful and unsuccessful login, the forgot password
// and create account links, navigation, and footer contact information.
//
// Credentials: set PW_USER_EMAIL and PW_USER_PASSWORD for a
// regular test user in the environment or frontend/.env.
// ============================================================

const BASE_URL = process.env.PW_BASE_URL || "http://localhost:5173";
const EMAIL = process.env.PW_USER_EMAIL;
const PASSWORD = process.env.PW_USER_PASSWORD;

test.use({
  baseURL: BASE_URL,

  // Desktop dimensions so the navigation bar links are visible
  viewport: {
    width: 1440,
    height: 900,
  },
  storageState: { cookies: [], origins: [] },
});

// Identify the Supabase password-login response.
function isLoginResponse(response) {
  const url = new URL(response.url());

  return (
    url.pathname === "/auth/v1/token" &&
    url.searchParams.get("grant_type") === "password" &&
    response.request().method() === "POST"
  );
}

test.describe("King's Soap - Login Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/login");
  });

  // LOGIN-001: Regular user login
  test("LOGIN-001: Regular user logs in and is redirected to the home page", async ({ page }) => {
    test.skip(
      !EMAIL || !PASSWORD,
      "Set PW_USER_EMAIL and PW_USER_PASSWORD to run the login test."
    );

    await page
      .getByPlaceholder("Email Address", { exact: true })
      .fill(EMAIL);

    await page
      .getByPlaceholder("Password", { exact: true })
      .fill(PASSWORD);

    const [response] = await Promise.all([
      page.waitForResponse(isLoginResponse, { timeout: 20_000 }),
      page
        .getByRole("button", { name: "Log In", exact: true })
        .click(),
    ]);

    expect(
      response.ok(),
      `Login returned HTTP ${response.status()}`
    ).toBe(true);

    const body = await response.json();
    expect(body.user.app_metadata?.role).not.toBe("admin");

    await expect(page).toHaveURL(new URL("/", BASE_URL).href, {
      timeout: 15_000,
    });

    await expect(
      page.getByRole("button", { name: "Account menu", exact: true })
    ).toBeVisible();
  });

  test("LOGIN-006: Invalid credentials show an error and stay on the login page", async ({ page }) => {
    await page.route("**/auth/v1/token**", async (route) => {
      const request = route.request();
      const url = new URL(request.url());
      if (request.method() !== "POST" || url.searchParams.get("grant_type") !== "password") {
        await route.continue();
        return;
      }

      await route.fulfill({
        status: 400,
        contentType: "application/json",
        body: JSON.stringify({
          code: "invalid_credentials",
          message: "Invalid login credentials",
        }),
      });
    });

    await page.getByPlaceholder("Email Address", { exact: true }).fill("invalid@example.com");
    await page.getByPlaceholder("Password", { exact: true }).fill("incorrect-password");

    const [response] = await Promise.all([
      page.waitForResponse(isLoginResponse),
      page.getByRole("button", { name: "Log In", exact: true }).click(),
    ]);

    expect(response.status()).toBe(400);
    await expect(page.getByText("Invalid login credentials", { exact: true })).toBeVisible();
    await expect(page).toHaveURL(/\/login\/?$/i);
    await expect(page.getByRole("button", { name: "Account menu", exact: true })).toHaveCount(0);
  });

  // LOGIN-002: Forgot Password Navigation
  test("LOGIN-002: Forgot Password option navigates to the forgot password page", async ({ page }) => {
    await page
      .getByRole("link", { name: "Forgot Password?", exact: true })
      .click();

    await expect(page).toHaveURL(/\/emailToPWReset\/?$/i);

    await expect(
      page.getByRole("heading", { name: "Reset Your Password", exact: true })
    ).toBeVisible();

    await expect(
      page.getByPlaceholder("Enter your email", { exact: true })
    ).toBeVisible();
  });

  // LOGIN-003: Create Account Navigation
  test("LOGIN-003: Create an account option navigates to the create account page", async ({ page }) => {
    await page
      .getByRole("link", { name: "Create an account", exact: true })
      .click();

    await expect(page).toHaveURL(/\/createaccount\/?$/i);

    await expect(
      page.getByRole("button", { name: "Create Account", exact: true })
    ).toBeVisible();

    await expect(
      page.getByPlaceholder("user@example.com", { exact: true })
    ).toBeVisible();
  });

  // LOGIN-004: Site Navigation Bar
  test("LOGIN-004: Site navigation bar renders and navigates", async ({ page }) => {
    const navbar = page.getByRole("navigation");

    await expect(navbar).toBeVisible();

    // Verify the public navigation links are visible
    for (const name of ["Home", "Shop", "About", "Log In"]) {
      await expect(
        navbar.getByRole("link", { name, exact: true })
      ).toBeVisible();
    }

    // Verify the shopping cart link is visible
    await expect(navbar.locator('a[href="/cart"]')).toBeVisible();

    // Verify a navigation link actually routes
    await navbar.getByRole("link", { name: "Shop", exact: true }).click();
    await expect(page).toHaveURL(/\/shop\/?$/i);
  });

  // LOGIN-005: Footer Contact Information
  test("LOGIN-005: Footer features contact information", async ({ page, context }) => {
    const footer = page.locator("footer");

    await expect(footer).toBeVisible();

    // Verify the Contact Us heading
    await expect(
      footer.getByRole("heading", { name: "Contact Us", exact: true })
    ).toBeVisible();

    for (const url of [
      "https://maps.google.com/maps?q=Sacramento+CA",
      "https://instagram.com/kingssoap",
    ]) {
      await context.route(url, (route) =>
        route.fulfill({ status: 200, contentType: "text/html", body: "" })
      );
      const link = footer.locator(`a[href="${url}"]`);
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute("target", "_blank");
      const [popup] = await Promise.all([
        page.waitForEvent("popup"),
        link.click(),
      ]);
      await expect(popup).toHaveURL(url);
      await popup.close();
    }

    const sendButton = footer.getByRole("button", { name: "Send Message", exact: true });
    await expect(sendButton).toHaveCount(0);
    await footer.getByRole("button", { name: "Open contact form", exact: true }).click();
    await expect(sendButton).toBeVisible();
    await expect(footer.getByPlaceholder("Enter your message")).toBeVisible();
    await footer.getByRole("button", { name: "×", exact: true }).click();
    await expect(sendButton).toHaveCount(0);
  });
});
