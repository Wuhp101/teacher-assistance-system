/**
 * Minimal express server to set Firebase Custom Claims.
 * Name: firebase-claims-server (followed your constraint)
 * This file is a sketch. For production:
 * - Deploy with Cloud Functions or Cloud Run with service account.
 * - Secure endpoints (only admins allowed).
 */
import express from 'express'
import admin from 'firebase-admin'

const app = express()
app.use(express.json())

// Initialize admin SDK with a service account
// Set GOOGLE_APPLICATION_CREDENTIALS env or load key manually
admin.initializeApp()

app.post('/set-claims', async (req, res) => {
  const { uid, claims } = req.body
  if (!uid || !claims) return res.status(400).send('Missing uid or claims')
  try {
    await admin.auth().setCustomUserClaims(uid, claims)
    return res.status(200).send({ ok: true })
  } catch (err) {
    return res.status(500).send({ error: err })
  }
})

app.listen(8080, () => console.log('firebase-claims-server running on :8080'))
