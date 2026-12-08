import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import './index.css'

function AuthPages() {
  const { state: { user }, dispatch } = useAuth()

  if (user) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4">
        <p>You are signed in.</p>
        <button className="underline" onClick={() => dispatch({ type: 'LOGOUT' })}>
          Sign out
        </button>
      </main>
    )
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <AuthPages />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
