import { useState } from "react";
import { addStudent } from "../services/api";

export default function AddStudent() {
  const [student, setStudent] = useState({
    studentId: "",
    name: "",
    email: "",
    course: "",
    cgpa: "",
  });

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addStudent(student);
    alert("Student Added Successfully!");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Student</h2>

      <form onSubmit={handleSubmit}>
        <input name="studentId" placeholder="Student ID" onChange={handleChange} />
        <br /><br />

        <input name="name" placeholder="Name" onChange={handleChange} />
        <br /><br />

        <input name="email" placeholder="Email" onChange={handleChange} />
        <br /><br />

        <input name="course" placeholder="Course" onChange={handleChange} />
        <br /><br />

        <input name="cgpa" placeholder="CGPA" onChange={handleChange} />
        <br /><br />

        <button type="submit">Add Student</button>
      </form>
    </div>
  );
}