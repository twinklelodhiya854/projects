# FoodieHub - Food Ordering Website

A simple student-level food ordering website built with **React.js** and **Bootstrap**.
There is **no database and no REST API**. Food items are stored in `src/data/foods.js`
and the cart is kept in React state (saved in the browser's localStorage so it stays after refresh).

## Technology Stack
React.js, JavaScript, React Router, Bootstrap, CSS, localStorage

## Features
- Browse food items with category filter and search
- Add to cart, increase/decrease quantity, remove items, live total price
- Checkout form with proper validation (name, phone, email, address, pincode, payment)
- Order success page with order ID and summary

## How to Run
1. Install Node.js (https://nodejs.org)
2. Open this folder in terminal / VS Code
3. `npm install`
4. `npm run dev`
5. Open the link shown in terminal (usually http://localhost:5173)

## Folder Structure
- `src/data/foods.js` - food list
- `src/components/` - Navbar, FoodCard
- `src/pages/` - Home, Cart, Checkout, OrderSuccess
- `src/App.jsx` - routes + cart logic
