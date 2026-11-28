import { Link } from 'react-router-dom'
import './Logo.css'

export default function Logo({ to = '/' }) {
  return (
    <Link to={to} className="logo" aria-label="SiteCraft home">
      <img src="/sitecraft-logo.png" alt="SiteCraft" className="logo-mark" />
      <span>SiteCraft</span>
    </Link>
  )
}
