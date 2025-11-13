# Next steps & Implementation notes

- Add real Firebase config to environment and enable Firestore + Auth + Storage.
- Implement Web NFC scanning or native NFC in an iPad wrapper. The NFCScanner component is the UI entry-point.
- Secure firebase-claims-server: only accept requests from trusted admins (IAM / token check). Deploy as Cloud Run / Cloud Function.
- Create Firestore Security Rules based on custom claims (roles).
- Implement server-side deduplication for critical writes (behavior logs if required).
- Build PDF export for IEP (client-side PDF generation using jsPDF or server-side).
- Implement offline-first behavior caches (localStorage or indexedDB) for poor WiFi.
- Add tests and CI (GitHub Actions) and pre-deploy steps.
