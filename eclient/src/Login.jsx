// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate, Link } from "react-router-dom";

// export default function Login() {
//   const [formData, setFormData] = useState({
//     username: "",
//     password: "",
//   });
//   const [message, setMessage] = useState("");
//   const navigate = useNavigate();

//   // Handle input field changes
//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   // Handle login submit
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       // Send login request to backend
//       const res = await axios.post("http://127.0.0.1:8000/login/", formData);

//       // Suppose backend sends response like:
//       // { "message": "Login successful", "role": "admin" } or "user"
//       setMessage(res.data.message);

//       // Save user in localStorage
//       const userData = {
//         username: formData.username,
//         role: res.data.role || "user",
//       };
//       localStorage.setItem("user", JSON.stringify(userData));

//       // Navigate based on role
//       if (userData.role === "admin") {
//         navigate("/admin-dashboard");
//       } else {
//         navigate("/user-dashboard");
//       }
//     } catch (err) {
//       setMessage(err.response?.data?.error || "Login failed");
//     }
//   };

//   // Inline styles (same as your design)
//   const styles = {
//     container: {
//       maxWidth: "400px",
//       margin: "50px auto",
//       padding: "30px",
//       boxShadow: "0 0 10px rgba(0,0,0,0.1)",
//       borderRadius: "8px",
//       fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
//       backgroundColor: "#f9f9f9",
//       textAlign: "center",
//     },
//     heading: {
//       marginBottom: "20px",
//       color: "#333",
//     },
//     input: {
//       width: "100%",
//       padding: "12px 15px",
//       marginBottom: "15px",
//       borderRadius: "5px",
//       border: "1px solid #ccc",
//       fontSize: "16px",
//       boxSizing: "border-box",
//     },
//     button: {
//       width: "100%",
//       padding: "12px",
//       backgroundColor: "#28a745",
//       border: "none",
//       borderRadius: "5px",
//       color: "white",
//       fontSize: "18px",
//       cursor: "pointer",
//       transition: "background-color 0.3s ease",
//       marginBottom: "10px",
//     },
//     signupText: {
//       fontSize: "14px",
//       color: "#666",
//     },
//     signupLink: {
//       color: "#28a745",
//       textDecoration: "none",
//       marginLeft: "5px",
//       fontWeight: "bold",
//       cursor: "pointer",
//     },
//     message: {
//       color: "red",
//       marginTop: "10px",
//     },
//   };

//   return (
//     <div style={styles.container}>
//       <h2 style={styles.heading}>Login</h2>
//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           name="username"
//           placeholder="Username"
//           value={formData.username}
//           onChange={handleChange}
//           required
//           style={styles.input}
//         />
//         <input
//           type="password"
//           name="password"
//           placeholder="Password"
//           value={formData.password}
//           onChange={handleChange}
//           required
//           style={styles.input}
//         />
//         <button type="submit" style={styles.button}>
//           Login
//         </button>
//       </form>
//       <p style={styles.message}>{message}</p>

//       <p style={styles.signupText}>
//         Don't have an account?
//         <Link to="/signup" style={styles.signupLink}>
//           Sign Up
//         </Link>
//       </p>
//     </div>
//   );
// }

import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://127.0.0.1:8000/login/", formData);

      // Save details in localStorage
      localStorage.setItem("username", res.data.username);
      localStorage.setItem("email", res.data.email);   // Make sure backend sends email
      localStorage.setItem("role", res.data.role);

      // Redirect based on role
      if (res.data.role === "admin") {
        navigate("/admin-dashboard");
      } else {
        navigate("/user-dashboard");
      }

    } catch (err) {
      setMessage(err.response?.data?.error || "Login failed");
    }
  };


  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", padding: "30px", textAlign: "center" }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
        />
        <button type="submit" style={{ width: "100%", padding: "10px", background: "green", color: "white" }}>
          Login
        </button>
      </form>

      <p style={{ color: "red", marginTop: "10px" }}>{message}</p>

      <p>
        Don't have an account?
        <Link to="/signup"> Sign Up</Link>
      </p>
    </div>
  );
}
