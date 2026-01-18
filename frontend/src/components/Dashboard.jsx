import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  BookOpen,
  Clock,
  Lock,
  Unlock,
  Award,
  Calendar,
  Hash,
  Phone,
  MapPin,
} from "lucide-react";

const Dashboard = ({ view }) => {
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [availableExams, setAvailableExams] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const studentId = sessionStorage.getItem("studentId");
        if (!studentId) return;

        // 1. Fetch Profile Data
        const studentRes = await axios.get(
          `http://localhost:5000/api/student/profile/${studentId}`
        );
        setStudent(studentRes.data);

        // 2. Fetch Exams and Submissions to filter
        const [examRes, completedRes] = await Promise.all([
          axios.get("http://localhost:5000/api/exams"),
          axios.get(
            `http://localhost:5000/api/student/completed-exams/${studentId}`
          ),
        ]);

        const allExams = examRes.data;
        const completedIds = completedRes.data;

        // 3. Filter: Only show exams NOT already submitted
        const filtered = allExams.filter(
          (exam) => !completedIds.includes(exam.id)
        );

        setAvailableExams(filtered);
        setLoading(false);
      } catch (err) {
        console.error("Dashboard error:", err);
        setLoading(false);
      }
    };

    fetchData();
  }, [view]);

  if (loading)
    return <div className="content-padding">Loading Dashboard...</div>;

  // --- VIEW: MY EXAMS ---
  if (view === "exams") {
    return (
      <div className="content-padding">
        <h2 style={{ marginBottom: "20px" }}>Available Examinations</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "20px",
          }}
        >
          {availableExams.length > 0 ? (
            availableExams.map((exam) => (
              <div key={exam.id} className="exam-card">
                <h3>{exam.title}</h3>
                <p>
                  <Clock size={16} /> Duration: {exam.duration_minutes} Mins
                </p>
                <button
                  className="btn-primary"
                  style={{ width: "100%", marginTop: "15px" }}
                  onClick={() => navigate(`/exam/${exam.id}`)}
                >
                  Start Exam
                </button>
              </div>
            ))
          ) : (
            <div
              className="exam-card"
              style={{ textAlign: "center", gridColumn: "1/-1" }}
            >
              <p>
                You have completed all assigned exams or none are currently
                scheduled.
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }

  // --- VIEW: PROFILE (DASHBOARD) ---
  return (
    <div className="content-padding">
      <div className="exam-card">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "20px",
          }}
        >
          <h2>Student Profile</h2>
          {student.is_locked ? (
            <span
              style={{
                color: "red",
                display: "flex",
                alignItems: "center",
                gap: "5px",
              }}
            >
              <Lock size={18} /> Locked
            </span>
          ) : (
            <span
              style={{
                color: "green",
                display: "flex",
                alignItems: "center",
                gap: "5px",
              }}
            >
              <Unlock size={18} /> Active
            </span>
          )}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "20px",
          }}
        >
          {/* Section 1: Academic Info */}
          <div className="profile-section">
            <h4
              style={{
                color: "#4361ee",
                borderBottom: "1px solid #eee",
                paddingBottom: "10px",
              }}
            >
              Academic Details
            </h4>
            <p>
              <strong>
                <User size={14} /> Name:
              </strong>{" "}
              {student.name}
            </p>
            <p>
              <strong>
                <Hash size={14} /> Roll Number:
              </strong>{" "}
              {student.roll_number || "Not Set"}
            </p>
            <p>
              <strong>
                <BookOpen size={14} /> Department:
              </strong>{" "}
              {student.department || "Not Set"}
            </p>
            <p>
              <strong>
                <Award size={14} /> Current Year/Sem:
              </strong>{" "}
              {student.current_year_sem || "Not Set"}
            </p>
          </div>

          {/* Section 2: Contact Info */}
          <div className="profile-section">
            <h4
              style={{
                color: "#4361ee",
                borderBottom: "1px solid #eee",
                paddingBottom: "10px",
              }}
            >
              Contact Information
            </h4>
            <p>
              <strong>
                <Mail size={14} /> Email:
              </strong>{" "}
              {student.email}
            </p>
            <p>
              <strong>
                <Phone size={14} /> Student Contact:
              </strong>{" "}
              {student.contact_no || "Not Set"}
            </p>
            <p>
              <strong>
                <Phone size={14} /> Parent Contact:
              </strong>{" "}
              {student.parent_no || "Not Set"}
            </p>
            <p>
              <strong>
                <MapPin size={14} /> Address:
              </strong>{" "}
              {student.address || "Not Set"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
