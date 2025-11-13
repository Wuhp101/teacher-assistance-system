/*
  Firestore access helper:
  - Non-blocking writes pattern: call write and return promise; UI shows immediate toast and continues.
  - Ensure duplicate prevention via idempotent keys or transaction logic where necessary.
*/

import { db } from './firebase'
import {
  doc,
  getDoc,
  setDoc,
  addDoc,
  collection,
  serverTimestamp
} from 'firebase/firestore'

export async function getStudent(studentId: string) {
  const ref = doc(db, 'students', studentId)
  const snap = await getDoc(ref)
  if (!snap.exists()) {
    // return demo placeholder
    return { id: studentId, name: 'Demo Student', photoUrl: '/placeholder.png', grade: 'K2' }
  }
  return { id: snap.id, ...snap.data() }
}

export async function writeBehaviorLog(studentId: string, payload: any) {
  const logsCol = collection(db, 'students', studentId, 'behaviorLogs')
  // timestamp + teacherId should be set by caller or server
  await addDoc(logsCol, { ...payload, createdAt: serverTimestamp() })
}

export async function markAttendance(studentId: string, payload: any) {
  const ref = doc(db, 'attendance', `${studentId}_${new Date().toISOString().slice(0,10)}`)
  // idempotent: use deterministic doc id per student per day
  await setDoc(ref, { studentId, ...payload, createdAt: serverTimestamp() })
}

export async function setUserTermsAgreed(userId: string, version: string) {
  const ref = doc(db, 'users', userId)
  await setDoc(ref, {
    termsAgreed: true,
    termsAgreedTime: serverTimestamp(),
    termsAgreedVer: version
  }, { merge: true })
}
