import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Users,
  ClipboardList,
  CreditCard,
  UserPlus,
  PlusCircle,
} from "lucide-react";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const stats = [
    {
      label: "Total Students",
      value: "1,240",
      icon: <Users size={24} />,
      color: "#4361ee",
    },
    {
      label: "Active Exams",
      value: "12",
      icon: <ClipboardList size={24} />,
      color: "#05cd99",
    },
    {
      label: "Total Fees Collected",
      value: "₹ 2.4L",
      icon: <CreditCard size={24} />,
      color: "#ffb547",
    },
  ];

  return (
    <div className="content-area">
      <header style={{ marginBottom: "40px" }}>
        <h1 style={{ fontSize: "32px", margin: 0 }}>Management Overview</h1>
        <p style={{ color: "var(--text-secondary)" }}>
          Welcome back, Administrator
        </p>
      </header>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "24px",
          marginBottom: "40px",
        }}
      >
        {stats.map((stat, index) => (
          <div key={index} className="exam-card">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <p
                  style={{
                    color: "var(--text-secondary)",
                    marginBottom: "4px",
                    fontSize: "14px",
                  }}
                >
                  {stat.label}
                </p>
                <h2 style={{ fontSize: "28px", margin: 0 }}>{stat.value}</h2>
              </div>
              <div
                style={{
                  background: `${stat.color}15`,
                  color: stat.color,
                  padding: "12px",
                  borderRadius: "12px",
                }}
              >
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="exam-card">
        <h3 style={{ marginBottom: "20px" }}>Quick Management Tools</h3>
        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
          <button
            className="btn-primary"
            onClick={() => navigate("/admin/add-student")}
          >
            <UserPlus size={18} /> Add Student
          </button>
          <button
            className="btn-primary"
            onClick={() => navigate("/admin/add-exam")}
          >
            <PlusCircle size={18} /> Create Exam
          </button>
          <button
            className="btn-primary"
            style={{ background: "#f4f7fe", color: "var(--accent)" }}
            onClick={() => navigate("/admin/students")}
          >
            <Users size={18} /> Student List
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
