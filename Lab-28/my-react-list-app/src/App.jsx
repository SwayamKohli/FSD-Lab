// src/App.jsx
import { useState } from 'react';
import './App.css';

function App() {
  // Initial list of students
  const [students, setStudents] = useState([
    { id: 1, name: 'Swayam Kohli', course: 'B.Tech' },
    { id: 2, name: 'Atharv Gupta', course: 'MBA' },
    { id: 3, name: 'Priya Singh', course: 'BBA' }
  ]);

  // Function to add a new student
  const addStudent = () => {
    const newStudent = {
      id: Date.now(),
      name: `Student ${students.length + 1}`,
      course: 'CSE'
    };
    setStudents([...students, newStudent]);
  };

  return (
    <div className="app">
      <h1>Amity University – Student List</h1>
      
      <button onClick={addStudent} style={{ marginBottom: '20px' }}>
        Add Student
      </button>

      <ul className="student-list">
        {students.length === 0 ? (
          <p>No students available.</p>
        ) : (
          students.map(student => (
            <li key={student.id} className="student-item">
              <strong>{student.name}</strong> — {student.course}
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default App;