import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Student Management System</h2>

      <div>
        <Link to="/">Principal</Link>
        <Link to="/teachers">Teachers</Link>
        <Link to="/students">Students</Link>
        <Link to="/teacher-dashboard">Teacher Dashboard</Link>
      </div>
    </nav>
  );
}

export default Navbar;