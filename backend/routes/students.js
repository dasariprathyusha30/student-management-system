const express = require("express");
const router = express.Router();
const pool = require("../db");

// Get All Students
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM students ORDER BY id"
    );

    res.json(result.rows);
  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
});

// Get Single Student
router.get("/:id", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM students WHERE id=$1",
      [req.params.id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.log(err);
  }
});

// Add Student
router.post("/", async (req, res) => {
  try {
    const { name, age, grade, teacher_id } = req.body;

    const result = await pool.query(
      `INSERT INTO students
      (name, age, grade, teacher_id)
      VALUES ($1,$2,$3,$4)
      RETURNING *`,
      [name, age, grade, teacher_id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.log(err);
  }
});

// Update Student
router.put("/:id", async (req, res) => {
  try {
    const { name, age, grade, teacher_id } = req.body;

    const result = await pool.query(
      `UPDATE students
       SET name=$1,
           age=$2,
           grade=$3,
           teacher_id=$4
       WHERE id=$5
       RETURNING *`,
      [name, age, grade, teacher_id, req.params.id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.log(err);
  }
});

// Delete Student
router.delete("/:id", async (req, res) => {
  try {
    await pool.query(
      "DELETE FROM students WHERE id=$1",
      [req.params.id]
    );

    res.json({
      message: "Student Deleted Successfully"
    });
  } catch (err) {
    console.log(err);
  }
});

module.exports = router;