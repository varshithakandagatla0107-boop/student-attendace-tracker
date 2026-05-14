

import React, { useState } from "react";

function AttendanceHistory({ student, records }) {

  // ----------------------------------------------------------
  // filterStatus: filter the table by Present / Absent / All
  // ----------------------------------------------------------
  const [filterStatus, setFilterStatus] = useState("All");

  // ----------------------------------------------------------
  // filterMonth: filter by a specific month (e.g., "2025-03")
  // Empty string means no month filter
  // ----------------------------------------------------------
  const [filterMonth, setFilterMonth] = useState("");

  // ----------------------------------------------------------
  // STEP 1: Sort records by date - newest first
  // ----------------------------------------------------------
  const sortedRecords = [...records].sort((a, b) => {
    return new Date(b.date) - new Date(a.date);
  });

  // ----------------------------------------------------------
  // STEP 2: Apply filters on sorted records
  // ----------------------------------------------------------
  const filteredRecords = sortedRecords.filter((record) => {

    // Status filter
    const statusMatch = filterStatus === "All" || record.status === filterStatus;

    // Month filter (record date starts with "2025-03" format)
    const monthMatch = filterMonth === "" || record.date.startsWith(filterMonth);

    return statusMatch && monthMatch;
  });

  // ----------------------------------------------------------
  // Format date nicely: "2025-03-15" → "15 Mar 2025, Saturday"
  // ----------------------------------------------------------
  function formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  // ----------------------------------------------------------
  // Get unique months from all records for the month dropdown
  // ----------------------------------------------------------
  function getUniqueMonths() {
    const months = records.map((r) => r.date.substring(0, 7)); // "YYYY-MM"
    const unique = [...new Set(months)]; // Remove duplicates
    return unique.sort().reverse(); // Latest first
  }

  // Format "2025-03" to "March 2025" for display
  function formatMonth(monthStr) {
    const [year, month] = monthStr.split("-");
    const date = new Date(year, month - 1);
    return date.toLocaleDateString("en-IN", { month: "long", year: "numeric" });
  }

  // ----------------------------------------------------------
  // Count present and absent in filtered results
  // ----------------------------------------------------------
  const filteredPresent = filteredRecords.filter((r) => r.status === "Present").length;
  const filteredAbsent = filteredRecords.filter((r) => r.status === "Absent").length;

  // ----------------------------------------------------------
  // RENDER
  // ----------------------------------------------------------
  return (
    <div className="page-container">

      <div className="page-header">
        <div>
          <h1>📋 Attendance History</h1>
          <p className="page-subtitle">
            Complete attendance log for {student.name}
          </p>
        </div>
      </div>

      {/* Filter row */}
      <div className="filter-row">

        {/* Status filter buttons */}
        <div className="filter-group">
          <span className="filter-label">Filter by Status:</span>
          <button
            className={filterStatus === "All" ? "filter-btn filter-active" : "filter-btn"}
            onClick={() => setFilterStatus("All")}
          >
            All ({records.length})
          </button>
          <button
            className={filterStatus === "Present" ? "filter-btn present-filter-active" : "filter-btn"}
            onClick={() => setFilterStatus("Present")}
          >
            ✅ Present ({records.filter((r) => r.status === "Present").length})
          </button>
          <button
            className={filterStatus === "Absent" ? "filter-btn absent-filter-active" : "filter-btn"}
            onClick={() => setFilterStatus("Absent")}
          >
            ❌ Absent ({records.filter((r) => r.status === "Absent").length})
          </button>
        </div>

        {/* Month filter dropdown */}
        <div className="filter-group">
          <span className="filter-label">Filter by Month:</span>
          <select
            value={filterMonth}
            onChange={(e) => setFilterMonth(e.target.value)}
            className="month-select"
          >
            <option value="">All Months</option>
            {getUniqueMonths().map((month) => (
              <option key={month} value={month}>
                {formatMonth(month)}
              </option>
            ))}
          </select>
        </div>

        {/* Clear all filters */}
        {(filterStatus !== "All" || filterMonth !== "") && (
          <button
            className="clear-filter-btn"
            onClick={() => { setFilterStatus("All"); setFilterMonth(""); }}
          >
            ✕ Clear Filters
          </button>
        )}

      </div>

      {/* Result count */}
      <div className="result-summary">
        Showing <strong>{filteredRecords.length}</strong> records —
        Present: <strong className="text-green">{filteredPresent}</strong>,
        Absent: <strong className="text-red">{filteredAbsent}</strong>
      </div>

      {/* History table */}
      {filteredRecords.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📭</div>
          <h3>No Records Found</h3>
          <p>No attendance data matches your selected filters.</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="history-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Date</th>
                <th>Day</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.map((record, index) => (
                <tr key={index} className={record.status === "Present" ? "row-present" : "row-absent"}>
                  <td>{index + 1}</td>
                  <td>{new Date(record.date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</td>
                  <td>{new Date(record.date).toLocaleDateString("en-IN", { weekday: "long" })}</td>
                  <td>
                    <span className={record.status === "Present" ? "tag-present" : "tag-absent"}>
                      {record.status === "Present" ? "✅ Present" : "❌ Absent"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
}

export default AttendanceHistory;