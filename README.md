<!-- ![King-s-Soap logo](frontend\src\assets\logo.png) -->
<img src="https://efdpbraptsnhkcjealyg.supabase.co/storage/v1/object/public/Read-me%20images/kingsoapWhite.png"> 

# King-s-Soap


## Description
King's Soap is a local, family-owned business founded by Anita King in 2016. Anita King is self-taught and has
devoted many hours to refining her soapmaking process and creating a brand that she is passionate and proud of.
She offers a variety of options including organic and all-natural selections, avoiding harsh chemicals in every bar.​

The client needs a fully functioning website for their company, King’s Soap. The site will feature the company's products, allow purchases, and manage inventory, incorporating payment and shipping APIs. Visitors and admins will have unique login information that is used to sign in and sign out of their accounts. Customers will be able to browse the company's products, make purchases, and view order history, while the admin can access additional features such as editing, updating, and deleting product information.
​

## Getting Started

### Dependencies

The following software is required to run the King's Soap application locally:

- Visual Studio Code (recommended)
- Node.js and npm
- Git
- Stripe CLI (required for local payment and webhook testing)

The application uses React, Vite, Tailwind CSS, Node.js, Express, and Supabase. Additional project dependencies are automatically installed using npm.

The application has been developed and tested on both macOS and Windows.

### Installing for Use in VS Code

#### 1. Clone the Repository

1. Open a terminal, PowerShell, or Command Prompt.
2. Navigate to the directory where you would like to store the project.
3. Clone the repository:

   ```
   git clone https://github.com/SteveNavarr0/King-s-Soap.git
   ```

4. Navigate into the project directory:

   ```
   cd King-s-Soap
   ```

#### 2. Install Frontend Dependencies

1. Navigate to the frontend directory:

   ```
   cd frontend
   ```

2. Install the required dependencies:

   ```
   npm ci
   ```

This installs React, Vite, Tailwind CSS, Supabase, and all other required frontend packages.

#### 3. Install Backend Dependencies

1. Navigate to the backend directory:

   ```
   cd ../backend
   ```

2. Install the required dependencies:

   ```
   npm ci
   ```

This installs Express, Stripe, EasyPost, and all other required backend packages.

#### 4. Configure Frontend Environment Variables

Create a file named `.env` inside the `frontend` directory and add the following variables:

```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_API_URL=http://localhost:3000
```

#### 5. Configure Backend Environment Variables

Create a file named `.env` inside the `backend` directory and add the following variables:

```
PORT=3000
SUPABASE_URL=your_supabase_url
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
SUPABASE_ANON_KEY=your_supabase_anon_key
BREVO_API_KEY=your_brevo_api_key
BREVO_SENDER_EMAIL=your_verified_sender_email
STRIPE_SECRET_KEY=your_stripe_test_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_signing_secret
EASYPOST_API_KEY=your_easypost_test_api_key
CLIENT_URL=http://localhost:5173
```

Obtain the necessary credentials from the project owner or the corresponding service dashboards.

**Note:** Environment files contain sensitive credentials and must not be committed to GitHub. Use Stripe and EasyPost test credentials when developing and testing the application locally.

### Executing Program

#### 1. Start the Frontend

1. Open a terminal in the project directory.
2. Navigate to the frontend directory:

   ```
   cd frontend
   ```

3. Start the React application:

   ```
   npm run dev
   ```

4. Open the URL displayed in the terminal, typically:

   http://localhost:5173/

#### 2. Start the Backend

1. Open a separate terminal in the project directory.
2. Navigate to the backend directory:

   ```
   cd backend
   ```

3. Start the Express server:

   ```
   npm start
   ```

The backend will be accessible at http://localhost:3000/.

Both the frontend and backend servers must remain running while testing the complete application locally.

#### 3. Configure Stripe Webhook Forwarding

Stripe webhook forwarding is required to test the complete checkout and order-processing workflow locally.

1. Install the Stripe CLI by following the official installation instructions:

   https://docs.stripe.com/stripe-cli

2. Authenticate with Stripe:

   ```
   stripe login
   ```

3. Open a separate terminal and run:

   ```
   stripe listen --forward-to localhost:3000/api/stripe/webhook
   ```

4. Copy the webhook signing secret provided by the Stripe CLI into the backend `.env` file:

   ```
   STRIPE_WEBHOOK_SECRET=whsec_your_signing_secret
   ```

5. Restart the backend server to apply the updated environment variable.

Keep the Stripe CLI listener running while testing checkout.

#### 4. Test Stripe Checkout

When redirected to the Stripe Checkout page in the sandbox environment, use the following test payment information:

