import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function TeacherDashboard() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <div className="dashboard">
        <h1>Teacher Dashboard</h1>

        <div className="card-grid">
          <div
            className="dashboard-card"
            onClick={() => navigate("/students")}
          >
            <h2>View Students</h2>
          </div>

          <div
            className="dashboard-card"
            onClick={() => navigate("/students")}
          >
            <h2>Add Student</h2>
          </div>

          <div
            className="dashboard-card"
            onClick={() => navigate("/students")}
          >
            <h2>Edit Student</h2>
          </div>
        </div>
      </div>
    </>
  );
}

export default TeacherDashboard;