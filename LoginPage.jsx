import React, { useState } from "react";

function LoginPage({ onLogin }) {
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [message, setMessage] = useState({ text: "", type: "" });

  function handleLoginSubmit() {
    if (!loginEmail || !loginPassword) {
      setMessage({ text: "Please fill in both email and password.", type: "error" });
      return;
    }

    const result = onLogin(loginEmail, loginPassword);

    if (result.success) {
      setMessage({ text: "Login successful! Redirecting...", type: "success" });
    } else {
      setMessage({ text: result.message, type: "error" });
    }
  }

  return (
    <div className="login-page">
      <div className="login-left-panel">
        <div className="login-brand">
          <div className="brand-icon">📚</div>
          <h1>AttendTrack</h1>
          <p>Your smart student attendance management system</p>
        </div>
        <div className="login-features">
          <div className="feature-item">✅ Mark daily attendance</div>
          <div className="feature-item">📊 View your statistics</div>
          <div className="feature-item">📋 Track your history</div>
          <div className="feature-item">🎯 Monitor your percentage</div>
        </div>
      </div>

      <div className="login-right-panel">
        <div className="login-card">
          <div className="form-body">
            <h2>Welcome Back 👋</h2>
            <p className="form-subtitle">Login to track your attendance</p>

            <div className="input-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="yourname@student.com"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
              />
            </div>

            <div className="input-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
              />
            </div>

            {message.text && (
              <div className={message.type === "error" ? "msg-error" : "msg-success"}>
                {message.text}
              </div>
            )}

            <button className="primary-btn" onClick={handleLoginSubmit}>
              Login →
            </button>

            
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;