| Field | Test Value |
|---|---|
| Card Number | 4242 4242 4242 4242 |
| Expiration Date | Any valid future date |
| CVC/CVV | Any three digits |
| Billing ZIP Code | Any valid five-digit ZIP code |
| Shipping Address | A valid US test address |

After successfully completing checkout:

- The customer should be redirected to the Payment Successful page.
- The order should be recorded in Supabase with an `on_hold` status.
- Product inventory should be updated.
- The customer should receive an order confirmation email.
- The administrator should be able to accept or decline the order.

Payment authorization is held until the administrator accepts or declines the order.

**Do not use real credit card information when testing in Stripe's sandbox environment.**


<!--
```
code blocks for commands

```
-->


## Creative Images
<img width="1436" height="3109" alt="image" src="https://github.com/user-attachments/assets/66efdd0d-b8c9-4a3d-8d8c-8d7ab0e29266" />
<img width="1196" height="2587" alt="image" src="https://github.com/user-attachments/assets/cb3e889b-270a-4c74-8a2d-85224ef481a5" />
Images of couple products that are offered.


## Product Images
Home Page:
<img width="2880" height="5740" alt="image" src="https://github.com/user-attachments/assets/86c368f7-ec42-4211-a58e-64001ca7f380" />

Shop Page:

<img width="571" height="1306" alt="image" src="https://github.com/user-attachments/assets/30ed834d-d4bf-417a-a7c0-4574400813a0" />

Product Page:
<img width="2880" height="1760" alt="image" src="https://github.com/user-attachments/assets/dc1df4c6-4f50-41b8-850c-ad037215bfe8" />

About Page:
<img width="2880" height="4840" alt="image" src="https://github.com/user-attachments/assets/f76678e8-9612-4505-b5f5-117d54ec2eba" />


## ER Diagram
ER Diagram:

<img width="456" height="415" alt="image" src="https://github.com/user-attachments/assets/8eeae4fa-6d3a-47e7-9b55-1c31e093cdd4" />

Database Schema:

<img width="2270" height="1060" alt="image" src="https://github.com/user-attachments/assets/81cb4cb8-a52c-494a-a0a5-8c8cec4fd44d" />

## Testing
There are many Playwright tests that are included in the repo. They are located in frontend/tests

#### How to install and test with Playwright:
1. Go into the frontend:\
 cd frontend
2. Install Playwright with the following Command\
 npm install --save-dev @playwright/test
3. Install the three browsers with following command:\
 npm playwright install
4. Example home page test with the following commands:\
 npx playwright test tests/home.spec.js\
 npx playwright show-report
5. Example about page test with following commands:\
 npx playwright test tests/about.spec.js\
 npx playwright show-report

To test with just chrome add "--project=chromium" to the end of the command, for example:\
npx playwright test home.spec.js --project=chromium <br>

If a test fails, try running it by itself with something like this:\
npx playwright test tests/about.spec.js --grep "AB006"

###### Note: AB006 is just the name of the specific test.

## Deployment

The King's Soap frontend is hosted through Netlify, and the Express backend is hosted through Render. Both services are connected to the GitHub repository and automatically deploy updates when changes are pushed to the `main` branch.

### Backend Deployment (Render)

To manually redeploy the backend:

