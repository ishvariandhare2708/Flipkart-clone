import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Order() {
    const [cartItems, setCartItems] = useState([]);
    const navigate = useNavigate();

    // Load cart items
    useEffect(() => {
        const items = JSON.parse(localStorage.getItem("cartItems")) || [];
        setCartItems(items);
    }, []);

    // Calculate total
    const totalBill = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);


    const placeOrder = async () => {

        // Get logged-in customer details from localStorage
        const customer_name = localStorage.getItem("username");
        const customer_email = localStorage.getItem("email");

        try {
            // Send each cart item as a separate order entry
            for (const item of cartItems) {
                await axios.post("http://127.0.0.1:8000/addorderhistory/", {
                    customer_name: customer_name,
                    customer_email: customer_email,
                    product_id: item.product_id,
                    quantity: item.quantity,
                    total_price: item.price * item.quantity,
                    status: "Placed"
                });
            }

            alert("Order Placed Successfully!");

            localStorage.removeItem("cartItems");
            navigate("/user-dashboard");

        } catch (err) {
            console.error(err);
            alert("Failed to place order");
        }
    };


    return (
        <div className="container my-5">
            <h2 className="text-center mb-4">Order Summary</h2>

            {cartItems.length === 0 ? (
                <h4 className="text-center text-muted">No items in your order.</h4>
            ) : (
                <>
                    <ul className="list-group mb-4">
                        {cartItems.map((item) => (
                            <li key={item.product_id} className="list-group-item">
                                {item.product_name}  Qty: {item.quantity} {item.price}
                            </li>
                        ))}
                    </ul>

                    <h4>Total Bill: {totalBill}</h4>

                    <button className="btn btn-success btn-lg mt-3" onClick={placeOrder}>
                        Place Order
                    </button>
                </>
            )}
        </div>
    );
}