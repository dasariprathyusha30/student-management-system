const express = require("express");
const cors = require("cors");

const studentRoutes = require("./routes/students");
const teacherRoutes = require("./routes/teachers");
const principalRoutes = require("./routes/principals");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/students", studentRoutes);
app.use("/teachers", teacherRoutes);
app.use("/principals", principalRoutes);

app.get("/", (req, res) => {
  res.send("API Running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});