import React, { useState } from 'react';
import axios from 'axios';

function AddProduct() {
  const [formData, setFormData] = useState({
   product_name: "",
   quantity: "",
    price: "",
    image_url: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.post("http://localhost:8000/addProduct/", formData)
      .then((res) => {
        alert(res.data.message);
        setFormData({ product_name: "",quantity: "", price: "", image_url: "" });
      })
      .catch((err) => {
        console.error(err);
        alert("Error adding product");
      });
  };

  const styles = {
    container: {
      maxWidth: '500px',
      margin: '40px auto',
      padding: '30px',
      border: '1px solid #ccc',
      borderRadius: '10px',
      boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)',
      backgroundColor: '#f9f9f9',
      fontFamily: 'Arial, sans-serif'
    },
    heading: {
      textAlign: 'center',
      marginBottom: '20px',
      color: '#17a2b8'
    },
    input: {
      width: '100%',
      padding: '10px',
      marginBottom: '15px',
      borderRadius: '5px',
      border: '1px solid #ccc',
      fontSize: '16px'
    },
    submitButton: {
      width: '100%',
      padding: '12px',
      backgroundColor: '#17a2b8',
      color: '#fff',
      border: 'none',
      borderRadius: '5px',
      fontSize: '16px',
      cursor: 'pointer'
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Add New Product</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="product_name"
          placeholder="Enter Product Name"
          value={formData.product_name}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="text"
          name="quantity"
          placeholder="Enter quantity"
          value={formData.quantity}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="number"
          name="price"
          placeholder="Enter Price"
          value={formData.price}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="text"
          name="image_url"
          placeholder="Enter Image URL"
          value={formData.image_url}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="submit"
          value="Submit"
          style={styles.submitButton}
        />
      </form>
    </div>
  );
}

export default AddProduct;
