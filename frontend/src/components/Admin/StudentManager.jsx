import React, { useState, useEffect } from "react";
import axios from "axios";
import { Lock, Unlock, User } from "lucide-react";

const StudentManager = () => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    const res = await axios.get("http://localhost:5000/api/admin/students");
    setStudents(res.data);
  };

  const toggleLock = async (id, currentStatus) => {
    try {
      await axios.post("http://localhost:5000/api/admin/students/toggle-lock", {
        id,
        is_locked: currentStatus ? 0 : 1,
      });
      fetchStudents();
    } catch (err) {
      alert("Action Failed");
    }
  };

  return (
    <div className="content-padding">
      <div className="exam-card">
        <h2>Manage Students</h2>
        <table
          style={{
            width: "100%",
            marginTop: "20px",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr style={{ textAlign: "left", borderBottom: "2px solid #eee" }}>
              <th>Name</th>
              <th>Email</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id} style={{ borderBottom: "1px solid #eee" }}>
                <td style={{ padding: "12px 0" }}>{s.name}</td>
                <td>{s.email}</td>
                <td>{s.is_locked ? "Locked" : "Active"}</td>
                <td>
                  <button
                    onClick={() => toggleLock(s.id, s.is_locked)}
                    style={{
                      background: s.is_locked ? "#28a745" : "#dc3545",
                      color: "white",
                      border: "none",
                      padding: "5px 10px",
                      borderRadius: "4px",
                      cursor: "pointer",
                    }}
                  >
                    {s.is_locked ? <Unlock size={14} /> : <Lock size={14} />}{" "}
                    {s.is_locked ? "Unlock" : "Lock"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentManager;
