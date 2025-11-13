import React from 'react'

export default function IEPObjectiveCard({ objective }: { objective: any }) {
  return (
    <li className="iep-card">
      <div className="iep-card-main">
        <h4>{objective.title}</h4>
        <div className={`status-pill status-${objective.status.replace(/\s+/g, '-').toLowerCase()}`}>
          {objective.status}
        </div>
      </div>
      <div className="iep-card-actions">
        <button className="btn">Quick Note</button>
      </div>
    </li>
  )
}
