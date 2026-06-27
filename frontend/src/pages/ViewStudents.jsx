import { useEffect, useState } from "react";
import { getStudents, deleteStudent } from "../services/api";

export default function ViewStudents() {
  const [students, setStudents] = useState([]);

  const loadStudents = async () => {
    const res = await getStudents();
    setStudents(res.data);
  };

  const handleDelete = async (id) => {
    await deleteStudent(id);
    loadStudents();
  };

  useEffect(() => {
    loadStudents();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Student List</h2>

      <table border="1" width="100%">
        <thead>
          <tr>
            <th>Name</th>
            <th>Student ID</th>
            <th>Email</th>
            <th>Course</th>
            <th>CGPA</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s) => (
            <tr key={s._id}>
              <td>{s.name}</td>
              <td>{s.studentId}</td>
              <td>{s.email}</td>
              <td>{s.course}</td>
              <td>{s.cgpa}</td>
              <td>
                <button onClick={() => handleDelete(s._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}