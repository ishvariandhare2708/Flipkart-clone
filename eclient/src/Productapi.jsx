import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Productapi = () => {
  const apiBase = 'http://localhost:8000';  // Django base URL
  const [post, setPost] = useState([]);
  const [cart, setCart] = useState([]);
  const [updateData, setUpdateData] = useState(null);

  // GET all products
  const fetchPosts = async () => {
    try {
      const res = await axios.get(`${apiBase}/getAllProducts/`);
      setPost(res.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // Add to Cart
  const handleAddToCart = (item) => {
    const isAlreadyInCart = cart.find((cartItem) => cartItem.product_id === item.product_id);
    if (!isAlreadyInCart) {
      setCart([...cart, { ...item, quantity: 1 }]);
    } else {
      alert('Item already in cart!');
    }
  };

  // Quantity Change
  const handleQuantityChange = (id, delta) => {
    setCart(cart.map(item =>
      item.product_id === id
        ? { ...item, quantity: Math.max(1, item.quantity + delta) }
        : item
    ));
  };

  // Total Bill
  const getTotalBill = () => {
    return cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  };

  // PUT - Update product
  const handleUpdate = async () => {
    if (!updateData) return;

    const payload = {
      product_id: updateData.product_id,
      product_name: updateData.product_name,
      quantity: updateData.quantity,
      price: updateData.price,
      image_url: updateData.image_url,
    };

    try {
      await axios.put(`${apiBase}/updateProduct/`, payload);
      alert('✅ Product updated successfully!');
      setUpdateData(null);
      fetchPosts();
    } catch (error) {
      console.error('Error updating product:', error);
    }
  };

  // DELETE - Delete product
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${apiBase}/deleteProduct/${id}/`);
      alert('🗑️ Product deleted successfully!');
      fetchPosts();
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  };

  return (
    <div className="container py-4">
      <h1 className="mb-4">Product List</h1>

      {/* Cart Summary */}
      <div className="mb-4">
        <h4>Cart Items: {cart.length}</h4>
        {cart.length > 0 && (
          <div className="card p-3">
            <ul className="list-group mb-3">
              {cart.map((item, index) => (
                <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
                  <div>
                    <strong>{item.product_name}</strong><br />
                    ₹{item.price} × {item.quantity} = ₹{item.price * item.quantity}
                  </div>
                  <div>
                    <button className="btn btn-sm btn-secondary mx-1" onClick={() => handleQuantityChange(item.product_id, -1)}>-</button>
                    <button className="btn btn-sm btn-secondary mx-1" onClick={() => handleQuantityChange(item.product_id, 1)}>+</button>
                  </div>
                </li>
              ))}
            </ul>
            <h5>Total: ₹{getTotalBill()}</h5>
          </div>
        )}
      </div>

      {/* Product Cards */}
      <div className="row">
        {post.map((e, index) => (
          <div key={index} className="col-sm-6 col-md-4 col-lg-3 mb-4">
            <div className="card h-100 shadow-sm">
              <img
                src={e.image_url}
                className="card-img-top"
                alt={e.product_name}
                style={{ height: '200px', objectFit: 'cover' }}
              />
              <div className="card-body">
                <h5 className="card-title">{e.product_name}</h5>
                <p className="card-text"><strong>Price:</strong> ₹{e.price}</p>
                <p className="card-text"><strong>Quantity:</strong> {e.quantity}</p>
              </div>
              <div className="card-footer bg-white d-flex justify-content-between">
                <button className="btn btn-success btn-sm" onClick={() => handleAddToCart(e)}>Add to Cart</button>
                <button className="btn btn-primary btn-sm" onClick={() => setUpdateData(e)}>Update</button>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(e.product_id)}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Update Modal */}
      {updateData && (
        <div className="modal" style={{
          display: 'block', position: 'fixed', top: 0, left: 0,
          width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)'
        }}>
          <div className="modal-content"
            style={{ margin: 'auto', marginTop: '10%', padding: '20px', backgroundColor: 'white', width: '400px', borderRadius: '10px' }}>
            <h4>Update Product</h4>
            <input
              type="text"
              value={updateData.product_name}
              onChange={(e) => setUpdateData({ ...updateData, product_name: e.target.value })}
              placeholder="Product Name"
              className="form-control mb-2"
            />
            <input
              type="number"
              value={updateData.price}
              onChange={(e) => setUpdateData({ ...updateData, price: e.target.value })}
              placeholder="Price"
              className="form-control mb-2"
            />
            <input
              type="number"
              value={updateData.quantity}
              onChange={(e) => setUpdateData({ ...updateData, quantity: e.target.value })}
              placeholder="Quantity"
              className="form-control mb-2"
            />
            <input
              type="text"
              value={updateData.image_url}
              onChange={(e) => setUpdateData({ ...updateData, image_url: e.target.value })}
              placeholder="Image URL"
              className="form-control mb-2"
            />
            <button className="btn btn-primary me-2" onClick={handleUpdate}>Save</button>
            <button className="btn btn-secondary" onClick={() => setUpdateData(null)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
    
  );
};

export default Productapi;
