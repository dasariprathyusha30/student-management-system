import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function Students() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [grade, setGrade] = useState("");

  const API = "https://student-management-backend-71lj.onrender.com/students";

  const getStudents = async () => {
    const res = await axios.get(API);
    setStudents(res.data);
  };

  useEffect(() => {
    getStudents();
  }, []);

  const addStudent = async () => {
    await axios.post(API, {
      name,
      age,
      grade,
      teacher_id: 1
    });

    setName("");
    setAge("");
    setGrade("");

    getStudents();
  };

  const deleteStudent = async (id) => {
    await axios.delete(`${API}/${id}`);
    getStudents();
  };

  return (
    <>
      <Navbar />

      <div className="container">
        <h1>Students Management</h1>

        <div className="form">
          <input
            type="text"
            placeholder="Student Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="number"
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />

          <input
            type="text"
            placeholder="Grade"
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
          />

          <button onClick={addStudent}>
            Add Student
          </button>
        </div>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Age</th>
              <th>Grade</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.age}</td>
                <td>{student.grade}</td>

                <td>
                  <button
                    onClick={() =>
                      deleteStudent(student.id)
                    }
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default Students;