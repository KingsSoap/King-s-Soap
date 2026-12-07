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

* VS Code, Node.js, NPM, React, vite, tailwind css, supabase-js(Or whatever server you will use)
* We have been fine running the project on both MacOS and Windows.

### Installing for use in VS Code

#### 1: Install Node.js
1. Open PowerShell or Command Prompt
2. Go to where they want the project\
Example: cd C:\
3. Clone the repo:\
git clone https://github.com/SteveNavarr0/King-s-Soap.git
4. Go into the project:\
cd King-s-Soap
5. Go into the frontend:\
cd frontend
6. Install the React app dependencies:\
npm install

#### 2: Install tailwind css:
1. In terminal:\
cd frontend
2. Install and connect to vite:\
npm install -D tailwindcss @tailwindcss/vite

#### 3: Install Supabase and add your API keys:
1. In terminal: cd frontend
2. Install and connect to vite:\
npm install @supabase/supabase-js 
3. Add API keys to your personal .env folder (in frontend):
    * VITE_SUPABASE_URL=URL_HERE
    * VITE_SUPABASE_ANON_KEY=KEY_HERE

### Executing program

#### 1: Steps to run the project in localhost
1. Go into the project:\
 cd King-s-Soap
2. Go into the frontend:\
 cd frontend
3. Run the React app:\
 npm run dev
4. Open the site:
Open the URL shown in the terminal, usually:
http://localhost:5173/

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
Placeholder to be done in the Fall for CSC 191.

## Developer Instructions
Placeholder to be done in the Fall for CSC 191.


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

### Changes Are Not Reflected on the Live Website

Verify that the latest changes have been pushed and merged into the main branch.

Check Netlify and Render to ensure the latest deployment completed successfully.

Refresh the browser to clear outdated cached content.


## Authors

Contributors names with links to their github accounts

 
[Imran Ahmad](https://github.com/imran-ahmad0325)

[Glory King](https://github.com/Gl0ryKing)

[Steve Navarro](https://github.com/SteveNavarr0)

[Colin Nugent](https://github.com/cnugent3)

[Ryland Porter](https://github.com/Rylandp)

[Harkeerat Uppal](https://github.com/HarkUppal)

## Version History

* 0.2 Semester 2 - Fall 2026 (Current)
    * Deployment Release
* 0.1 Semester 1 - Spring 2026
    * Initial Release

## License

<!-- This project is licensed under the [NAME HERE] License - see the LICENSE.md file for details -->

Imran Ahmad, Glory King, Steve Navarro, Colin Nugent, Ryland Porter, and Harkeerat Uppal maintain nominal ownership of the software, and the Product Owner will receive all specified documentation along with the software, including both source and executable code. Also, the CSUS Computer Science Department reserves the right to use the documentation and product as examples of student work.

The resulting software requires a running server to be utilized. 

## Acknowledgments

<!-- Inspiration, code snippets, etc. -->

Thanks to CSUS for all of the teaching and training provided to the team in regards to being able to successfully produce the work that has been done. Thanks to the client, Anita King for the awesome project as well as her trust in us to see her vision come to life.
