import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function Teachers() {
  const [teachers, setTeachers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");

  const API = "https://student-management-backend-71lj.onrender.com/teachers";

  const getTeachers = async () => {
    const res = await axios.get(API);
    setTeachers(res.data);
  };

  useEffect(() => {
    getTeachers();
  }, []);

  const addTeacher = async () => {
    await axios.post(API, {
      name,
      email,
      subject
    });

    getTeachers();

    setName("");
    setEmail("");
    setSubject("");
  };

  const deleteTeacher = async (id) => {
    await axios.delete(`${API}/${id}`);
    getTeachers();
  };

  return (
    <>
      <Navbar />

      <div className="container">
        <h1>Teachers Management</h1>

        <div className="form">
          <input
            type="text"
            placeholder="Teacher Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="text"
            placeholder="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />

          <button onClick={addTeacher}>
            Add Teacher
          </button>
        </div>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Subject</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {teachers.map((teacher) => (
              <tr key={teacher.id}>
                <td>{teacher.id}</td>
                <td>{teacher.name}</td>
                <td>{teacher.email}</td>
                <td>{teacher.subject}</td>

                <td>
                  <button
                    onClick={() =>
                      deleteTeacher(teacher.id)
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

export default Teachers;