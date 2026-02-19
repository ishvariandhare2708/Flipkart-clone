import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Cards1() {
    const [data, setData] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        axios.get("http://localhost:8000/getAllProducts/")
            .then((res) => setData(res.data))
            .catch((err) => console.log(err));
    }, []);

    const addToCart = (product) => {
        let cart = JSON.parse(localStorage.getItem("cartItems")) || [];

        const existingItem = cart.find((item) => item.product_id === product.product_id);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }

        localStorage.setItem("cartItems", JSON.stringify(cart));
        navigate("/card");
    };

    return (
        <div className="container my-4">
            <h2 className="text-center mb-4">🛍️ Product List</h2>

            <div className="row">
                {data.map((e) => (
                    <div key={e.product_id} className="col-md-4 mb-4">
                        <div className="card h-100 shadow-sm">

                            {/* Image */}
                            <img
                                src={e.image_url}
                                className="card-img-top p-3"
                                alt={e.product_name}
                                style={{ height: "250px", objectFit: "contain" }}
                            />

                            <div className="card-body">
                                {/* Product Name */}
                                <h5 className="card-title">{e.product_name}</h5>

                                {/* Description (Optional) */}
                                <p className="card-text" style={{ fontSize: "14px" }}>
                                    {(e.description ?? "No description available").slice(0, 80)}
                                </p>
                            </div>

                            <div className="card-footer d-flex justify-content-between align-items-center">
                                <h6 className="text-success">💲{e.price}</h6>

                                <button
                                    className="btn btn-primary btn-sm"
                                    onClick={() => addToCart(e)}
                                >
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
