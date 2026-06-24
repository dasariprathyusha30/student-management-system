import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function PrincipalDashboard() {
  const navigate = useNavigate();

  const [teachers, setTeachers] = useState([]);
  const [students, setStudents] = useState([]);
  const [totalTeachers, setTotalTeachers] = useState(0);
  const [totalStudents, setTotalStudents] = useState(0);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await axios.get(
        "https://student-management-backend-71lj.onrender.com/principals/dashboard"
      );

      setTeachers(response.data.teachers || []);
      setStudents(response.data.students || []);
      setTotalTeachers(response.data.totalTeachers || 0);
      setTotalStudents(response.data.totalStudents || 0);
    } catch (error) {
      console.error("Dashboard Error:", error);
    }
  };

  return (
    <>
      <Navbar />

      <div className="container">
        <h1>Principal Dashboard</h1>

        <div className="card-grid">
          <div className="dashboard-card">
            <h2>Total Teachers</h2>
            <h1>{totalTeachers}</h1>
          </div>

          <div className="dashboard-card">
            <h2>Total Students</h2>
            <h1>{totalStudents}</h1>
          </div>

          <div
            className="dashboard-card"
            onClick={() => navigate("/teachers")}
          >
            <h2>Manage Teachers</h2>
          </div>

          <div
            className="dashboard-card"
            onClick={() => navigate("/students")}
          >
            <h2>Manage Students</h2>
          </div>
        </div>

        <br />

        <h2>Teachers Details</h2>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Subject</th>
            </tr>
          </thead>

          <tbody>
            {teachers.length > 0 ? (
              teachers.map((teacher) => (
                <tr key={teacher.id}>
                  <td>{teacher.id}</td>
                  <td>{teacher.name}</td>
                  <td>{teacher.email}</td>
                  <td>{teacher.subject}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4">No Teachers Found</td>
              </tr>
            )}
          </tbody>
        </table>

        <br />

        <h2>Students Details</h2>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Age</th>
              <th>Grade</th>
            </tr>
          </thead>

          <tbody>
            {students.length > 0 ? (
              students.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>{student.name}</td>
                  <td>{student.age}</td>
                  <td>{student.grade}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4">No Students Found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default PrincipalDashboard;