import React, { useState } from 'react'
import { writeBehaviorLog, getStudent } from '../services/firestoreService'
import { useToast } from './ToastProvider'

/*
  NFCScanner is intentionally a UI-first skeleton:
  - On supported devices, you will wire Web NFC APIs here.
  - For iPad native deployment, replace with native bridge.
  - The component expects a `studentId` read from NFC; it then fetches student and shows a popup.
*/

export default function NFCScanner() {
  const [scanning, setScanning] = useState(false)
  const [student, setStudent] = useState<any | null>(null)
  const toast = useToast()

  async function onSimulateScan(studentId: string) {
    setScanning(true)
    try {
      const s = await getStudent(studentId)
      setStudent(s)
      toast.success('Scan successful — student loaded')
      // Example quick-write: merit event
      await writeBehaviorLog(studentId, {
        type: 'merit',
        code: 'participation',
        teacherId: 'demo-teacher',
        timestamp: Date.now()
      })
      toast.success('Behavior logged')
    } catch (err) {
      toast.error('Scan error')
    } finally {
      setScanning(false)
    }
  }

  return (
    <div className="nfc-scanner">
      <div className="nfc-actions">
        <button className="btn large" onClick={() => onSimulateScan('student_demo')} disabled={scanning}>
          {scanning ? 'Scanning…' : 'Simulate Scan (demo)'}
        </button>
      </div>
      <div className="status-message" aria-live="polite">
        {scanning ? 'Looking for NFC tag…' : 'Tap a student card to record behavior'}
      </div>
      {student && (
        <div className="student-card">
          <img src={student.photoUrl} alt={`${student.name} photo`} className="student-photo" />
          <div className="student-info">
            <h3>{student.name}</h3>
            <p>{student.grade}</p>
            {/* Quick-select buttons for behavior events (tap-based) */}
            <div className="behavior-buttons">
              <button className="btn" onClick={() => {/* open behavior modal */}}>Merit</button>
              <button className="btn outline" onClick={() => {/* open behavior modal */}}>Demerit</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
