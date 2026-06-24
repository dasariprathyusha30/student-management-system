const express = require("express");
const router = express.Router();
const pool = require("../db");

// Get All Teachers
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM teachers ORDER BY id"
    );

    res.json(result.rows);
  } catch (err) {
    console.log(err);
  }
});

// Get Single Teacher
router.get("/:id", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM teachers WHERE id=$1",
      [req.params.id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.log(err);
  }
});

// Add Teacher
// Add Teacher
router.post("/", async (req, res) => {
  try {
    const { name, email, subject } = req.body;

    const result = await pool.query(
      `INSERT INTO teachers
      (name,email,subject)
      VALUES($1,$2,$3)
      RETURNING *`,
      [name, email, subject]
    );

    res.status(201).json(result.rows[0]);

  } catch (err) {
    console.log(err);

    if (err.code === "23505") {
      return res.status(400).json({
        message: "Teacher email already exists"
      });
    }

    res.status(500).json({
      message: "Server Error"
    });
  }
});

// Update Teacher
router.put("/:id", async (req, res) => {
  try {
    const { name, email, subject } = req.body;

    const result = await pool.query(
      `UPDATE teachers
      SET name=$1,
          email=$2,
          subject=$3
      WHERE id=$4
      RETURNING *`,
      [name, email, subject, req.params.id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.log(err);
  }
});

// Delete Teacher
router.delete("/:id", async (req, res) => {
  try {
    await pool.query(
      "DELETE FROM teachers WHERE id=$1",
      [req.params.id]
    );

    res.json({
      message: "Teacher Deleted Successfully"
    });
  } catch (err) {
    console.log(err);
  }
});

module.exports = router;