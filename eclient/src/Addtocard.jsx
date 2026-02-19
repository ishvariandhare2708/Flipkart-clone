import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddToCart() {
    const [cartItems, setCartItems] = useState([]);
    const navigate = useNavigate();

    // Load cart data from localStorage when component mounts
    useEffect(() => {
        const storedCart = JSON.parse(localStorage.getItem("cartItems")) || [];
        setCartItems(storedCart);
    }, []);

    // Increase or decrease quantity
    const updateQuantity = (index, delta) => {
        const updatedCart = [...cartItems];
        updatedCart[index].quantity += delta;

        if (updatedCart[index].quantity < 1) updatedCart[index].quantity = 1;

        setCartItems(updatedCart);
        localStorage.setItem("cartItems", JSON.stringify(updatedCart));
    };

    // Remove item from cart
    const removeItem = (index) => {
        const updatedCart = cartItems.filter((_, i) => i !== index);
        setCartItems(updatedCart);
        localStorage.setItem("cartItems", JSON.stringify(updatedCart));
    };

    // Calculate total bill
    const totalBill = cartItems.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0
    );

    return (
        <div className="container my-5">
            <h2 className="text-center mb-4">🛒 Your Cart</h2>

            {cartItems.length === 0 ? (
                <h4 className="text-center text-muted">Your cart is empty 🛍️</h4>
            ) : (
                <>
                    <div className="row">
                        {cartItems.map((item, index) => (
                            <div key={item.product_id} className="col-md-6 mb-4">
                                <div className="card shadow-sm p-3">
                                    <div className="d-flex align-items-center">

                                        {/* Product Image */}
                                        <img
                                            src={item.image_url}
                                            alt={item.product_name}
                                            style={{
                                                height: "100px",
                                                width: "100px",
                                                objectFit: "contain",
                                                marginRight: "20px",
                                            }}
                                        />

                                        <div className="flex-grow-1">
                                            {/* Product Name */}
                                            <h6>{item.product_name}</h6>

                                            {/* Price */}
                                            <p className="mb-1 text-success">
                                                💲{item.price}
                                            </p>

                                            {/* Quantity Buttons */}
                                            <div className="d-flex align-items-center mb-2">
                                                <button
                                                    className="btn btn-outline-secondary btn-sm"
                                                    onClick={() => updateQuantity(index, -1)}
                                                >
                                                    -
                                                </button>

                                                <span className="mx-2">{item.quantity}</span>

                                                <button
                                                    className="btn btn-outline-secondary btn-sm"
                                                    onClick={() => updateQuantity(index, +1)}
                                                >
                                                    +
                                                </button>
                                            </div>

                                            {/* Remove Button */}
                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() => removeItem(index)}
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Total Bill */}
                    <div className="col-12 text-end mt-4">
                        <h4>Total Bill: 💰 {totalBill.toFixed(2)}</h4>

                        <button
                            className="btn btn-success btn-lg mt-2"
                            onClick={() => navigate("/order")}
                        >
                            Checkout
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}
