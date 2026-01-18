import React, { useState } from "react";
import axios from "axios";
import { Calendar, Clock, List, Code, Send, Trash2 } from "lucide-react";

const AddExam = () => {
  // Exam metadata state
  const [examData, setExamData] = useState({
    title: "",
    start_time: "",
    end_time: "",
    duration: "",
  });

  // 25 MCQs initialized with empty values
  const [mcqs, setMcqs] = useState(
    Array.from({ length: 25 }, (_, i) => ({
      text: "",
      a: "",
      b: "",
      c: "",
      d: "",
      correct: "A",
      type: "mcq",
    }))
  );

  // Single coding question state
  const [codingQuestion, setCodingQuestion] = useState({
    text: "",
    language: "javascript",
    type: "coding",
  });

  const [loading, setLoading] = useState(false);

  const handleMcqChange = (index, field, value) => {
    const updatedMcqs = [...mcqs];
    updatedMcqs[index] = { ...updatedMcqs[index], [field]: value };
    setMcqs(updatedMcqs);
  };

  const handlePublishExam = async () => {
    // Basic Validation
    if (!examData.title || !examData.start_time || !examData.end_time) {
      alert("Please fill in the exam schedule details.");
      return;
    }

    setLoading(true);
    try {
      // Step 1: Create the Exam Header
      const examRes = await axios.post(
        "http://localhost:5000/api/admin/create-exam",
        {
          title: examData.title,
          start_time: examData.start_time,
          end_time: examData.end_time,
          duration_minutes: examData.duration,
        }
      );

      const examId = examRes.data.examId;

      // Step 2: Combine all questions and send
      const allQuestions = [...mcqs, codingQuestion];
      await axios.post("http://localhost:5000/api/admin/add-questions", {
        examId: examId,
        questions: allQuestions,
      });

      alert("Exam Published Successfully!");
      // Reset form or navigate away
    } catch (err) {
      console.error(err);
      alert(
        "Error creating exam: " + (err.response?.data?.error || err.message)
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="content-padding">
      <div className="exam-card">
        <h2 style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <Calendar color="#4361ee" /> Create New Examination
        </h2>

        {/* Exam Schedule Details */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px",
            marginTop: "20px",
          }}
        >
          <div className="info-item">
            <strong>Title:</strong>
            <input
              type="text"
              placeholder="e.g. Unit Test 1"
              onChange={(e) =>
                setExamData({ ...examData, title: e.target.value })
              }
            />
          </div>
          <div className="info-item">
            <strong>Duration (Mins):</strong>
            <input
              type="number"
              placeholder="60"
              onChange={(e) =>
                setExamData({ ...examData, duration: e.target.value })
              }
            />
          </div>
          <div className="info-item">
            <strong>Start Date & Time:</strong>
            <input
              type="datetime-local"
              onChange={(e) =>
                setExamData({ ...examData, start_time: e.target.value })
              }
            />
          </div>
          <div className="info-item">
            <strong>End Date & Time:</strong>
            <input
              type="datetime-local"
              onChange={(e) =>
                setExamData({ ...examData, end_time: e.target.value })
              }
            />
          </div>
        </div>

        <hr style={{ margin: "30px 0", borderColor: "#eee" }} />

        {/* MCQ Section */}
        <h3 style={{ marginBottom: "20px" }}>
          <List size={20} /> Multiple Choice Questions (25)
        </h3>
        <div
          style={{
            maxHeight: "500px",
            overflowY: "auto",
            paddingRight: "15px",
            border: "1px solid #f0f0f0",
            borderRadius: "10px",
            padding: "15px",
          }}
        >
          {mcqs.map((q, index) => (
            <div
              key={index}
              style={{
                marginBottom: "30px",
                padding: "15px",
                background: "#fcfcfc",
                borderRadius: "8px",
              }}
            >
              <p style={{ fontWeight: "bold" }}>Question {index + 1}</p>
              <input
                style={{ width: "100%", marginBottom: "10px" }}
                placeholder="Enter question text..."
                onChange={(e) => handleMcqChange(index, "text", e.target.value)}
              />
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "10px",
                }}
              >
                <input
                  placeholder="Option A"
                  onChange={(e) => handleMcqChange(index, "a", e.target.value)}
                />
                <input
                  placeholder="Option B"
                  onChange={(e) => handleMcqChange(index, "b", e.target.value)}
                />
                <input
                  placeholder="Option C"
                  onChange={(e) => handleMcqChange(index, "c", e.target.value)}
                />
                <input
                  placeholder="Option D"
                  onChange={(e) => handleMcqChange(index, "d", e.target.value)}
                />
              </div>
              <div style={{ marginTop: "10px" }}>
                <strong>Correct Option: </strong>
                <select
                  onChange={(e) =>
                    handleMcqChange(index, "correct", e.target.value)
                  }
                >
                  <option value="A">A</option>
                  <option value="B">B</option>
                  <option value="C">C</option>
                  <option value="D">D</option>
                </select>
              </div>
            </div>
          ))}
        </div>

        <hr style={{ margin: "30px 0", borderColor: "#eee" }} />

        {/* Coding Question Section */}
        <h3 style={{ marginBottom: "20px" }}>
          <Code size={20} /> Final Coding Challenge
        </h3>
        <div
          style={{
            background: "#f8f9ff",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <textarea
            style={{
              width: "100%",
              minHeight: "120px",
              padding: "15px",
              borderRadius: "8px",
              border: "1px solid #ddd",
            }}
            placeholder="Explain the coding problem, constraints, and examples..."
            onChange={(e) =>
              setCodingQuestion({ ...codingQuestion, text: e.target.value })
            }
          />
          <div style={{ marginTop: "10px" }}>
            <strong>Primary Language: </strong>
            <select
              onChange={(e) =>
                setCodingQuestion({
                  ...codingQuestion,
                  language: e.target.value,
                })
              }
            >
              <option value="javascript">JavaScript</option>
              <option value="python">Python</option>
              <option value="cpp">C++</option>
              <option value="java">Java</option>
            </select>
          </div>
        </div>

        <button
          className="btn-primary"
          style={{
            width: "100%",
            marginTop: "40px",
            padding: "15px",
            fontSize: "16px",
          }}
          onClick={handlePublishExam}
          disabled={loading}
        >
          {loading ? "Publishing Exam..." : "Publish Examination"}
        </button>
      </div>
    </div>
  );
};

export default AddExam;
