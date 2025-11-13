# Firestore Schema (phase 1)

Top-level collections:
- users/{userId}
  - name, email, role (admin|teacher|subject|therapist|parent), termsAgreed*, termsAgreedVer*, termsAgreedTime*
  - profile photo url, classIds[], teacherMeta...
- classes/{classId}
  - name, teacherId, studentIds[]
- students/{studentId}
  - name, dob, photoUrl, nfcId (optional), grade, sensitiveFlags
  - Subcollection: behaviorLogs/{logId}
    - type: 'merit'|'demerit'|'participation'|...
    - code: string (customizable)
    - teacherId, timestamp, note
  - Subcollection: iepNotes/{noteId}
    - objectiveId, note, statusChange, teacherId, timestamp
- attendance/{studentId_YYYY-MM-DD}
  - studentId, classId, status: present|late|sick|leave, teacherId, timestamp
- iepObjectives/{objectiveId}
  - studentId, description, target, status, createdBy
- parentLogs/{logId}
  - studentId, type: phone|meeting|homeVisit, tags[], summary, teacherId, timestamp

Rules and notes:
- Use deterministic doc IDs for attendance (student-date) to avoid duplicates.
- Behavior logs are append-only. Use server-side dedupe checks for identical timestamps.
- Sensitive data fields should only be readable by authorized roles via Firestore rules and Custom Claims.
