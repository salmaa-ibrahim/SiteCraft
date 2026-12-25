import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Logo from '../components/Logo/Logo.jsx'
import Button from '../components/Button/Button.jsx'
import Icon from '../components/Icon/Icon.jsx'
import { getSession, login, logout } from '../services/auth.js'
import './Account.css'

export default function Account() {
  const navigate = useNavigate()
  const [session, setSession] = useState(getSession)
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      const nextSession = await login(form.email, form.password)
      setSession(nextSession)
      if (nextSession.role === 'admin') navigate('/dashboard')
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }

  function handleLogout() {
    logout()
    setSession(null)
    setForm({ email: '', password: '' })
  }

  if (session) {
    return (
      <div className="account-page">
        <div className="container account-shell">
          <div className="account-card surface">
            <Logo />
            <div className="account-icon"><Icon name="user" size={28} /></div>
            <span className="account-eyebrow">{session.role === 'admin' ? 'Admin account' : 'Customer account'}</span>
            <h1>Welcome back.</h1>
            <p>You are signed in as <strong>{session.email}</strong>.</p>
            {session.role === 'admin' ? (
              <Button to="/dashboard">Open Admin Dashboard</Button>
            ) : (
              <div className="customer-note">
                <h2>Your SiteCraft account</h2>
                <p>Customer accounts will be available in a future update.</p>
              </div>
            )}
            <button className="account-logout" onClick={handleLogout}>Sign out</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="account-page">
      <div className="container account-shell">
        <div className="account-card surface">
          <Logo />
          <div className="account-icon"><Icon name="user" size={28} /></div>
          <span className="account-eyebrow">SiteCraft Account</span>
          <h1>Sign in to SiteCraft.</h1>
          <p>The customer portal is not enabled yet. SiteCraft administrators can sign in here to access the dashboard.</p>

          <form className="account-form" onSubmit={submit}>
            <label>
              Email
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                autoComplete="email"
                placeholder="you@example.com"
              />
            </label>
            <label>
              Password
              <input
                type="password"
                required
                minLength={6}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                autoComplete="current-password"
                placeholder="At least 6 characters"
              />
            </label>
            {error && <p className="login-error" role="alert">{error}</p>}
            <Button type="submit" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</Button>
          </form>

          <div className="account-admin-hint">
            <span>Admin?</span>
            <button type="button" onClick={() => navigate('/dashboard')}>Go to admin login</button>
          </div>
        </div>
      </div>
    </div>
  )
}
