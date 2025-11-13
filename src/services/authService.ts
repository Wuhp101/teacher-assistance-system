/*
  AuthProvider with simple hooks. Expand with token refresh and claims reload.
  Custom claims flow:
  - Claims set via firebase-claims-server (Admin SDK).
  - Client can force token refresh to pick up claims.
*/

import React, { createContext, useContext, useEffect, useState } from 'react'
import { auth } from './firebase'
import { onAuthStateChanged, signOut as firebaseSignOut } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'
import { db } from './firebase'

const AuthContext = createContext<any>(null)

export function AuthProvider({ children }: any) {
  const [user, setUser] = useState<any>(null)
  const [userProfile, setUserProfile] = useState<any>(null)

  useEffect(() => {
    return onAuthStateChanged(auth, async (u) => {
      setUser(u)
      if (u) {
        const ref = doc(db, 'users', u.uid)
        const snap = await getDoc(ref)
        setUserProfile(snap.exists() ? snap.data() : null)
      } else {
        setUserProfile(null)
      }
    })
  }, [])

  async function signOut() {
    await firebaseSignOut(auth)
    setUser(null)
    setUserProfile(null)
  }

  return <AuthContext.Provider value={{ user, userProfile, signOut }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}
