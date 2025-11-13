# Teacher Assistance System

Goal: Provide teachers with a unified platform to manage students, behaviors, IEP progress, attendance, class tools, NFC scanning, and communication.

This repository is a UI-first skeleton built with React + Vite, designed for iPad and desktop use. It integrates with Firebase (Auth, Firestore, Storage, Hosting) and is compatible with Appwrite for future expansion.

Quick start
1. Install
   npm install

2. Environment
   Create a .env.local with your Firebase / Appwrite config variables (see src/services/firebase.ts.example).

3. Run (dev)
   npm run dev

4. Build
   npm run build
   firebase deploy --only hosting

Project structure (high-level)
- src/: React app (pages, components, services)
- assets/css/: All CSS files (no inline styles)
- firebase-claims-server/: small express server to set Firebase Custom Claims
- design/: DB schema and UI decisions

Notes / Constraints followed
- All CSS externalized in assets/css/*.css
- Naming conventions preserved (firebase-claims-server)
- Non-blocking Firestore writes (service helpers)
- Accessibility and large touch targets in components

Next steps
- Add real Firebase config to .env.local and enable Admin SDK on claims server
- Implement NFC hardware integration (Web NFC or native bridge)
- Expand components into full-featured modules (forms, exports, PDFs)
