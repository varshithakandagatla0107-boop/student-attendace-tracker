import React from "react";

function AttendanceStats({ student, records }) {

  const totalDays    = records.length;
  const presentDays  = records.filter((r) => r.status === "Present").length;
  const absentDays   = records.filter((r) => r.status === "Absent").length;
  const percentage   = totalDays === 0 ? 0 : Math.round((presentDays / totalDays) * 100);

  function calculateDaysNeeded() {
    if (percentage >= 75) return 0;
    let daysNeeded = 0;
    let tempPresent = presentDays;
    let tempTotal = totalDays;
    while ((tempPresent / tempTotal) * 100 < 75) {
      tempPresent++;
      tempTotal++;
      daysNeeded++;
    }
    return daysNeeded;
  }

  function calculateDaysCanSkip() {
    if (percentage < 75) return 0;
    let canSkip = 0;
    let tempPresent = presentDays;
    let tempTotal = totalDays;
    while (true) {
      tempTotal++;
      const newPct = (tempPresent / tempTotal) * 100;
      if (newPct < 75) break;
      canSkip++;
    }
    return canSkip;
  }

  const daysNeeded  = calculateDaysNeeded();
  const daysCanSkip = calculateDaysCanSkip();

  function getMonthlyData() {
    const monthMap = {};
    records.forEach((record) => {
      const month = record.date.substring(0, 7);
      if (!monthMap[month]) {
        monthMap[month] = { present: 0, absent: 0 };
      }
      if (record.status === "Present") {
        monthMap[month].present++;
      } else {
        monthMap[month].absent++;
      }
    });

    return Object.keys(monthMap)
      .sort()
      .reverse()
      .map((month) => {
        const total = monthMap[month].present + monthMap[month].absent;
        const pct = Math.round((monthMap[month].present / total) * 100);
        return { month, ...monthMap[month], total, pct };
      });
  }

  const monthlyData = getMonthlyData();

  function formatMonth(monthStr) {
    const [year, month] = monthStr.split("-");
    const date = new Date(year, month - 1);
    return date.toLocaleDateString("en-IN", { month: "long", year: "numeric" });
  }

  function getPercentageColor(pct) {
    if (pct >= 75) return "#22c55e";
    if (pct >= 60) return "#f59e0b";
    return "#ef4444";
  }

  function getAnalysisMessage() {
    if (totalDays === 0) {
      return "No attendance data yet. Start marking your attendance daily!";
    }
    if (percentage >= 85) {
      return "Excellent! Your attendance is outstanding. Keep it up! 🎉";
    }
    if (percentage >= 75) {
      return `Great! You're above the required 75%. You can miss ${daysCanSkip} more class(es) and still stay safe.`;
    }
    if (percentage >= 60) {
      return `Warning! You're below 75%. You need to attend ${daysNeeded} more consecutive classes to become eligible.`;
    }
    return `Critical! Your attendance is very low. Attend the next ${daysNeeded} classes without fail to recover.`;
  }

  return (
    <div className="page-container">

      <div className="page-header">
        <div>
          <h1>📊 My Statistics</h1>
          <p className="page-subtitle">Detailed attendance analysis for {student.name}</p>
        </div>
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
          <div className="stat-label">Present</div>
        </div>
        <div className="stat-card card-red">
          <div className="stat-icon">❌</div>
          <div className="stat-number">{absentDays}</div>
          <div className="stat-label">Absent</div>
        </div>
        <div className="stat-card card-purple">
          <div className="stat-icon">🎯</div>
          <div className="stat-number">{percentage}%</div>
          <div className="stat-label">Percentage</div>
        </div>
      </div>

      <div className="stats-bottom-row">

        <div className="stats-left">

          <div className="percentage-card">
            <h3>Overall Attendance Percentage</h3>

            <div className="big-percentage" style={{ color: getPercentageColor(percentage) }}>
              {percentage}%
            </div>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: `${percentage}%`,
                  backgroundColor: getPercentageColor(percentage),
                }}
              ></div>
              <div className="marker-line" title="75% required"></div>
            </div>
            <div className="progress-labels">
              <span>0%</span>
              <span className="marker-label">75% (Required)</span>
              <span>100%</span>
            </div>

            <div
              className="analysis-box"
              style={{ borderLeftColor: getPercentageColor(percentage) }}
            >
              {getAnalysisMessage()}
            </div>
          </div>

          {totalDays > 0 && (
            <div className="insights-card">
              <h3>🔍 Quick Insights</h3>
              <div className="insight-row">
                <span>Required Percentage:</span>
                <strong>75%</strong>
              </div>
              <div className="insight-row">
                <span>Your Percentage:</span>
                <strong style={{ color: getPercentageColor(percentage) }}>{percentage}%</strong>
              </div>
              <div className="insight-row">
                <span>Status:</span>
                <strong>{percentage >= 75 ? "✅ Eligible" : "❌ Not Eligible"}</strong>
              </div>
              {percentage >= 75 ? (
                <div className="insight-row">
                  <span>Can miss:</span>
                  <strong className="text-green">{daysCanSkip} more class(es)</strong>
                </div>
              ) : (
                <div className="insight-row">
                  <span>Must attend:</span>
                  <strong className="text-red">{daysNeeded} more class(es)</strong>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="stats-right">
          <div className="monthly-card">
            <h3>📆 Monthly Breakdown</h3>

            {monthlyData.length === 0 ? (
              <p className="empty-msg">No monthly data available yet.</p>
            ) : (
              <table className="history-table">
                <thead>
                  <tr>
                    <th>Month</th>
                    <th>Present</th>
                    <th>Absent</th>
                    <th>Total</th>
                    <th>%</th>
                  </tr>
                </thead>
                <tbody>
                  {monthlyData.map((row, index) => (
                    <tr key={index}>
                      <td><strong>{formatMonth(row.month)}</strong></td>
                      <td className="text-green">{row.present}</td>
                      <td className="text-red">{row.absent}</td>
                      <td>{row.total}</td>
                      <td>
                        <span style={{ color: getPercentageColor(row.pct), fontWeight: "bold" }}>
                          {row.pct}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

export default AttendanceStats;