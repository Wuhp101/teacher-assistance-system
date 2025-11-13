import React from 'react'

export default function Navbar() {
  return (
    <nav className="top-navbar glass">
      <div className="brand">
        <span className="logo">TAS</span>
        <span className="title">Teacher Assistance System</span>
      </div>
      <div className="nav-actions">
        <button type="button" className="btn icon-btn" aria-label="Notifications">🔔</button>
        <button type="button" className="btn icon-btn" aria-label="Profile">👤</button>
      </div>
    </nav>
  )
}
