import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import StudentList from './pages/StudentList';
import Profiles from './pages/Profiles';
import AddStudent from './pages/AddStudent';

function App() {
  // Lifted state: lives here so all routes can access it!
  const [students, setStudents] = useState([
    { id: '1024', name: 'Alice Walker', major: 'Cybersecurity', gpa: '3.90' },
    { id: '2048', name: 'David Chen', major: 'Software Engineering', gpa: '3.45' },
    { id: '4096', name: 'Maya Patel', major: 'Data Science', gpa: '3.75' },
  ]);

  const addStudent = (newStudent) => {
    setStudents([...students, newStudent]);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow max-w-6xl w-full mx-auto p-6">
        <Routes>
          <Route path="/" element={<StudentList students={students} />} />
          <Route path="/profiles" element={<Profiles students={students} />} />
          <Route path="/add" element={<AddStudent addStudent={addStudent} />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;