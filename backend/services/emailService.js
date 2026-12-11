/**
 * Email service using Brevo REST API
 */

export const sendBrevoEmail = async ({ to, subject, htmlContent, textContent }) => {
  const brevoApiKey = process.env.BREVO_API_KEY;
  const brevoSenderEmail = process.env.BREVO_SENDER_EMAIL || "info@kingssoap.com";
  const brevoSenderName = process.env.BREVO_SENDER_NAME || "King's Soap";

  if (!brevoApiKey) {
    console.warn("BREVO_API_KEY is not configured; skipping email dispatch.");
    return { success: false, reason: "BREVO_API_KEY missing" };
  }

  try {
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-key": brevoApiKey,
      },
      body: JSON.stringify({
        sender: {
          name: brevoSenderName,
          email: brevoSenderEmail,
        },
        to: Array.isArray(to) ? to : [{ email: to }],
        subject,
        ...(htmlContent ? { htmlContent } : {}),
        ...(textContent ? { textContent } : {}),
      }),
    });

    const result = await response.json();
    if (!response.ok) {
      console.error("Brevo API error:", result);
      return { success: false, error: result };
    }

    return { success: true, messageId: result.messageId };
  } catch (err) {
    console.error("Failed to connect to Brevo API:", err.message || err);
    return { success: false, error:  "Email service temporarily unavailable.", };
  }
};

/**
 * Send order confirmation to customer with a cancellation request link
 */
