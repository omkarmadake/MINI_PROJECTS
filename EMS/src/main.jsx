import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import AuthProvider from "./Context/AuthProvider.jsx";



createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider >
        <App />
    </AuthProvider>
  </StrictMode>
);













// Step 1: Install necessary dependencies

// 1. Initialize a new React app using Vite
// Run the following command to create a new Vite + React app:-

// npx create-vite@latest <project-name> --template react

// 2. After creating the app, navigate into your project folder:
// cd <project-name>

// 3. Install the required dependencies
// npm install
// npm run dev

// Step 2: Install Tailwind CSS
// 1. To install Tailwind CSS, run:
// npm install tailwindcss @tailwindcss/vite

// 2. Initialize the Tailwind config file by running:
// import { defineConfig } from 'vite'
// import tailwindcss from '@tailwindcss/vite'
// export default defineConfig({
//   plugins: [
//     tailwindcss(),
//   ],
// })
//
// This tells Tailwind where to find your content to remove unused CSS during production.

//4
// @import "tailwindcss"; ->   in index.css


// Step 5: Test the Tailwind Setup
// Now, you can test the setup by applying Tailwind's utility classes to any JSX element:
// Example:
// <div className="bg-blue-500 text-white p-4">Hello, Tailwind!</div>

// Step 6: Running the Development Server
// Run the development server using:
// npm run dev
//
// This will start the Vite server and open your project in the browser.

// Step 7: Build and Preview (Optional)
// Once you're done with development, you can build the project for production:
// npm run build
//
// To preview the production build:
// npm run preview

// You can now proceed to develop your React app with Tailwind CSS, customizing the `tailwind.config.js` file and adding new components as needed.
