import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import StudentLogin from "./components/StudentLogin";
import AdminLogin from "./components/Admin/AdminLogin";
import AdminDashboard from "./components/Admin/AdminDashboard";
import Dashboard from "./components/Dashboard";
import ExamRoom from "./components/ExamRoom";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import AdminSidebar from "./components/Admin/AdminSidebar"; // Create this or use conditional logic
import "./App.css";

// --- PROTECTION LOGIC ---

const StudentProtectedRoute = ({ children }) => {
  const role = sessionStorage.getItem("role");
  return role === "student" ? (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        <div className="content-padding">{children}</div>
      </div>
    </div>
  ) : (
    <Navigate to="/student-login" replace />
  );
};

const AdminProtectedRoute = ({ children }) => {
  const role = sessionStorage.getItem("role");
  // This ensures admins aren't redirected to student login
  return role === "admin" ? (
    <div className="app-container">
      <AdminSidebar />
      <div className="main-content">
        <Navbar />
        <div className="content-padding">{children}</div>
      </div>
    </div>
  ) : (
    <Navigate to="/admin-login" replace />
  );
};

function App() {
  return (
    <Router>
      <Routes>
        {/* PUBLIC ROUTES */}
        <Route path="/student-login" element={<StudentLogin />} />
        <Route path="/admin-login" element={<AdminLogin />} />

        {/* ADMIN PORTAL */}
        <Route
          path="/admin/dashboard"
          element={
            <AdminProtectedRoute>
              <AdminDashboard />
            </AdminProtectedRoute>
          }
        />

        {/* STUDENT PORTAL */}
        <Route
          path="/"
          element={
            <StudentProtectedRoute>
              <Dashboard view="profile" />
            </StudentProtectedRoute>
          }
        />

        <Route
          path="/exams"
          element={
            <StudentProtectedRoute>
              <Dashboard view="exams" />
            </StudentProtectedRoute>
          }
        />

        <Route
          path="/exam/:id"
          element={
            <StudentProtectedRoute>
              <ExamRoom />
            </StudentProtectedRoute>
          }
        />

        {/* CATCH-ALL REDIRECT */}
        <Route path="*" element={<Navigate to="/student-login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
