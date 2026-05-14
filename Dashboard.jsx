import React from "react";

function Dashboard({ student, records, onNavigate }) {

  const totalDays = records.length;
  const presentDays = records.filter((r) => r.status === "Present").length;
  const absentDays = records.filter((r) => r.status === "Absent").length;
  const percentage = totalDays === 0 ? 0 : Math.round((presentDays / totalDays) * 100);

  const today = new Date().toISOString().split("T")[0];
  const markedToday = records.find((r) => r.date === today);

  function getStatusBadge() {
    if (totalDays === 0) return { text: "No records yet", color: "badge-grey" };
    if (percentage >= 75) return { text: "Good Standing ✅", color: "badge-green" };
    if (percentage >= 60) return { text: "Needs Improvement ⚠️", color: "badge-orange" };
    return { text: "Critical - Low Attendance ❌", color: "badge-red" };
  }

  const statusBadge = getStatusBadge();
  const recentRecords = [...records].reverse().slice(0, 5);

  function formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Hello, {student.name.split(" ")[0]}! 👋</h1>
          <p className="page-subtitle">Here's your attendance summary for today</p>
        </div>
        <div className={`status-badge ${statusBadge.color}`}>
          {statusBadge.text}
        </div>
      </div>

      <div className="today-box">
        {markedToday ? (
          <div className="today-marked">
            <span className="today-icon">
              {markedToday.status === "Present" ? "✅" : "❌"}
            </span>
            <div>
              <p className="today-title">Today's Attendance Marked</p>
              <p className="today-detail">
                You marked yourself as <strong>{markedToday.status}</strong> on {formatDate(today)}
              </p>
            </div>
          </div>
        ) : (
          <div className="today-unmarked">
            <span className="today-icon">⏰</span>
            <div>
              <p className="today-title">Attendance Not Marked Yet</p>
              <p className="today-detail">Today is {formatDate(today)}. Don't forget to mark your attendance!</p>
            </div>
            <button className="primary-btn small-btn" onClick={() => onNavigate("mark")}>
              Mark Now
            </button>
          </div>
        )}
      </div>

      <div className="stats-cards-row">
        <div className="stat-card card-blue">
          <div className="stat-icon">📅</div>
          <div className="stat-number">{totalDays}</div>
          <div className="stat-label">Total Classes</div>
        </div>

        <div className="stat-card card-green">
          <div className="stat-icon">✅</div>
          <div className="stat-number">{presentDays}</div>
          <div className="stat-label">Days Present</div>
        </div>

        <div className="stat-card card-red">
          <div className="stat-icon">❌</div>
          <div className="stat-number">{absentDays}</div>
          <div className="stat-label">Days Absent</div>
        </div>

        <div className="stat-card card-purple">
          <div className="stat-icon">📊</div>
          <div className="stat-number">{percentage}%</div>
          <div className="stat-label">Attendance %</div>
        </div>
      </div>

      <div className="dashboard-bottom-row">
        <div className="dashboard-card">
          <h3>📋 Recent Activity</h3>
          {recentRecords.length === 0 ? (
            <p className="empty-msg">No attendance records found. Start marking attendance!</p>
          ) : (
            <table className="mini-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentRecords.map((record, index) => (
                  <tr key={index}>
                    <td>{formatDate(record.date)}</td>
                    <td>
                      <span className={record.status === "Present" ? "tag-present" : "tag-absent"}>
                        {record.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <button className="link-btn" onClick={() => onNavigate("history")}>
            View full history →
          </button>
        </div>

        <div className="dashboard-card">
          <h3>⚡ Quick Actions</h3>
          <div className="quick-actions">
            <button className="quick-action-btn" onClick={() => onNavigate("mark")}>
              <span>✅</span>
              <div>
                <strong>Mark Attendance</strong>
                <p>Record today's attendance</p>
              </div>
            </button>
            <button className="quick-action-btn" onClick={() => onNavigate("history")}>
              <span>📋</span>
              <div>
                <strong>View History</strong>
                <p>See all past records</p>
              </div>
            </button>
            <button className="quick-action-btn" onClick={() => onNavigate("stats")}>
              <span>📊</span>
              <div>
                <strong>My Statistics</strong>
                <p>Detailed analytics</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;