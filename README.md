<!-- ![King-s-Soap logo](frontend\src\assets\logo.png) -->
<img src="https://efdpbraptsnhkcjealyg.supabase.co/storage/v1/object/public/Read-me%20images/kingsoapWhite.png"> 

# King-s-Soap


## Description
King's Soap is a local, family-owned business founded by Anita King in 2016. Anita King is self-taught and has
devoted many hours to refining her soapmaking process and creating a brand that she is passionate and proud of.
She offers a variety of options including organic and all-natural selections, avoiding harsh chemicals in every bar.​

The client needs a fully functioning website for their company, King’s Soap. The site will feature the company's products, allow purchases, and manage inventory, incorporating payment and shipping APIs.Visitors and admins will have unique login information that is used to sign in and sign out of their accounts. Customers will be able to browse the company's products, make purchases, and view order history, while the admin can access additional features such as editing, updating, and deleting product information.

Check back in with us in December when we plan to launch the new website!​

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
<img src="https://efdpbraptsnhkcjealyg.supabase.co/storage/v1/object/public/Product%20Images/images/What%20a%20Man/What%20a%20Man2.png">
<img src="https://efdpbraptsnhkcjealyg.supabase.co/storage/v1/object/public/Product%20Images/images/Lavender%20Bloom%20&%20Soothing%20Sandalwood/Lavender%20Bloom%20&%20Soothing%20Sandalwood.png">

## Product Images
<img width="2880" height="5740" alt="image" src="https://github.com/user-attachments/assets/86c368f7-ec42-4211-a58e-64001ca7f380" />
<img width="571" height="1306" alt="image" src="https://github.com/user-attachments/assets/30ed834d-d4bf-417a-a7c0-4574400813a0" />
<img width="2880" height="1760" alt="image" src="https://github.com/user-attachments/assets/dc1df4c6-4f50-41b8-850c-ad037215bfe8" />
<img width="2880" height="4840" alt="image" src="https://github.com/user-attachments/assets/f76678e8-9612-4505-b5f5-117d54ec2eba" />


## ER Diagram
<img width="456" height="415" alt="image" src="https://github.com/user-attachments/assets/8eeae4fa-6d3a-47e7-9b55-1c31e093cdd4" />
<img width="456" height="415" alt="image" src="https://github.com/user-attachments/assets/b11956bf-e1a9-4dc7-952b-7ee6a91739b0" />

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

Sometimes a test will fail, and that is usually okay. Try testing it by itself, individually with something like this:\
npx playwright test tests/about.spec.js --grep "AB006"

###### Note: AB006 is just the name of the specific test.

## Deployment
Placeholder to be done in the Fall for CSC 191.

## Developer Instructions
Placeholder to be done in the Fall for CSC 191.


## Help


<!--
command to run if program contains helper info
-->

Any advice for common problems or issues.
```
This will be left empty for now as we develop more and more features!
```

## Authors

Contributors names with links to their github accounts

 
[Imran Ahmad](https://github.com/imran-ahmad0325)

[Glory King](https://github.com/Gl0ryKing)

[Steve Navarro](https://github.com/SteveNavarr0)

[Colin Nugent](https://github.com/cnugent3)

[Ryland Porter](https://github.com/Rylandp)

[Harkeerat Uppal](https://github.com/HarkUppal)

## Version History

* 0.2 Semester 2 - Fall 2026 (upcoming)
    * Comming near the end of the year!
* 0.1 Semester 1 - Spring 2026
    * Initial Release

## License

<!-- This project is licensed under the [NAME HERE] License - see the LICENSE.md file for details -->

Colin Nugent, Imran Ahmad, Steve Navarro, Glory King, Harkeerat Uppal, and Ryland Porter maintain nominal ownership of the software, and the Product Owner will receive all specified documentation along with the software, including both source and executable code. Also, the CSUS Computer Science Department reserves the right to use the documentation and product as examples of student work.

The resulting software requires a running server to be utilized. 

## Acknowledgments

<!-- Inspiration, code snippets, etc. -->

Thanks to CSUS for all of the teaching and training provided to the team in regards to being able to successfully produce the work that has been done. Thanks to the client, Anita King for the awesome project as well as her trust in us to see her vision come to life.
