import React, { useState } from "react";
import axios from "axios";
import { Mail, Send, Loader2 } from "lucide-react";

const AddStudent = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", msg: "" });

  const handleInvite = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", msg: "" });

    try {
      // Inside the handleInvite function in AddStudent.jsx
      const res = await axios.post(
        "http://localhost:5000/api/admin/invite-student",
        { email }
      );
      if (res.data.success) {
        setStatus({
          type: "success",
          msg: `Student Created! Password is: ${res.data.generatedPassword}`,
        });
        setEmail("");
      }
      if (res.data.success) {
        setStatus({ type: "success", msg: `Invitation sent to ${email}!` });
        setEmail("");
      }
    } catch (err) {
      setStatus({
        type: "error",
        msg: err.response?.data?.error || "Failed to send invitation.",
      });
    }
    setLoading(false);
  };

  return (
    <div className="content-area">
      <div
        className="exam-card"
        style={{ maxWidth: "450px", margin: "40px auto", textAlign: "center" }}
      >
        <div
          style={{
            background: "#eef2ff",
            width: "50px",
            height: "50px",
            borderRadius: "12px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 20px",
          }}
        >
          <Mail color="#4361ee" size={24} />
        </div>

        <h2 style={{ marginBottom: "10px" }}>Quick Invite</h2>
        <p
          style={{
            color: "var(--text-secondary)",
            marginBottom: "25px",
            fontSize: "14px",
          }}
        >
          Enter the student's email address to send their login credentials.
        </p>

        <form
          onSubmit={handleInvite}
          style={{ display: "flex", flexDirection: "column", gap: "15px" }}
        >
          <div
            className="info-item"
            style={{ display: "flex", alignItems: "center", gap: "10px" }}
          >
            <Mail size={18} color="#a3aed0" />
            <input
              type="email"
              placeholder="student@college.edu"
              style={{
                border: "none",
                outline: "none",
                width: "100%",
                background: "transparent",
              }}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="btn-primary"
            disabled={loading}
            style={{ width: "100%", justifyContent: "center" }}
          >
            {loading ? (
              <Loader2 className="animate-spin" size={18} />
            ) : (
              <>
                <Send size={18} /> Send Invitation
              </>
            )}
          </button>
        </form>

        {status.msg && (
          <div
            style={{
              marginTop: "20px",
              padding: "10px",
              borderRadius: "8px",
              fontSize: "14px",
              background: status.type === "success" ? "#ecfdf5" : "#fef2f2",
              color: status.type === "success" ? "#059669" : "#dc2626",
              border: `1px solid ${
                status.type === "success" ? "#10b981" : "#f87171"
              }`,
            }}
          >
            {status.msg}
          </div>
        )}
      </div>
    </div>
  );
};

export default AddStudent;
