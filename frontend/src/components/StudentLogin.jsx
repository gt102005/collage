import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { GraduationCap, Mail, Lock } from "lucide-react";

const StudentLogin = () => {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/student/login",
        credentials
      );
      if (res.data.success) {
        // Ensure the backend sends 'id' and we save it here
        sessionStorage.setItem("studentId", res.data.student.id);
        sessionStorage.setItem("role", "student");
        navigate("/");
      }
    } catch (err) {
      setError("Invalid Credentials");
    }
  };
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "#f4f7fe",
      }}
    >
      <div
        className="exam-card"
        style={{ width: "400px", textAlign: "center" }}
      >
        <div
          style={{
            background: "#4361ee",
            width: "60px",
            height: "60px",
            borderRadius: "15px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 20px",
            color: "white",
          }}
        >
          <GraduationCap size={32} />
        </div>

        <h2 style={{ marginBottom: "10px", color: "#2b3674" }}>
          Student Login
        </h2>
        <p style={{ color: "#a3aed0", marginBottom: "25px" }}>
          Enter your college credentials
        </p>

        {error && (
          <p
            style={{ color: "#ff4d4f", fontSize: "14px", marginBottom: "15px" }}
          >
            {error}
          </p>
        )}

        <form
          onSubmit={handleLogin}
          style={{ display: "flex", flexDirection: "column", gap: "15px" }}
        >
          <div
            className="info-item"
            style={{ display: "flex", alignItems: "center", gap: "10px" }}
          >
            <Mail size={18} color="#a3aed0" />
            <input
              type="email"
              placeholder="College Email"
              style={{
                border: "none",
                outline: "none",
                width: "100%",
                background: "transparent",
              }}
              onChange={(e) =>
                setCredentials({ ...credentials, email: e.target.value })
              }
              required
            />
          </div>

          <div
            className="info-item"
            style={{ display: "flex", alignItems: "center", gap: "10px" }}
          >
            <Lock size={18} color="#a3aed0" />
            <input
              type="password"
              placeholder="Password"
              style={{
                border: "none",
                outline: "none",
                width: "100%",
                background: "transparent",
              }}
              onChange={(e) =>
                setCredentials({ ...credentials, password: e.target.value })
              }
              required
            />
          </div>

          <button
            type="submit"
            className="btn-primary"
            style={{ marginTop: "10px", width: "100%" }}
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default StudentLogin;
