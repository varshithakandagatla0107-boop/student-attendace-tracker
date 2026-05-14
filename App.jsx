import React, { useState } from "react";
import LoginPage from "./components/LoginPage";
import Dashboard from "./components/Dashboard";
import MarkAttendance from "./components/MarkAttendance";
import AttendanceHistory from "./components/AttendanceHistory";
import AttendanceStats from "./components/AttendanceStats";
import "./App.css";

function App() {
  const [currentPage, setCurrentPage] = useState("login");
  const [loggedInStudent, setLoggedInStudent] = useState(null);
  const [attendanceRecords, setAttendanceRecords] = useState({});
  const [registeredStudents, setRegisteredStudents] = useState([
    { name: "Arjun Kumar", email: "arjun@student.com", password: "pass123" },
    { name: "Priya Sharma", email: "priya@student.com", password: "pass123" },
    { name: "Ravi Teja", email: "ravi@student.com", password: "pass123" },
    { name: "Sneha Reddy", email: "sneha@student.com", password: "pass123" },
    { name: "Kiran Babu", email: "kiran@student.com", password: "pass123" },
  ]);

  function handleLogin(email, password) {
    const student = registeredStudents.find(
      (s) => s.email === email && s.password === password
    );
    if (student) {
      setLoggedInStudent(student);
      setCurrentPage("dashboard");
      return { success: true };
    } else {
      return { success: false, message: "Invalid email or password. Please try again." };
    }
  }

  function handleRegister(name, email, password) {
    const alreadyExists = registeredStudents.find((s) => s.email === email);
    if (alreadyExists) {
      return { success: false, message: "This email is already registered!" };
    }
    const newStudent = { name, email, password };
    setRegisteredStudents([...registeredStudents, newStudent]);
    return { success: true, message: "Registration successful! Please login." };
  }

  function handleMarkAttendance(date, status) {
    const email = loggedInStudent.email;
    const existingRecords = attendanceRecords[email] || [];
    const alreadyMarked = existingRecords.find((r) => r.date === date);
    if (alreadyMarked) {
      return { success: false, message: "Attendance already marked for today!" };
    }
    const newEntry = { date: date, status: status };
    const updatedRecords = [...existingRecords, newEntry];
    setAttendanceRecords({
      ...attendanceRecords,
      [email]: updatedRecords,
    });
    return { success: true, message: `Attendance marked as ${status} for ${date}` };
  }

  function handleLogout() {
    setLoggedInStudent(null);
    setCurrentPage("login");
  }

  function getStudentRecords() {
    if (!loggedInStudent) return [];
    return attendanceRecords[loggedInStudent.email] || [];
  }

  return (
    <div className="app-wrapper">
      {currentPage === "login" && (
        <LoginPage onLogin={handleLogin} onRegister={handleRegister} />
      )}

      {currentPage !== "login" && loggedInStudent && (
        <div className="app-layout">
          <div className="sidebar">
            <div className="sidebar-header">
              <div className="sidebar-logo">📚</div>
              <h2>AttendTrack</h2>
              <p className="sidebar-tagline">Student Portal</p>
            </div>

            <div className="student-info-box">
              <div className="student-avatar">
                {loggedInStudent.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="student-name">{loggedInStudent.name}</p>
                <p className="student-email">{loggedInStudent.email}</p>
              </div>
            </div>

            <nav className="sidebar-nav">
              <button
                className={currentPage === "dashboard" ? "nav-btn active" : "nav-btn"}
                onClick={() => setCurrentPage("dashboard")}
              >
                🏠 Dashboard
              </button>
              <button
                className={currentPage === "mark" ? "nav-btn active" : "nav-btn"}
                onClick={() => setCurrentPage("mark")}
              >
                ✅ Mark Attendance
              </button>
              <button
                className={currentPage === "history" ? "nav-btn active" : "nav-btn"}
                onClick={() => setCurrentPage("history")}
              >
                📋 View History
              </button>
              <button
                className={currentPage === "stats" ? "nav-btn active" : "nav-btn"}
                onClick={() => setCurrentPage("stats")}
              >
                📊 My Statistics
              </button>
            </nav>

            <button className="logout-btn" onClick={handleLogout}>
              🚪 Logout
            </button>
          </div>

          <div className="main-content">
            {currentPage === "dashboard" && (
              <Dashboard
                student={loggedInStudent}
                records={getStudentRecords()}
                onNavigate={setCurrentPage}
              />
            )}

            {currentPage === "mark" && (
              <MarkAttendance
                student={loggedInStudent}
                records={getStudentRecords()}
                onMarkAttendance={handleMarkAttendance}
              />
            )}

            {currentPage === "history" && (
              <AttendanceHistory
                student={loggedInStudent}
                records={getStudentRecords()}
              />
            )}

            {currentPage === "stats" && (
              <AttendanceStats
                student={loggedInStudent}
                records={getStudentRecords()}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;