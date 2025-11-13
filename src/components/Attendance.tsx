import React from 'react'
import { useToast } from './ToastProvider'
import { markAttendance } from '../services/firestoreService'

export default function Attendance() {
  const toast = useToast()
  const demoStudents = [{ id: 's1', name: 'Aiden' }, { id: 's2', name: 'Bella' }]
  const statusOptions = [
    { key: 'present', label: 'Present' },
    { key: 'late', label: 'Late' },
    { key: 'sick-leave', label: 'Sick Leave' },
    { key: 'personal-leave', label: 'Personal Leave' }
  ]

  async function onTapMark(studentId: string, status: string) {
    try {
      await markAttendance(studentId, { status, teacherId: 'demo-teacher', timestamp: Date.now() })
      toast.success(`${status} recorded`)
    } catch (err) {
      toast.error('Attendance error')
    }
  }

  return (
    <div className="attendance-grid">
      {demoStudents.map(s => (
        <div key={s.id} className="attendance-card">
          <div className="attendance-name">{s.name}</div>
          <div className="attendance-actions">
            {statusOptions.map(option => (
              <button
                key={option.key}
                className={`btn attendance-${option.key}`}
                onClick={() => onTapMark(s.id, option.key)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
