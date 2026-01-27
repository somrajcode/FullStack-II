Experiment-1
State Management with Context API and Redux Toolkit
This lab implements a small React application that uses Context API for authentication and Redux Toolkit for product and cart state.

Objectives
Implement AuthContext using React Context API to store:

isLoggedIn, userName, currentUser, roles, token.

Implement productsSlice with Redux Toolkit to:

Add, update, and remove products.

Implement cart state (in Redux) to:

Add to cart, remove from cart, clear cart.

Combine Context + Redux:

Use Context for authentication and roles.

Use Redux for products and cart.

Show different product management options for admin vs normal user.

Key Components
context/AuthContext.jsx

Provides auth state and login, logout functions.

store/productsSlice.js

Manages product list and CRUD actions.

store/cartSlice.js

Manages cart items and cart actions.

store/store.js

Configures Redux store.

components/LoginForm.jsx

Basic login form; sets userName and role (admin/user).

components/ProductList.jsx

Displays products; admin can edit/delete, all users can add to cart.

components/ProductForm.jsx

Admin-only product add/edit form.

components/Cart.jsx

Displays cart items and allows removal/clear.

App.jsx

Combines auth, products, and cart views.

How to Run
Install dependencies:

bash
npm install
Start the development server:

bash
npm start
Open http://localhost:3000 in a browser.
