import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Camera,
  Clock,
  CheckCircle,
  ChevronRight,
  ChevronLeft,
  AlertCircle,
  Code,
} from "lucide-react";

const ExamRoom = () => {
  // 1. Get the ID from the URL
  const { id } = useParams();
  const navigate = useNavigate();
  const videoRef = useRef(null);

  // State Management
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [permissionGranted, setPermissionGranted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [stream, setStream] = useState(null);
  const [error, setError] = useState(null); // Added error state

  // Step 1: Request Camera & Mic Permissions
  const requestPermissions = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      setStream(mediaStream);
      if (videoRef.current) videoRef.current.srcObject = mediaStream;
      setPermissionGranted(true);
      loadExamData();
    } catch (err) {
      alert("Camera and Mic access are strictly required to start the exam.");
    }
  };

  // Step 2: Load Exam and Questions with Sanitized ID
  const loadExamData = async () => {
    try {
      // FIX: Clean the ID to remove any potential colons from the URL
      const cleanId = id.toString().replace(":", "");

      // Fetch questions - Clean URL
      const qRes = await axios.get(
        `http://localhost:5000/api/questions/${cleanId}`
      );

      // Fetch exams to get the duration
      const eRes = await axios.get(`http://localhost:5000/api/exams`);
      const currentExam = eRes.data.find((e) => e.id === parseInt(cleanId));

      setQuestions(qRes.data);
      if (currentExam) setTimeLeft(currentExam.duration_minutes * 60);

      setLoading(false);
      setError(null);
    } catch (err) {
      console.error("Initialization error:", err);
      // Provides feedback if questions are missing in MariaDB
      setError(
        err.response?.data?.error || "Failed to load questions. Check database."
      );
      setLoading(false);
    }
  };

  // Step 3: Timer Logic
  useEffect(() => {
    if (!permissionGranted || timeLeft <= 0 || loading) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit(); // Auto-submit when time hits 0
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [permissionGranted, timeLeft, loading]);

  // Cleanup tracks when leaving
  useEffect(() => {
    return () => {
      if (stream) stream.getTracks().forEach((track) => track.stop());
    };
  }, [stream]);

  const handleOptionChange = (qId, option) => {
    setAnswers({ ...answers, [qId]: option });
  };

  const handleSubmit = async () => {
    try {
      const studentId = sessionStorage.getItem("studentId");
      const cleanId = id.toString().replace(":", "");

      await axios.post("http://localhost:5000/api/student/submit-exam", {
        studentId,
        examId: cleanId,
        answers,
      });
      alert("Exam submitted successfully!");
      navigate("/exams");
    } catch (err) {
      alert("Submission failed. Please check your internet connection.");
    }
  };

  // Permission UI
  if (!permissionGranted) {
    return (
      <div
        className="exam-card"
        style={{
          textAlign: "center",
          padding: "50px",
          maxWidth: "600px",
          margin: "50px auto",
        }}
      >
        <Camera size={48} color="#4361ee" style={{ marginBottom: "20px" }} />
        <h2>Security Check</h2>
        <p>
          To ensure exam integrity, please enable your camera and microphone.
        </p>
        <button
          className="btn-primary"
          onClick={requestPermissions}
          style={{ marginTop: "20px" }}
        >
          Grant Permissions & Start
        </button>
      </div>
    );
  }

  // Loading and Error Handling UI
  if (loading)
    return <div className="content-padding">Loading exam questions...</div>;
  if (error)
    return (
      <div
        className="content-padding"
        style={{ textAlign: "center", color: "#dc3545" }}
      >
        <AlertCircle size={48} style={{ marginBottom: "10px" }} />
        <h3>Error: {error}</h3>
        <button className="btn-secondary" onClick={() => navigate("/exams")}>
          Return to Dashboard
        </button>
      </div>
    );

  const currentQ = questions[currentIdx];

  return (
    <div
      className="exam-container"
      style={{ display: "flex", gap: "20px", padding: "20px" }}
    >
      {/* Left Side: Question Area */}
      <div
        style={{
          flex: 1,
          background: "white",
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderBottom: "1px solid #eee",
            paddingBottom: "15px",
            marginBottom: "20px",
          }}
        >
          <span style={{ fontWeight: "bold", color: "#666" }}>
            Question {currentIdx + 1} of {questions.length}
          </span>
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              color: timeLeft < 300 ? "#dc3545" : "#4361ee",
              fontWeight: "bold",
              fontSize: "18px",
            }}
          >
            <Clock size={20} /> {Math.floor(timeLeft / 60)}:
            {String(timeLeft % 60).padStart(2, "0")}
          </span>
        </div>

        <div className="question-body fade-in">
          <h3 style={{ lineHeight: "1.6", marginBottom: "25px" }}>
            {currentQ?.question_text}
          </h3>

          {currentQ?.question_type === "mcq" ? (
            <div style={{ display: "grid", gap: "12px" }}>
              {["a", "b", "c", "d"].map((opt) => (
                <label
                  key={opt}
                  style={{
                    padding: "15px",
                    border: "1px solid #e0e0e0",
                    borderRadius: "10px",
                    cursor: "pointer",
                    display: "flex",
                    gap: "12px",
                    transition: "0.2s",
                    background:
                      answers[currentQ.id] === opt.toUpperCase()
                        ? "#f0f4ff"
                        : "transparent",
                    borderColor:
                      answers[currentQ.id] === opt.toUpperCase()
                        ? "#4361ee"
                        : "#e0e0e0",
                  }}
                >
                  <input
                    type="radio"
                    name={`q-${currentQ.id}`}
                    checked={answers[currentQ.id] === opt.toUpperCase()}
                    onChange={() =>
                      handleOptionChange(currentQ.id, opt.toUpperCase())
                    }
                  />
                  <strong>{opt.toUpperCase()}.</strong>{" "}
                  {currentQ[`option_${opt}`]}
                </label>
              ))}
            </div>
          ) : (
            <div style={{ marginTop: "10px" }}>
              <div
                style={{
                  background: "#2d2d2d",
                  color: "#fff",
                  padding: "10px",
                  borderRadius: "8px 8px 0 0",
                  fontSize: "14px",
                }}
              >
                <Code size={16} /> Solution Editor (
                {currentQ.coding_language || "javascript"})
              </div>
              <textarea
                style={{
                  width: "100%",
                  height: "300px",
                  padding: "20px",
                  background: "#1e1e1e",
                  color: "#d4d4d4",
                  fontFamily: "monospace",
                  border: "none",
                  borderRadius: "0 0 8px 8px",
                  outline: "none",
                  resize: "none",
                }}
                placeholder="// Type your code solution here..."
                value={answers[currentQ.id] || ""}
                onChange={(e) =>
                  handleOptionChange(currentQ.id, e.target.value)
                }
              />
            </div>
          )}
        </div>

        <div
          style={{
            marginTop: "40px",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <button
            className="btn-secondary"
            disabled={currentIdx === 0}
            onClick={() => setCurrentIdx((prev) => prev - 1)}
          >
            <ChevronLeft size={18} /> Previous
          </button>
          {currentIdx === questions.length - 1 ? (
            <button
              className="btn-primary"
              style={{ background: "#10b981" }}
              onClick={handleSubmit}
            >
              Submit Final Exam <CheckCircle size={18} />
            </button>
          ) : (
            <button
              className="btn-primary"
              onClick={() => setCurrentIdx((prev) => prev + 1)}
            >
              Next Question <ChevronRight size={18} />
            </button>
          )}
        </div>
      </div>

      {/* Right Side: Proctoring Feed */}
      <div style={{ width: "300px" }}>
        <div style={{ position: "sticky", top: "20px" }}>
          <div
            style={{
              background: "#000",
              borderRadius: "15px",
              overflow: "hidden",
              border: "4px solid #4361ee",
              aspectRatio: "4/3",
            }}
          >
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transform: "scaleX(-1)",
              }}
            />
          </div>
          <div
            className="exam-card"
            style={{ marginTop: "15px", textAlign: "center" }}
          >
            <p
              style={{
                color: "#ef4444",
                fontSize: "13px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "5px",
              }}
            >
              <AlertCircle size={14} /> Monitoring Active
            </p>
            <p style={{ fontSize: "11px", color: "#666" }}>
              Do not minimize window or switch tabs.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExamRoom;
