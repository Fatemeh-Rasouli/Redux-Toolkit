#🛒 Redux Toolkit Shopping Cart (React + TypeScript + Vite)
This project is a simple shopping cart built with React and Redux Toolkit.
Users can add products to the cart and view the list of items in a modal.

🚀 Features
Display products using React components

State management with Redux Toolkit

Custom hooks for dispatch and selector

Cart modal using React Portal with CSS animations

Modern and responsive design with CSS Grid

RTL (Right-to-Left) text support

📦 Installation & Run
Clone the project:

bash
Copy
Edit
git clone https://github.com/username/redux-toolkit-shopping-cart.git
cd redux-toolkit-shopping-cart
Install dependencies:

bash
Copy
Edit
npm install
Run the development server:

bash
Copy
Edit
npm run dev
The app will be available at http://localhost:5173.

🛠️ Technologies Used
React 19

Redux Toolkit

TypeScript

Vite

Modern CSS (Grid, Flexbox, Animations)

📁 Project Structure
css
Copy
Edit
src/
├─ components/
│  ├─ Product.tsx
│  ├─ ProductList.tsx
│  ├─ Cart.tsx
│  └─ CartItems.tsx
├─ Store/
│  ├─ Store.ts
│  ├─ Cart-slice.ts
│  └─ hooks.ts
├─ data/
│  └─ items.ts
├─ App.tsx
└─ main.tsx

✨ Usage
Add products to the cart by clicking the "Add to Cart" button

View items and total price in the modal

Close the modal by clicking the close button or outside the modal

📄 License
This project is licensed under the MIT License.


