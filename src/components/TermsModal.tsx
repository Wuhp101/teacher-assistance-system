import React, { useEffect, useState } from 'react'
import { useAuth } from '../services/authService'
import { setUserTermsAgreed } from '../services/firestoreService'
import { useToast } from './ToastProvider'

/*
TermsModal checks `termsAgreedVer` on the user profile (Firebase custom claims or Firestore user doc).
If missing or out of date, it forces a modal with Agree / Disagree (Disagree logs out).
Modal content and versioning are externalized for easy updates.
*/

export default function TermsModal() {
  const { user, signOut, userProfile } = useAuth()
  const toast = useToast()
  const [show, setShow] = useState(false)
  const [saving, setSaving] = useState(false)
  const latestVer = '1.0.0'

  useEffect(() => {
    if (!user) {
      setShow(false)
      return
    }
    const ver = userProfile?.termsAgreedVer || ''
    setShow(ver !== latestVer)
  }, [user, userProfile, latestVer])

  async function agree() {
    if (!user) return
    try {
      setSaving(true)
      await setUserTermsAgreed(user.uid, latestVer)
      toast?.success('Thank you! Terms accepted.')
      setShow(false)
    } catch (err) {
      toast?.error('Unable to save agreement. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  function disagree() {
    signOut()
  }

  if (!show) return null
  return (
    <div className="modal terms-modal">
      <div className="modal-card">
        <h3>Terms update</h3>
        <p>Please agree to the updated terms to continue.</p>
        <div className="modal-actions">
          <button className="btn" onClick={agree} disabled={saving}>
            {saving ? 'Saving…' : 'Agree'}
          </button>
          <button className="btn outline" onClick={disagree} disabled={saving}>
            Disagree & Logout
          </button>
        </div>
      </div>
    </div>
  )
}
