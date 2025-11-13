import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import TermsModal from './components/TermsModal'
import Navbar from './components/Navbar'
import { AuthProvider } from './services/authService'
import ToastProvider from './components/ToastProvider'

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <Navbar />
        <TermsModal />
        <main className="app-container">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            {/* Add routes for IEP, Attendance, NFC, Class Tools, Logs */}
          </Routes>
        </main>
      </ToastProvider>
    </AuthProvider>
  )
}
