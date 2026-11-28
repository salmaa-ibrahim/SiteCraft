import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Logo from '../components/Logo/Logo.jsx'
import Button from '../components/Button/Button.jsx'
import { login } from '../services/auth.js'
import './Login.css'

export default function Login({ onLogin }) {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setBusy(true)
    setError('')

    try {
      const session = await login(form.email, form.password)
      if (session.role !== 'admin') {
        throw new Error('This area is for SiteCraft admin access. Use the customer account page instead.')
      }
      onLogin(session)
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }

  return (
    <div className="login">
      <form className="surface login-card" onSubmit={submit}>
        <Logo />
        <span className="login-eyebrow">SiteCraft Admin</span>
        <h1>Admin login</h1>
        <p>Sign in to manage projects, leads, clients and website content.</p>

        <label>
          Email
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            autoComplete="username"
            placeholder="Admin email"
          />
        </label>

        <label>
          Password
          <input
            type="password"
            required
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            autoComplete="current-password"
            placeholder="Admin password"
          />
        </label>

        {error && <p className="login-error" role="alert">{error}</p>}

        <Button type="submit" disabled={busy}>
          {busy ? 'Signing in…' : 'Sign in to Dashboard'}
        </Button>

        <button type="button" className="login-secondary" onClick={() => navigate('/account')}>
          Customer account / Sign in
        </button>
      </form>
    </div>
  )
}
