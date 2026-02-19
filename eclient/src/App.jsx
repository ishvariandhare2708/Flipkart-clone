// import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
// import Register from "./Register";
// import Login from "./Login";
// import Navbar from "./Navbar";
// import Navbar1 from './Navbar1';
// import AddProduct from "./AddProduct";
// import Productapi from "./Productapi";
// import AddToCart from "./Addtocard";
// import Order from "./Order";





// function App() {
//   return (
//     <BrowserRouter>
//       <div style={{ textAlign: "center", marginTop: "50px" }}>
//         <h1>🧑‍💻 User Authentication (Django + React)</h1>
//         <nav>
//           <Link to="/register" style={{ margin: "10px" }}>Register</Link>
//           <Link to="/login">Login</Link>
//         </nav>
//         <Routes>
//           <Route path="/register" element={<Register />} />
//           <Route path="/login" element={<Login />} />
//         <Route path="/admin-dashboard/*" element={<Navbar1 />}>
//   <Route path="add" element={<AddProduct />} />
//   <Route path="products" element={<Productapi />} />

  
  
// </Route>

//           <Route path="/user-dashboard" element={<Navbar />} />
//           <Route path="/card" element={<AddToCart />} />
//            <Route path="/order" element={<Order />} />
           
//         </Routes>
//       </div>
//     </BrowserRouter>
//   );
// }
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Register from "./Register";
import Login from "./Login";
import Navbar from "./Navbar";
import Navbar1 from "./Navbar1";
import AddProduct from "./AddProduct";
import Productapi from "./Productapi";
import AddToCart from "./Addtocard";
import Order from "./Order";
import OrderHistory from "./Orderhistory";







function App() {
  return (
    <BrowserRouter>
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>🧑‍💻 User Authentication (Django + React)</h1>

        <nav>
          <Link to="/register" style={{ margin: "10px" }}>Register</Link>
          <Link to="/login">Login</Link>
        </nav>

        <Routes>

          {/* Auth Routes */}
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />

          {/* ADMIN ROUTES */}
          <Route path="/admin-dashboard/*" element={<Navbar1 />}>
            <Route path="add" element={<AddProduct />} />
            <Route path="products" element={<Productapi />} />
            <Route path="order-history" element={<OrderHistory />} />
          </Route>

          {/* USER ROUTES */}
          <Route path="/user-dashboard" element={<Navbar />} />
          <Route path="/card" element={<AddToCart />} />
          <Route path="/order" element={<Order />} />
 
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

// export default App;
// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Login from './Login';
// import Signup from './Signup'
// import Navbar from "./Navbar";
// import Navbar1 from "./Navbar1";
// import ProductDetails from './ProductDetails';
// import Cart from './Cart';
// import OrderPage from './OrderPage';
// import AddProduct from './AddProduct';
// import Productapi from './Productapi';
// import AdminOrders from './AdminOrders';


// function App() {
  
//   return (
//     <Router>
//       <Routes>
//         <Route path="/login" element={<Login />} />
//         <Route path="/signup" element={<Signup />} />
      
// <Route path="/admin-dashboard" element={<Navbar1 />}>
//   <Route path="add" element={<AddProduct />} />
//   <Route path="products" element={<Productapi />} />
//   <Route path="orders" element={<AdminOrders />} />
// </Route>

//         <Route path="/user-dashboard" element={<Navbar />} />
//         <Route path="/user-dashboard/product/:id" element={<ProductDetails />} />
//          <Route path="/cart" element={<Cart />} />
//           <Route path="/order" element={<OrderPage />} />
     
//       </Routes>
//     </Router>
//   );
// }

// export default App;





