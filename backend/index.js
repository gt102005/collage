const express = require("express");
const mysql = require("mysql2/promise");
const cors = require("cors");
const crypto = require("crypto");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "college_db",
});

// --- ADMIN LOGIN (CLEANED) ---
// backend/index.js
app.post("/api/admin/login", async (req, res) => {
  const { username, password } = req.body;
  try {
    const [rows] = await db.query(
      "SELECT id, username FROM admins WHERE username = ? AND password = ?",
      [username, password]
    );

    if (rows.length > 0) {
      // Send role explicitly to the frontend
      res.json({
        success: true,
        admin: rows[0],
        role: "admin",
      });
    } else {
      res
        .status(401)
        .json({ success: false, message: "Invalid Admin Credentials" });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- STUDENT AUTH & PROFILE ---
app.post("/api/student/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const [rows] = await db.query(
      "SELECT id, name, email FROM students WHERE email = ? AND password = ?",
      [email, password]
    );
    if (rows.length > 0) res.json({ success: true, student: rows[0] });
    else
      res.status(401).json({ success: false, message: "Invalid credentials" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/student/profile/:id", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM students WHERE id = ?", [
      req.params.id,
    ]);
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put("/api/student/profile/update", async (req, res) => {
  const {
    id,
    name,
    roll_number,
    department,
    current_year_sem,
    contact_no,
    parent_no,
    address,
  } = req.body;
  try {
    const [status] = await db.query(
      "SELECT is_locked FROM students WHERE id = ?",
      [id]
    );
    if (status[0].is_locked)
      return res.status(403).json({ error: "Profile is locked." });

    const query = `UPDATE students SET name=?, roll_number=?, department=?, current_year_sem=?, contact_no=?, parent_no=?, address=? WHERE id=?`;
    await db.query(query, [
      name,
      roll_number,
      department,
      current_year_sem,
      contact_no,
      parent_no,
      address,
      id,
    ]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- EXAM & MANAGEMENT ROUTES ---
app.get("/api/exams", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM exams ORDER BY start_time ASC"
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// backend/index.js

app.get("/api/questions/:examId", async (req, res) => {
  const { examId } = req.params;
  try {
    // Query the database for questions linked to the specific ID
    const [rows] = await db.query("SELECT * FROM questions WHERE exam_id = ?", [
      examId,
    ]);

    if (rows.length === 0) {
      return res
        .status(404)
        .json({ error: "No questions found for this exam ID." });
    }

    res.json(rows);
  } catch (err) {
    console.error("Database Error:", err.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.post("/api/admin/create-exam", async (req, res) => {
  const { title, start_time, end_time, duration_minutes } = req.body;
  try {
    const [result] = await db.query(
      "INSERT INTO exams (title, start_time, end_time, duration_minutes) VALUES (?, ?, ?, ?)",
      [title, start_time, end_time, duration_minutes]
    );
    res.json({ success: true, examId: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/admin/add-questions", async (req, res) => {
  const { examId, questions } = req.body;
  try {
    const values = questions.map((q) => [
      examId,
      q.text,
      q.type,
      q.a || null,
      q.b || null,
      q.c || null,
      q.d || null,
      q.correct || null,
      q.language || null,
    ]);
    await db.query(
      "INSERT INTO questions (exam_id, question_text, question_type, option_a, option_b, option_c, option_d, correct_option, coding_language) VALUES ?",
      [values]
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/student/submit-exam", async (req, res) => {
  const { studentId, examId, answers } = req.body;
  try {
    await db.query(
      "INSERT INTO exam_submissions (student_id, exam_id, answers) VALUES (?, ?, ?)",
      [studentId, examId, JSON.stringify(answers)]
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// backend/index.js
app.get("/api/student/completed-exams/:studentId", async (req, res) => {
  const { studentId } = req.params;
  try {
    // Select only the exam IDs this specific student has submitted
    const [rows] = await db.query(
      "SELECT exam_id FROM exam_submissions WHERE student_id = ?",
      [studentId]
    );
    // Return a simple array of IDs: [1, 2, 5]
    const completedIds = rows.map((row) => row.exam_id);
    res.json(completedIds);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
