import React, { useState, useEffect } from "react";
import { Sun, Moon, UserCircle, Bell, GraduationCap } from "lucide-react";
const Navbar = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    isDark
      ? document.body.classList.add("dark")
      : document.body.classList.remove("dark");
  }, [isDark]);

  return (
    <nav className="navbar">
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <h1
          style={{
            fontSize: "20px",
            fontWeight: "bold",
            color: "var(--accent)",
          }}
        >
          CollegePortal
        </h1>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <button
          onClick={() => setIsDark(!isDark)}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "var(--text-main)",
          }}
        >
          {isDark ? <Sun size={22} /> : <Moon size={22} />}
        </button>

        {/* Profile remains in the Navbar right corner */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            cursor: "pointer",
            borderLeft: "1px solid var(--border)",
            paddingLeft: "20px",
          }}
        >
          <span style={{ fontWeight: "500", fontSize: "14px" }}>
            My Profile
          </span>
          <UserCircle size={30} color="var(--accent)" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
