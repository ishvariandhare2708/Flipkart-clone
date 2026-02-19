
import React from 'react';
import { Link, useNavigate, Outlet } from 'react-router-dom';

const Navbar1 = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/');
  };

  return (
    <div>
      <nav className="navbar">
        <h1>Flipkart Admin</h1>

        <Link to="/admin-dashboard/add">Add New Product</Link>
        <Link to="/admin-dashboard/products">Display All Products</Link>
        <Link to="/admin-dashboard/order-history">Order History</Link>

        <button onClick={handleLogout}>Logout</button>
      </nav>

      {/* Render child routes */}
      <Outlet />
    </div>
  );
};

export default Navbar1;
