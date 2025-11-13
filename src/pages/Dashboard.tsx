import React from 'react'
import NFCScanner from '../components/NFCScanner'
import IEPTracker from '../components/IEPTracker/IEPTracker'
import Attendance from '../components/Attendance'
import ClassToolsHub from '../components/ClassTools/ClassToolsHub'
import ParentLog from '../components/ParentLog'

export default function Dashboard() {
  return (
    <div className="dashboard-grid">
      <section className="module nfc-module">
        <h2>NFC Behavior System</h2>
        <p className="muted">Scan a card to pop up the student profile and log merits in seconds.</p>
        <NFCScanner />
      </section>
      <section className="module iep-module">
        <h2>IEP Progress</h2>
        <p className="muted">Capture daily observations and monitor each objective at a glance.</p>
        <IEPTracker />
      </section>
      <section className="module attendance-module">
        <h2>Attendance</h2>
        <p className="muted">Tap to mark status—no typing, fully optimized for morning rush.</p>
        <Attendance />
      </section>
      <aside className="module tools-module">
        <h2>Class Tools</h2>
        <ClassToolsHub />
        <h2>Parent Communication</h2>
        <p className="muted">Keep every conversation documented with positive, supportive notes.</p>
        <ParentLog />
      </aside>
    </div>
  )
}
