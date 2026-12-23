import "./App.css";
import { useState } from "react";
function Header() {
  return (
    <header>
      <h1>Student Card</h1>
      <p>Manage your students</p>
    </header>
  );
}

function SearchBar({ search, setSearch, onSearch }) {
  return (
    <form
      className="search-container"
      onSubmit={(e) => {
        e.preventDefault();
        onSearch();
      }}
    >
      <input
        type="text"
        placeholder="Search students..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button type="submit">🔍</button>
    </form>
  );
}

function StudentList({ search }) {
  const [students, setStudents] = useState([
    {
      id: 1,
      studentId: "ASTU001",
      name: "Sara Ahmed",
      department: "Computer Science",
      year: "2",
      email: "sara@123",
    },
    {
      id: 2,
      studentId: "ASTU002",
      name: "Daniel Bekele",
      department: "Software Engineering",
      year: "1",
      email: "daniel@345",
    },
  ]);
  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.department.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div>
      <h2>Students</h2>
      {filteredStudents.length > 0 ? (
        filteredStudents.map((student) => (
          <StudentCard key={student.id} student={student} />
        ))
      ) : (
        <p>No students found.</p>
      )}
    </div>
  );
}

function StudentCard({ student }) {
  return (
    <div className="student-card">
      <div className="avatar">
        <span>👤</span>
      </div>

      <h3>{student.name}</h3>
      <p>Email:{student.email}</p>
      <p>Department:{student.department}</p>
      <p>Student ID: {student.studentId}</p>
      <p>Year: {student.year}</p>
    </div>
  );
}

function App() {
  const [search, setSearch] = useState("");
  return (
    <div>
      <Header />
      <SearchBar search={search} setSearch={setSearch} />
      <StudentList search={search} />
    </div>
  );
}

export default App;
