import React, { useState, useEffect } from "react";
import axios from "axios";
import { Eye, FileText, CheckCircle } from "lucide-react";

const ViewResults = () => {
  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    const fetchSubmissions = async () => {
      const res = await axios.get(
        "http://localhost:5000/api/admin/submissions"
      );
      setSubmissions(res.data);
    };
    fetchSubmissions();
  }, []);

  return (
    <div className="content-padding">
      <div className="exam-card">
        <h2>Exam Submissions</h2>
        <table
          style={{
            width: "100%",
            marginTop: "20px",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr style={{ textAlign: "left", borderBottom: "2px solid #eee" }}>
              <th style={{ padding: "12px" }}>Student</th>
              <th>Exam Title</th>
              <th>Submitted At</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {submissions.map((sub) => (
              <tr key={sub.id} style={{ borderBottom: "1px solid #eee" }}>
                <td style={{ padding: "12px" }}>
                  <strong>{sub.student_name}</strong>
                  <br />
                  <small>{sub.student_email}</small>
                </td>
                <td>{sub.exam_title}</td>
                <td>{new Date(sub.submitted_at).toLocaleString()}</td>
                <td>
                  <span style={{ color: "#10b981" }}>Completed</span>
                </td>
                <td>
                  <button
                    className="btn-secondary"
                    style={{ padding: "5px 10px" }}
                  >
                    <Eye size={14} /> View Details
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

export default ViewResults;