export const sendOrderConfirmationEmail = async ({
  customerEmail,
  customerName = "Customer",
  orderId,
  totalAmount,
  isPickup = false,
  cancellationToken,
}) => {
  if (!customerEmail) return;

  // Require a cancellation token before generating the email
  if (!cancellationToken) {
    throw new Error("Cancellation token is required.");
  }

  const clientUrl = process.env.CLIENT_URL?.replace(/\/+$/, "");

  if (!clientUrl) {
    throw new Error("CLIENT_URL is not configured.");
  }

  // Include the order ID and secure cancellation token in the link
  const cancellationUrl =
    `${clientUrl}/request-cancellation` +
    `?orderId=${encodeURIComponent(orderId)}` +
    `&token=${encodeURIComponent(cancellationToken)}`;

  const orderHistoryUrl = `${clientUrl}/orderHistory`;

  const fulfillment = isPickup
    ? "Local Pickup"
    : "Standard Shipping";

  const formattedTotal = `$${Number(totalAmount || 0).toFixed(2)}`;

  const paymentMessage =
    Number(totalAmount) === 0
      ? "No payment is required for this order. You will receive another email once your order has been accepted."
      : "Your payment has been authorized but has not yet been captured. You will receive another email once your order has been accepted.";

  // Prevent customer information from being interpreted as HTML
  const escapeHtml = (value) =>
    String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const subject =
    `King's Soap: Order Confirmation (#${orderId.slice(0, 8)})`;

  const textContent = `Hello ${customerName},

Thank you for placing an order with King's Soap! Your order has been received and is awaiting review.

Order ID: ${orderId}
Fulfillment: ${fulfillment}
Order Total: ${formattedTotal}
Status: ON HOLD

${paymentMessage}

Need to Cancel Your Order?

You may request a cancellation before your order is accepted.

Request Cancellation:
${cancellationUrl}

View Order History:
${orderHistoryUrl}

Thank you for shopping with King's Soap!`;

  const htmlContent = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; background-color: #ffffff; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; padding: 24px;">

      <h2 style="color: #8B6B4A; border-bottom: 2px solid #eaeaea; padding-bottom: 8px;">
        Your Order Has Been Received!
      </h2>

      <p>Hello <strong>${escapeHtml(customerName)}</strong>,</p>

      <p>
        Thank you for placing an order with King's Soap!
        Your order has been received and is awaiting review.
      </p>

      <div style="margin: 20px 0;">
        <p style="margin: 4px 0;">
          <strong>Order ID:</strong> ${escapeHtml(orderId)}
        </p>

        <p style="margin: 4px 0;">
          <strong>Fulfillment:</strong> ${fulfillment}
        </p>

        <p style="margin: 4px 0;">
          <strong>Order Total:</strong> ${formattedTotal}
        </p>

        <p style="margin: 4px 0;">
          <strong>Status:</strong>
          <span style="display: inline-block; background-color: #fef3c7; color: #92400e; padding: 2px 8px; border-radius: 4px; font-weight: bold; font-size: 12px;">
            ON HOLD
          </span>
        </p>
      </div>

      <p>
        ${paymentMessage}
      </p>

      <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid #eaeaea;">

        <h3 style="color: #8B6B4A; margin-top: 0;">
          Need to Cancel Your Order?
        </h3>

        <p>
          You may request a cancellation before your order is accepted.
        </p>

        <div style="text-align: center; margin-top: 24px;">
          <a href="${escapeHtml(cancellationUrl)}"
             style="display: inline-block; background-color: #8B6B4A; color: #ffffff; text-decoration: none; padding: 10px 20px; border-radius: 6px; font-weight: bold;">
            Request Cancellation
          </a>
        </div>

        <div style="text-align: center; margin-top: 16px;">
          <a href="${escapeHtml(orderHistoryUrl)}"
             style="display: inline-block; background-color: #ffffff; color: #8B6B4A; border: 1px solid #8B6B4A; text-decoration: none; padding: 10px 20px; border-radius: 6px; font-weight: bold;">
            View Order History
          </a>
        </div>

      </div>

      <p style="text-align: center; margin-top: 28px;">
        Thank you for shopping with King's Soap!
      </p>

    </div>
  `;

  return sendBrevoEmail({
    to: [{ email: customerEmail, name: customerName }],
    subject,
    htmlContent,
    textContent,
  });
};

/**
 * Send an order acceptance email to the customer
 */
export const sendOrderAcceptedEmail = async ({
  customerEmail,
  customerName = "Customer",
  orderId,
  totalAmount,
  isPickup = false,
  orderItems = [],
  subtotal = 0,
  salesTax = 0,
  shippingCost = 0,
  discountAmount = 0,
}) => {
  if (!customerEmail) return;

  const clientUrl = process.env.CLIENT_URL?.replace(/\/+$/, "");

  if (!clientUrl) {
    throw new Error("CLIENT_URL is not configured.");
  }

  const orderHistoryUrl = `${clientUrl}/orderHistory`;

  const fulfillment = isPickup
    ? "Local Pickup"
    : "Standard Shipping";

  const fulfillmentMessage = isPickup
    ? "You will receive another notification when your order is ready for pickup."
    : "You will receive another notification when your order has shipped.";

  const formatPrice = (amount) =>
    `$${Number(amount || 0).toFixed(2)}`;

  // Prevent customer and product information from being interpreted as HTML
  const escapeHtml = (value) =>
    String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const itemRows = orderItems
    .map(
      (item) => `
        <tr>
          <td style="padding: 12px 0; border-bottom: 1px solid #eaeaea;">
            ${escapeHtml(item.product_name)}
          </td>
          <td style="padding: 12px 8px; text-align: center; border-bottom: 1px solid #eaeaea;">
            ${escapeHtml(item.quantity)}
          </td>
          <td style="padding: 12px 0; text-align: right; border-bottom: 1px solid #eaeaea;">
            ${formatPrice(Number(item.unit_price) * Number(item.quantity))}
          </td>
        </tr>
      `
    )
    .join("");

  const textItems = orderItems
    .map(
      (item) =>
        `${item.product_name} x ${item.quantity}: ${formatPrice(
          Number(item.unit_price) * Number(item.quantity)
        )}`
    )
    .join("\n");

  const subject = `King's Soap: Order Accepted (#${orderId.slice(0, 8)})`;

  const textContent = `Hello ${customerName},

Your order from King's Soap has been accepted and is being prepared for fulfillment.

Order ID: ${orderId}
Fulfillment: ${fulfillment}

Order Details:
${textItems}

Subtotal: ${formatPrice(subtotal)}
${discountAmount > 0 ? `Discount: -${formatPrice(discountAmount)}\n` : ""}Sales Tax: ${formatPrice(salesTax)}
${isPickup ? "Local Pickup: Free" : `Shipping: ${formatPrice(shippingCost)}`}

Total Paid: ${formatPrice(totalAmount)}

Your payment has been successfully captured. ${fulfillmentMessage}

View Order History:
${orderHistoryUrl}

Thank you for shopping with King's Soap!`;

  const htmlContent = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; background-color: #ffffff; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; padding: 24px;">

      <h2 style="color: #8B6B4A; border-bottom: 2px solid #eaeaea; padding-bottom: 8px;">
        Your Order Has Been Accepted!
      </h2>

      <p>Hello <strong>${escapeHtml(customerName)}</strong>,</p>

      <p>
        Your order from King's Soap has been accepted and is being prepared for fulfillment.
      </p>

      <div style="margin: 20px 0;">
        <p style="margin: 4px 0;">
          <strong>Order ID:</strong> ${escapeHtml(orderId)}
        </p>
        <p style="margin: 4px 0;">
          <strong>Fulfillment:</strong> ${fulfillment}
        </p>
      </div>

      <h3 style="color: #8B6B4A; margin-top: 24px;">
        Order Details
      </h3>

      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <thead>
          <tr>
            <th style="text-align: left; padding: 8px 0; border-bottom: 2px solid #eaeaea;">
              Product
            </th>
            <th style="text-align: center; padding: 8px; border-bottom: 2px solid #eaeaea;">
              Qty
            </th>
            <th style="text-align: right; padding: 8px 0; border-bottom: 2px solid #eaeaea;">
              Price
            </th>
          </tr>
        </thead>
        <tbody>
          ${itemRows}
        </tbody>
      </table>

      <table style="width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 14px;">
        <tr>
          <td style="padding: 6px 0;">Subtotal</td>
          <td style="text-align: right;">
            ${formatPrice(subtotal)}
          </td>
        </tr>

        ${
          discountAmount > 0
            ? `
              <tr>
                <td style="padding: 6px 0;">Discount</td>
                <td style="text-align: right;">
                  -${formatPrice(discountAmount)}
                </td>
              </tr>
            `
            : ""
        }

        <tr>
          <td style="padding: 6px 0;">Sales Tax</td>
          <td style="text-align: right;">
            ${formatPrice(salesTax)}
          </td>
        </tr>

        <tr>
          <td style="padding: 6px 0;">
            ${isPickup ? "Local Pickup" : "Shipping"}
          </td>
          <td style="text-align: right;">
            ${isPickup ? "Free" : formatPrice(shippingCost)}
          </td>
        </tr>

        <tr>
          <td style="padding: 14px 0; border-top: 1px solid #dddddd; font-size: 18px; font-weight: bold; color: #8B6B4A;">
            Total Paid
          </td>
          <td style="text-align: right; border-top: 1px solid #dddddd; font-size: 20px; font-weight: bold; color: #8B6B4A;">
            ${formatPrice(totalAmount)}
          </td>
        </tr>
      </table>

      <p>
        Your payment has been successfully captured.
        ${fulfillmentMessage}
      </p>

      <div style="text-align: center; margin: 28px 0;">
        <a href="${escapeHtml(orderHistoryUrl)}"
           style="display: inline-block; background-color: #8B6B4A; color: #ffffff; text-decoration: none; padding: 10px 20px; border-radius: 6px; font-weight: bold;">
          View Order History
        </a>
      </div>

      <p style="text-align: center;">
        Thank you for shopping with King's Soap!
      </p>

    </div>
  `;

  return sendBrevoEmail({
    to: [{ email: customerEmail, name: customerName }],
    subject,
    htmlContent,
    textContent,
  });
};

/**
 * Send cancellation request notification to the store administrator
 */
export const sendCancellationRequestToAdmin = async ({ orderId, customerEmail }) => {
  const adminEmail = process.env.ADMIN_EMAIL || process.env.BREVO_SENDER_EMAIL || "kingssoaptesting01@gmail.com";

  const subject = `Action Required: Customer Requested Cancellation for Order #${orderId.slice(0, 8)}`;
  const textContent = `Hello Admin,

A customer has requested cancellation for an order that is currently ON HOLD:

Order ID: ${orderId}
Customer Email: ${customerEmail}

Please review this order in your Admin Orders dashboard and approve or cancel the order accordingly.`;

  const htmlContent = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
      <h3 style="color: #c53030;">Cancellation Requested by Customer</h3>
      <p>A customer has requested to cancel their order before approval:</p>
      <ul>
        <li><strong>Order ID:</strong> ${orderId}</li>
        <li><strong>Customer Email:</strong> ${customerEmail}</li>
      </ul>
      <p>Please log in to the Admin Dashboard to review and cancel or accept the order.</p>
    </div>
  `;

  return sendBrevoEmail({
    to: [{ email: adminEmail }],
    subject,
    htmlContent,
    textContent,
  });
};

/**
 * Send cancellation notice to the customer
 */
export const sendOrderCancelledEmail = async ({
  customerEmail,
  customerName = "Customer",
  orderId,
  isPickup = false,
  paymentOutcome,
}) => {
  if (!customerEmail) return;

  const clientUrl = process.env.CLIENT_URL?.replace(/\/+$/, "");

  if (!clientUrl) {
    throw new Error("CLIENT_URL is not configured.");
  }

  const orderHistoryUrl = `${clientUrl}/orderHistory`;

  const fulfillment = isPickup
    ? "Local Pickup"
    : "Standard Shipping";

  const paymentMessage =
    paymentOutcome === "refunded"
      ? "Your payment has been refunded to your original payment method."
      : paymentOutcome === "authorization_released"
        ? "Your payment authorization has been released, and you will not be charged."
        : paymentOutcome === "no_payment"
          ? "No payment was collected for this order."
          : "";

  // Prevent customer information from being interpreted as HTML
  const escapeHtml = (value) =>
    String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const subject =
    `King's Soap: Order Cancelled (#${orderId.slice(0, 8)})`;

  const textContent = `Hello ${customerName},

Your order from King's Soap has been cancelled and will no longer be processed for fulfillment.

Order ID: ${orderId}
Fulfillment: ${fulfillment}

${paymentMessage ? `${paymentMessage}\n\n` : ""}If you have any questions or concerns regarding your cancellation, please contact us directly.

View Order History:
${orderHistoryUrl}

Thank you for shopping with King's Soap!`;

  const htmlContent = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; background-color: #ffffff; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; padding: 24px;">

      <h2 style="color: #8B6B4A; border-bottom: 2px solid #eaeaea; padding-bottom: 8px;">
        Your Order Has Been Cancelled
      </h2>

      <p>Hello <strong>${escapeHtml(customerName)}</strong>,</p>

      <p>
        Your order from King's Soap has been cancelled and will no longer be processed for fulfillment.
      </p>

      <div style="margin: 20px 0;">
        <p style="margin: 4px 0;">
          <strong>Order ID:</strong> ${escapeHtml(orderId)}
        </p>

        <p style="margin: 4px 0;">
          <strong>Fulfillment:</strong> ${fulfillment}
        </p>
      </div>

      ${paymentMessage ? `<p>${paymentMessage}</p>` : ""}

      <p>
        If you have any questions or concerns regarding your cancellation, please contact us directly.
      </p>

      <div style="text-align: center; margin: 28px 0;">
        <a href="${escapeHtml(orderHistoryUrl)}"
           style="display: inline-block; background-color: #8B6B4A; color: #ffffff; text-decoration: none; padding: 10px 20px; border-radius: 6px; font-weight: bold;">
          View Order History
        </a>
      </div>

      <p style="text-align: center;">
        Thank you for shopping with King's Soap!
      </p>

    </div>
  `;

  return sendBrevoEmail({
    to: [{ email: customerEmail, name: customerName }],
    subject,
    htmlContent,
    textContent,
  });
};

/**
 * Send a cancellation without refund notice to the customer
 */
export const sendOrderCancelledWithoutRefundEmail = async ({
  customerEmail,
  customerName = "Customer",
  orderId,
  isPickup = false,
}) => {
  if (!customerEmail) return;

  const clientUrl = process.env.CLIENT_URL?.replace(/\/+$/, "");

  if (!clientUrl) {
    throw new Error("CLIENT_URL is not configured.");
  }

  const orderHistoryUrl = `${clientUrl}/orderHistory`;

  const fulfillment = isPickup
    ? "Local Pickup"
    : "Standard Shipping";

  // Prevent customer information from being interpreted as HTML
  const escapeHtml = (value) =>
    String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const subject =
    `King's Soap: Order Cancelled Without Refund (#${orderId.slice(0, 8)})`;

  const textContent = `Hello ${customerName},

Your order from King's Soap has been cancelled without a refund and will no longer be processed for fulfillment.

Order ID: ${orderId}
Fulfillment: ${fulfillment}

If you have any questions or concerns regarding your cancellation, please contact us directly.

View Order History:
${orderHistoryUrl}

Thank you for shopping with King's Soap!`;

  const htmlContent = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; background-color: #ffffff; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; padding: 24px;">

      <h2 style="color: #8B6B4A; border-bottom: 2px solid #eaeaea; padding-bottom: 8px;">
        Your Order Has Been Cancelled
      </h2>

      <p>Hello <strong>${escapeHtml(customerName)}</strong>,</p>

      <p>
        Your order from King's Soap has been cancelled without a refund and will no longer be processed for fulfillment.
      </p>

      <div style="margin: 20px 0;">
        <p style="margin: 4px 0;">
          <strong>Order ID:</strong> ${escapeHtml(orderId)}
        </p>

        <p style="margin: 4px 0;">
          <strong>Fulfillment:</strong> ${fulfillment}
        </p>
      </div>

      <p>
        If you have any questions or concerns regarding your cancellation, please contact us directly.
      </p>

      <div style="text-align: center; margin: 28px 0;">
        <a href="${escapeHtml(orderHistoryUrl)}"
           style="display: inline-block; background-color: #8B6B4A; color: #ffffff; text-decoration: none; padding: 10px 20px; border-radius: 6px; font-weight: bold;">
          View Order History
        </a>
      </div>

      <p style="text-align: center;">
        Thank you for shopping with King's Soap!
      </p>

    </div>
  `;

  return sendBrevoEmail({
    to: [{ email: customerEmail, name: customerName }],
    subject,
    htmlContent,
    textContent,
  });
};

/**
 * Send a shipping notification to the customer
 */
export const sendOrderShippedEmail = async ({
  customerEmail,
  customerName = "Customer",
  orderId,
  trackingNumber,
}) => {
  if (!customerEmail) return;

  const trackingUrl =
    `https://tools.usps.com/go/TrackConfirmAction?tLabels=${encodeURIComponent(trackingNumber || "")}`;

  const subject =
    `King's Soap: Order Shipped (#${orderId.slice(0, 8)})`;

  const textContent = `Hello ${customerName},

Great news! Your order from King's Soap has been shipped and is on its way to you.

Order ID: ${orderId}
${trackingNumber ? `Tracking Number: ${trackingNumber}
Track your package: ${trackingUrl}` : ""}

Thank you for shopping with King's Soap!`;

  const htmlContent = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; padding: 24px;">
      <h2 style="color: #2b2d42; border-bottom: 2px solid #eaeaea; padding-bottom: 8px;">
        Your Order Has Shipped!
      </h2>

      <p>Hello <strong>${customerName}</strong>,</p>

      <p>Great news! Your order from King's Soap has been shipped and is on its way to you.</p>

      <div style="background-color: #f7fafc; padding: 16px; border-radius: 6px; margin: 16px 0;">
        <p><strong>Order ID:</strong> ${orderId}</p>

        ${trackingNumber ? `
          <p><strong>Carrier:</strong> USPS</p>
          <p><strong>Tracking Number:</strong> ${trackingNumber}</p>
        ` : ""}
      </div>

      ${trackingNumber ? `
        <a href="${trackingUrl}" style="display: inline-block; background-color: #8B6B4A; color: #ffffff; text-decoration: none; padding: 10px 20px; border-radius: 6px; font-weight: bold;">
          Track Your Package
        </a>
      ` : ""}

      <p>Thank you for shopping with King's Soap!</p>
    </div>
  `;

  return sendBrevoEmail({
    to: [{ email: customerEmail, name: customerName }],
    subject,
    htmlContent,
    textContent,
  });
};