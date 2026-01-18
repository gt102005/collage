import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/admin/login", {
        username,
        password,
      });

      if (res.data.success) {
        // Crucial: Set role to 'admin' to bypass Student checks
        sessionStorage.setItem("role", "admin");
        sessionStorage.setItem("adminUser", res.data.admin.username);

        // Navigate to the admin-specific path
        navigate("/admin/dashboard");
      }
    } catch (err) {
      alert("Invalid Admin Credentials");
    }
  };

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={handleLogin}>
        <h2>Admin Authentication</h2>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" className="login-btn">
          Enter Admin Panel
        </button>
      </form>
    </div>
  );
};

export default AdminLogin;
