import React, { useState } from "react";
import axios from "axios";

export default function Signup() {
    const [form, setForm] = useState({
        username: "",
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post("http://127.0.0.1:8000/signup/", form)
            .then(res => {
                alert("Signup Successful");
            })
            .catch(err => {
                console.log(err);
                alert("Signup Failed");
            });
    };

    return (
        <div style={{ width: "300px", margin: "auto" }}>
            <h2>Signup</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="username"
                    placeholder="Enter Username"
                    value={form.username}
                    onChange={handleChange}
                    required
                /><br /><br />

                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                /><br /><br />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    value={form.password}
                    onChange={handleChange}
                    required
                /><br /><br />

                <button type="submit">Signup</button>
            </form>
        </div>
    );
}
