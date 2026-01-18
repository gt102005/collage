import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardList,
  FileText,
  IndianRupee,
} from "lucide-react";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <nav className="sidebar-nav">
        <NavLink to="/" className="sidebar-link">
          <LayoutDashboard size={20} /> Dashboard
        </NavLink>
        <NavLink to="/exams" className="sidebar-link">
          <ClipboardList size={20} /> My Exams
        </NavLink>
        <NavLink to="/documents" className="sidebar-link">
          <FileText size={20} /> Documents
        </NavLink>
        <NavLink to="/fees" className="sidebar-link">
          <IndianRupee size={20} /> Fees
        </NavLink>
      </nav>
    </div>
  );
};

export default Sidebar;
