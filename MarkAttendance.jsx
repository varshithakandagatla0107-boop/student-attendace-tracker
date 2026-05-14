import React, { useState } from "react";

function MarkAttendance({ student, records, onMarkAttendance }) {

  const today = new Date().toISOString().split("T")[0];
  const [selectedDate, setSelectedDate] = useState(today);
  const [selectedStatus, setSelectedStatus] = useState("");
  const [message, setMessage] = useState({ text: "", type: "" });

  const alreadyMarked = records.find((r) => r.date === selectedDate);

  function handleSubmit() {
    if (!selectedStatus) {
      setMessage({ text: "Please select Present or Absent before submitting.", type: "error" });
      return;
    }

    const result = onMarkAttendance(selectedDate, selectedStatus);

    if (result.success) {
      setMessage({ text: result.message, type: "success" });
      setSelectedStatus("");
    } else {
      setMessage({ text: result.message, type: "error" });
    }
  }

  function formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-IN", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>✅ Mark Attendance</h1>
          <p className="page-subtitle">Record your attendance for a specific date</p>
        </div>
      </div>

      <div className="mark-attendance-layout">
        <div className="mark-form-card">
          <h3>Select Date & Status</h3>

          <div className="input-group">
            <label>📅 Select Date</label>
            <input
              type="date"
              value={selectedDate}
              max={today}
              onChange={(e) => {
                setSelectedDate(e.target.value);
                setMessage({ text: "", type: "" });
                setSelectedStatus("");
              }}
            />
            <small>You can mark attendance for today or any past date.</small>
          </div>

          <div className="selected-date-display">
            <strong>Selected:</strong> {formatDate(selectedDate)}
          </div>

          {alreadyMarked ? (
            <div className="already-marked-box">
              <div className="already-icon">
                {alreadyMarked.status === "Present" ? "✅" : "❌"}
              </div>
              <div>
                <h4>Already Marked!</h4>
                <p>
                  You have already recorded <strong>{alreadyMarked.status}</strong> for this date.
                </p>
                <p>To change, please contact your faculty.</p>
              </div>
            </div>
          ) : (
            <>
              <div className="input-group">
                <label>📌 Select Status</label>
                <div className="status-options">
                  <button
                    className={selectedStatus === "Present" ? "status-btn present-active" : "status-btn present-btn"}
                    onClick={() => setSelectedStatus("Present")}
                  >
                    ✅ Present
                  </button>

                  <button
                    className={selectedStatus === "Absent" ? "status-btn absent-active" : "status-btn absent-btn"}
                    onClick={() => setSelectedStatus("Absent")}
                  >
                    ❌ Absent
                  </button>
                </div>
              </div>

              {selectedStatus && (
                <div className="selection-confirm">
                  You selected: <strong>{selectedStatus}</strong> for {formatDate(selectedDate)}
                </div>
              )}

              {message.text && (
                <div className={message.type === "error" ? "msg-error" : "msg-success"}>
                  {message.text}
                </div>
              )}

              <button className="primary-btn full-width-btn" onClick={handleSubmit}>
                Submit Attendance →
              </button>
            </>
          )}
        </div>

        <div className="mark-side-panel">
          <div className="info-card">
            <h3>📌 Important Rules</h3>
            <ul className="rules-list">
              <li>Minimum <strong>75%</strong> attendance is required</li>
              <li>You cannot mark future dates</li>
              <li>Each date can only be marked once</li>
              <li>Contact faculty to correct mistakes</li>
            </ul>
          </div>

          <div className="info-card">
            <h3>🕐 Recently Marked</h3>
            {records.length === 0 ? (
              <p className="empty-msg">No records yet</p>
            ) : (
              [...records].reverse().slice(0, 5).map((rec, index) => (
                <div key={index} className="recent-mark-item">
                  <span>{new Date(rec.date).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })}</span>
                  <span className={rec.status === "Present" ? "tag-present" : "tag-absent"}>
                    {rec.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MarkAttendance;