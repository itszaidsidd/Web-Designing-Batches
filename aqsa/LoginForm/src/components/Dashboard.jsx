import React, { useState } from 'react';
import './Dashboard.css';

const initialStudents = [
  { id: 'STU-101', name: 'Aarav Sharma', course: 'Computer Science', attendance: '94%', grade: 'A', status: 'Active' },
  { id: 'STU-102', name: 'Priya Patel', course: 'Electronics', attendance: '88%', grade: 'B+', status: 'Active' },
  { id: 'STU-103', name: 'Rohan Verma', course: 'Mechanical', attendance: '72%', grade: 'C', status: 'Warning' },
  { id: 'STU-104', name: 'Ananya Gupta', course: 'Data Science', attendance: '98%', grade: 'A+', status: 'Active' },
  { id: 'STU-105', name: 'Vikram Singh', course: 'Civil Engineering', attendance: '65%', grade: 'D', status: 'Inactive' },
];

const Dashboard = () => {
  const [students, setStudents] = useState(initialStudents);
  const [searchTerm, setSearchTerm] = useState('');
  const [newStudent, setNewStudent] = useState({ name: '', course: '' });

  // Search filter logic
  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.course.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Add new student
  const handleAddStudent = (e) => {
    e.preventDefault();
    if (!newStudent.name || !newStudent.course) return;

    const entry = {
      id: `STU-${100 + students.length + 1}`,
      name: newStudent.name,
      course: newStudent.course,
      attendance: '100%',
      grade: 'N/A',
      status: 'Active',
    };

    setStudents([entry, ...students]);
    setNewStudent({ name: '', course: '' });
  };

  // Delete student
  const handleDelete = (id) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">EduAdmin</h2>
        <nav className="nav">
          <div className="nav-item active">📊 Dashboard</div>
          <div className="nav-item">🎓 Students</div>
          <div className="nav-item">📚 Courses</div>
          <div className="nav-item">📅 Attendance</div>
          <div className="nav-item">⚙️ Settings</div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Header */}
        <header className="header">
          <div>
            <h1 className="title">Student Management</h1>
            <p className="subtitle">Overview of student performance and enrollment</p>
          </div>
          <input
            type="text"
            placeholder="Search by name, ID, or course..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </header>

        {/* Summary Cards */}
        <section className="stats-grid">
          <div className="card">
            <span className="card-label">Total Students</span>
            <h3 className="card-value">{students.length}</h3>
          </div>
          <div className="card">
            <span className="card-label">Active Students</span>
            <h3 className="card-value">
              {students.filter((s) => s.status === 'Active').length}
            </h3>
          </div>
          <div className="card">
            <span className="card-label">Avg. Attendance</span>
            <h3 className="card-value">83.4%</h3>
          </div>
          <div className="card">
            <span className="card-label">Courses Offered</span>
            <h3 className="card-value">12</h3>
          </div>
        </section>

        {/* Quick Add Form */}
        <section className="form-section">
          <h3 className="section-title">Quick Enroll Student</h3>
          <form onSubmit={handleAddStudent} className="enroll-form">
            <input
              type="text"
              placeholder="Student Full Name"
              value={newStudent.name}
              onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
              className="form-input"
            />
            <input
              type="text"
              placeholder="Course (e.g., Computer Science)"
              value={newStudent.course}
              onChange={(e) => setNewStudent({ ...newStudent, course: e.target.value })}
              className="form-input"
            />
            <button type="submit" className="add-button">
              + Add Student
            </button>
          </form>
        </section>

        {/* Student Table */}
        <section className="table-container">
          <h3 className="section-title">Student Directory</h3>
          <table className="student-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Course</th>
                <th>Attendance</th>
                <th>Grade</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.length > 0 ? (
                filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td>{student.id}</td>
                    <td className="student-name">{student.name}</td>
                    <td>{student.course}</td>
                    <td>{student.attendance}</td>
                    <td>{student.grade}</td>
                    <td>
                      <span className={`badge badge-${student.status.toLowerCase()}`}>
                        {student.status}
                      </span>
                    </td>
                    <td>
                      <button
                        onClick={() => handleDelete(student.id)}
                        className="delete-button"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="empty-state">
                    No matching students found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
