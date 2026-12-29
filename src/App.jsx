
import { useState } from 'react';
import './App.css';

const students = [
  { name: 'Bhavya', reg: '24001', dept: 'CSE', cgpa: 9.2, status: 'Active' },
  { name: 'Surya', reg: '24002', dept: 'CSE', cgpa: 8.5, status: 'Active' },
  { name: 'Varshini', reg: '24003', dept: 'ECE', cgpa: 9.0, status: 'Inactive' },
  { name: 'Lokesh', reg: '24004', dept: 'CSE', cgpa: 8.8, status: 'Active' }
];

function Header() {
  return <header><h1>Student Academic Management System</h1></header>;
}

function StudentDetails({ student, close }) {
  if (!student) return null;

  return (
    <div className="modal" onClick={close}>
      <div className="modal-content" role="dialog"
        aria-modal="true" aria-labelledby="details-title"
        onClick={e => e.stopPropagation()}>
        <button onClick={close}>Close</button>
        <h2 id="details-title">Student Details</h2>
        <p>Name: {student.name}</p>
        <p>Register Number: {student.reg}</p>
        <p>Department: {student.dept}</p>
        <p>CGPA: {student.cgpa}</p>
        <p>Status: {student.status}</p>
      </div>
    </div>
  );
}

function StudentCard({ student, onSelect }) {
  return (
    <div className="card">
      <h3>{student.name}</h3>
      <p>{student.dept}</p>
      <p>CGPA: {student.cgpa}</p>
      <button onClick={() => onSelect(student)}>View Details</button>
    </div>
  );
}

function StudentList({ onSelect }) {
  return (
    <div className="student-list">
      {students.map(student => (
        <StudentCard key={student.reg}
          student={student} onSelect={onSelect} />
      ))}
    </div>
  );
}

function App() {
  const [selected, setSelected] = useState(null);

  return (
    <div>
      <Header />
      <StudentList onSelect={setSelected} />
      <StudentDetails student={selected}
        close={() => setSelected(null)} />
    </div>
  );
}

export default App;
