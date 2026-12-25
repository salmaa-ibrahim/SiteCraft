import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import Logo from '../components/Logo/Logo.jsx'
import Icon from '../components/Icon/Icon.jsx'
import useTheme from '../hooks/useTheme.js'
import './DashboardLayout.css'

const nav = [
  ['', 'Overview'], ['projects', 'Projects'], ['services', 'Services'], ['leads', 'Leads'], ['clients', 'Clients'],
  ['testimonials', 'Testimonials'], ['features', 'Why SiteCraft'], ['content', 'Content'], ['media', 'Media'], ['settings', 'Settings'],
]

export default function DashboardLayout({ session, onLogout }) {
  const [theme, toggleTheme] = useTheme()
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const base = pathname.startsWith('/admin') ? '/admin' : '/dashboard'

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <div className="dash">
      <header className="dash-top">
        <Logo to={base} />
        <button className="icon-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle dashboard menu"><Icon name={open ? 'close' : 'menu'} /></button>
      </header>
      <aside className={`dash-side ${open ? 'open' : ''}`}>
        <div className="dash-brand"><Logo to={base} /></div>
        <nav aria-label="Dashboard">
          {nav.map(([path, label]) => (
            <NavLink key={label} to={path ? `${base}/${path}` : base} end={!path}>{label}</NavLink>
          ))}
        </nav>
        <div className="dash-side-foot">
          <button className="dash-link" onClick={toggleTheme}>{theme === 'dark' ? 'Light mode' : 'Dark mode'}</button>
          <a className="dash-link" href="/">View website</a>
          <button className="dash-link" onClick={onLogout}>Sign out ({session.email})</button>
        </div>
      </aside>
      <main className="dash-main"><Outlet /></main>
    </div>
  )
}
