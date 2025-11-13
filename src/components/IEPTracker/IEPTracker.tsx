import React from 'react'
import IEPObjectiveCard from './IEPObjectiveCard'

export default function IEPTracker() {
  const exampleObjectives = [
    { id: 'o1', title: 'Follow 2-step instructions', status: 'In progress' },
    { id: 'o2', title: 'Request help independently', status: 'Not started' }
  ]

  return (
    <div className="iep-tracker">
      <div className="iep-actions">
        <button className="btn large">Quick Observation</button>
        <button className="btn">Export PDF</button>
      </div>
      <ul className="iep-list">
        {exampleObjectives.map(o => (
          <IEPObjectiveCard key={o.id} objective={o} />
        ))}
      </ul>
    </div>
  )
}
