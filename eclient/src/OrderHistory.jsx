

import React, { useEffect, useState } from "react";
import axios from "axios";

export default function OrderHistory() {
    const [orders, setOrders] = useState([]);
    const [filteredOrders, setFilteredOrders] = useState([]);

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("");
    const [dateFilter, setDateFilter] = useState("");

    const [page, setPage] = useState(1);
    const pageSize = 5;

    useEffect(() => {
        axios.get("http://127.0.0.1:8000/getallorder/")
            .then((res) => {
                setOrders(res.data);
                setFilteredOrders(res.data);
            })
            .catch((err) => console.log(err));
    }, []);

    // 🔍 FILTER HANDLER
    useEffect(() => {
        let temp = [...orders];

        // Search by customer or product
        if (search.trim() !== "") {
            temp = temp.filter(
                (item) =>
                    item.customer_name.toLowerCase().includes(search.toLowerCase()) ||
                    item.product.toLowerCase().includes(search.toLowerCase())
            );
        }

        // Status Filter
        if (statusFilter !== "") {
            temp = temp.filter((item) => item.status === statusFilter);
        }

        // Date Filter
        if (dateFilter !== "") {
            temp = temp.filter((item) => item.order_date.startsWith(dateFilter));
        }

        setFilteredOrders(temp);
        setPage(1);
    }, [search, statusFilter, dateFilter, orders]);

    // Pagination calculation
    const startIndex = (page - 1) * pageSize;
    const paginatedData = filteredOrders.slice(startIndex, startIndex + pageSize);
    const totalPages = Math.ceil(filteredOrders.length / pageSize);

    // 🔵 Status Badge Component
    const StatusBadge = ({ status }) => {
        let color =
            status === "Delivered"
                ? "green"
                : status === "Pending"
                    ? "orange"
                    : "red";

        return (
            <span
                style={{
                    background: color,
                    padding: "5px 10px",
                    color: "#fff",
                    borderRadius: "8px",
                }}
            >
                {status}
            </span>
        );
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>📦 Order History</h2>

            {/* 🔍 Search, dropdown & date filter */}
            <div
                style={{
                    display: "flex",
                    gap: "10px",
                    marginBottom: "20px",
                    marginTop: "20px",
                }}
            >
                <input
                    type="text"
                    placeholder="Search customer or product..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{ padding: "8px", width: "250px" }}
                />

                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    style={{ padding: "8px" }}
                >
                    <option value="">All Status</option>
                    <option value="Pending">Pending</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                </select>

                <input
                    type="date"
                    value={dateFilter}
                    onChange={(e) => setDateFilter(e.target.value)}
                    style={{ padding: "8px" }}
                />
            </div>

            {/* TABLE */}
            <table border="1" width="100%" cellPadding="10">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Customer</th>
                        <th>Email</th>
                        <th>Product</th>
                        <th>Qty</th>
                        <th>Total Price</th>
                        <th>Date</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody>
                    {paginatedData.map((order) => (
                        <tr key={order.order_id}>
                            <td>{order.order_id}</td>
                            <td>{order.customer_name}</td>
                            <td>{order.customer_email}</td>
                            <td>{order.product}</td>
                            <td>{order.quantity}</td>
                            <td>₹{order.total_price}</td>
                            <td>{order.order_date}</td>
                            <td>
                                <StatusBadge status={order.status} />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* PAGINATION */}
            <div style={{ marginTop: "20px" }}>
                <button
                    onClick={() => setPage(page - 1)}
                    disabled={page === 1}
                    style={{ padding: "8px 15px", marginRight: "10px" }}
                >
                    ⬅ Prev
                </button>

                <span>
                    Page {page} of {totalPages}
                </span>

                <button
                    onClick={() => setPage(page + 1)}
                    disabled={page === totalPages}
                    style={{ padding: "8px 15px", marginLeft: "10px" }}
                >
                    Next ➡
                </button>
            </div>
        </div>
    );
}

