import React from 'react'

export default function ParentLog() {
  const demoLogs = [
    {
      id: 'log1',
      student: 'Aiden',
      type: 'Phone Call',
      tags: ['behavior'],
      summary: 'Celebrated progress in staying on task for 20 minutes.',
      timestamp: 'Today 8:40 AM'
    }
  ]

  return (
    <div className="parent-log">
      <div className="log-actions">
        <button className="btn large">Record Call / Meeting</button>
      </div>
      <div className="log-sample" aria-live="polite">
        {demoLogs.length === 0 ? (
          <p className="muted">No recent entries</p>
        ) : (
          <ul className="log-list">
            {demoLogs.map((log) => (
              <li key={log.id} className="log-item">
                <div className="log-header">
                  <span className="log-student">{log.student}</span>
                  <span className="log-type">{log.type}</span>
                  <span className="log-time">{log.timestamp}</span>
                </div>
                <div className="log-tags">
                  {log.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="log-summary">{log.summary}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
