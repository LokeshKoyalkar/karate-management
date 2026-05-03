const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const { v4: uuidv4 } = require("uuid");

const app = express();

// ✅ Middleware (VERY IMPORTANT)
app.use(cors());
app.use(express.json());

// ✅ MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Lokesh@7675", // put your mysql password
  database: "karate_db"
});

db.connect(err => {
  if (err) {
    console.log("Database Error:", err);
  } else {
    console.log("MySQL Connected ✅");
  }
});

// ✅ Test route
app.get("/", (req, res) => {
  res.send("Server + Database Running 🚀");
});

// ✅ Add student API
app.post("/add-student", (req, res) => {
  const { name, dob, phone, parent_name, parent_phone, belt } = req.body;

  // Generate Student ID
  const student_id = "KARATE-" + uuidv4().slice(0, 6).toUpperCase();

  const sql = `
    INSERT INTO students 
    (student_id, name, dob, phone, parent_name, parent_phone, belt)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [student_id, name, dob, phone, parent_name, parent_phone, belt],
    (err, result) => {
      if (err) {
        console.log("Insert Error:", err);
        res.status(500).send("Error saving student");
      } else {
        res.send({
          message: "Student added successfully",
          student_id: student_id
        });
      }
    }
  );
});

app.get("/students", (req, res) => {
  const sql = "SELECT * FROM students";

  db.query(sql, (err, result) => {
    if (err) {
      console.log(err);
      res.status(500).send("Error fetching students");
    } else {
      res.send(result);
    }
  });
});

// ✅ Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});