1. Log in to the [Render Dashboard](https://dashboard.render.com/).
2. Select **My project**, then select the **King-s-Soap** web service.
3. Select **Manual Deploy → Deploy latest commit**.
4. Wait for the deployment to complete and verify that the service status is **Live**.

To add or update environment variables:

1. Select **Environment** in the left navigation pane.
2. Under **Environment Variables**, select **Edit**.
3. Add or modify the necessary variables.
4. Select **Save, rebuild, and deploy** to apply the changes.

### Frontend Deployment (Netlify)

To manually redeploy the frontend:

1. Log in to the [Netlify Dashboard](https://app.netlify.com/).
2. Select the King's Soap project.
3. Under **Activity**, select the latest successful deployment.
4. Select **Options → Retry with latest branch commit**.
5. Wait for the deployment to complete, then open the website and verify that it functions as intended.

If the deployment fails or the changes are not reflected on the website, select **Retry without cache with latest branch commit** and review the deployment logs.

### Deployment Verification

After deploying or redeploying either service, verify that the website is accessible and that the affected features function correctly.


## Developer Instructions
### Project Structure

The application is divided into two primary directories:

frontend/ — Contains the React user interface, page components, navigation, styling, and client-side functionality.

backend/ — Contains the Express server, API routes, controllers, middleware, and third-party service integrations.

### Application Architecture

React and Vite: Frontend development and application rendering.

Tailwind CSS: Application styling and responsive layouts.

Node.js and Express: Backend API requests and business logic.

Supabase: Database, authentication, file storage, and Edge Functions.

Stripe: Payment processing and checkout.

EasyPost: Shipping label generation and shipment tracking.

Brevo: Transactional emails and customer communications.

Netlify: Frontend hosting.

Render: Backend hosting.

### Development Guidelines

Follow the existing project structure and coding conventions when adding or modifying features.

Use reusable React components whenever possible.

Maintain responsive layouts for both desktop and mobile devices.

Use environment variables rather than hardcoding API URLs, credentials, or sensitive configuration values.

Maintain existing authentication, administrator authorization, and Row Level Security protections.

Use Stripe and EasyPost test credentials during development.

Document any changes made directly to the Supabase database, including tables, policies, triggers, and functions.

### Version Control

Create or use a development branch when implementing changes.

Pull the latest changes from the main branch before beginning development.

Test changes locally before committing.

Use descriptive commit messages.

Review changes before merging into the main branch.

Never commit .env files, API keys, or other sensitive credentials.

### Testing

The application uses Playwright for automated frontend testing and Node.js-based tests for backend functionality.

Developers should test affected features before merging changes, including authentication, product management, checkout, order processing, discount management, and customer communications.

Verify that the frontend builds successfully by running npm run build from the frontend directory.


## Help

If you encounter issues while running or maintaining the King's Soap application, refer to the following troubleshooting guidelines.

### Application Fails to Start

Verify that Node.js and npm are installed.

Run npm ci in both the frontend and backend directories to install the required dependencies.

Ensure all required environment variables are configured in their respective .env files.

Verify that the frontend and backend servers are running when testing locally.

### Website or Backend Is Unresponsive

Check the deployment status in Netlify and Render.

Verify that the Supabase project is active and has not been paused.

If necessary, restart the Render web service.

Review deployment and server logs to identify potential errors.

### Checkout or Order Processing Fails

Verify that the Express backend is running and accessible.

Ensure the Stripe API key and webhook signing secret are configured correctly.

When testing locally, ensure Stripe CLI webhook forwarding is active.

Verify that the frontend and backend are configured with the correct URLs.

### Order Confirmation Emails Are Not Received

Verify that Stripe webhook events are being delivered successfully.

Check the Brevo API key and sender email configuration.

Review the backend logs and Brevo email activity for delivery errors.

### Authentication or Administrator Access Issues

Log out and log back in to refresh the authentication session.

Verify that the account has the appropriate administrator permissions.

Ensure the Supabase authentication service is accessible.

### Too Many Requests (HTTP 429)

The application implements API rate limiting to prevent excessive requests and spam. If this error occurs, wait for the rate-limit window to reset before attempting the action again.


## Authors

Contributors names with links to their github accounts

 
[Imran Ahmad](https://github.com/imran-ahmad0325)

[Glory King](https://github.com/Gl0ryKing)

[Steve Navarro](https://github.com/SteveNavarr0)

[Colin Nugent](https://github.com/cnugent3)

[Ryland Porter](https://github.com/Rylandp)

[Harkeerat Uppal](https://github.com/HarkUppal)

## Version History

- **1.0 — Semester 2, Fall 2026 (Current)**
  - Final deployment release
  - Completed customer-facing website and administrator portal
  - Integrated Stripe payment processing, EasyPost shipping, and Brevo email services
  - Implemented security enhancements and access controls
  - Completed functional and automated testing
  - Deployed frontend through Netlify and backend through Render
  - Completed user and maintenance documentation

- **0.1 — Semester 1, Spring 2026**
  - Initial development release
  - Established application architecture and project structure
  - Developed initial user interface and core functionality
  - Established Supabase database integration

## License

<!-- This project is licensed under the [NAME HERE] License - see the LICENSE.md file for details -->

Imran Ahmad, Glory King, Steve Navarro, Colin Nugent, Ryland Porter, and Harkeerat Uppal maintain nominal ownership of the software, and the Product Owner will receive all specified documentation along with the software, including both source and executable code. Also, the CSUS Computer Science Department reserves the right to use the documentation and product as examples of student work.

The resulting software requires a running server to be utilized. 

## Acknowledgments

<!-- Inspiration, code snippets, etc. -->

Thanks to CSUS for all of the teaching and training provided to the team in regards to being able to successfully produce the work that has been done. Thanks to the client, Anita King for the awesome project as well as her trust in us to see her vision come to life.
