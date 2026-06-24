const express = require("express");
const router = express.Router();
const pool = require("../db");

// Test Route
router.get("/dashboard", async (req, res) => {
  try {
    const teachers = await pool.query(
      "SELECT * FROM teachers ORDER BY id"
    );

    const students = await pool.query(
      "SELECT * FROM students ORDER BY id"
    );

    res.json({
      totalTeachers: teachers.rows.length,
      totalStudents: students.rows.length,
      teachers: teachers.rows,
      students: students.rows
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: error.message
    });
  }
});

// Get All Principals
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM principals ORDER BY id"
    );

    res.json(result.rows);

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: error.message
    });
  }
});

module.exports = router;