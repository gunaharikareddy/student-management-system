import ViewStudents from "./pages/ViewStudents";
import AddStudent from "./pages/AddStudent";
import { useState } from "react";

function App() {
  const [page, setPage] = useState("view");

  return (
    <div>
      <div style={{ padding: "10px" }}>
        <button onClick={() => setPage("view")}>View Students</button>
        <button onClick={() => setPage("add")}>Add Student</button>
      </div>

      {page === "view" ? <ViewStudents /> : <AddStudent />}
    </div>
  );
}

export default App;