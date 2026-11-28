import { useDashboard } from './DashboardContext.jsx'
import './Dashboard.css'

function greeting() {
  const h = new Date().getHours()
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'
}

function RecentList({ title, items, render }) {
  return (
    <section className="panel surface">
      <h2>{title}</h2>
      {items.length === 0 ? <p className="empty">Nothing here yet.</p> : <ul>{items.slice(-4).reverse().map((i) => <li key={i.id}>{render(i)}</li>)}</ul>}
    </section>
  )
}

export default function Overview({ session }) {
  const { projects, clients, leads } = useDashboard()
  const newLeads = leads.items.filter((l) => l.status === 'New').length
  const stats = [['Total Projects', projects.items.length], ['Total Clients', clients.items.length], ['New Leads', newLeads], ['Messages', leads.items.length]]

  return (
    <>
      <div className="dash-head"><div><h1>{greeting()}, {session.name} 👋</h1><p>Here’s what’s happening with SiteCraft.</p></div></div>
      <div className="stat-grid">{stats.map(([label, n]) => <div className="stat surface" key={label}><strong>{n}</strong><span>{label}</span></div>)}</div>
      <div className="panel-grid">
        <RecentList title="Recent Projects" items={projects.items} render={(p) => <>{p.title}<small>{p.category} · {p.status}</small></>} />
        <RecentList title="Recent Leads" items={leads.items} render={(l) => <>{l.name}<small>{l.business} · {l.status}</small></>} />
        <RecentList title="Recent Messages" items={leads.items.filter((l) => l.message)} render={(l) => <>{l.name}<small>{l.message}</small></>} />
      </div>
    </>
  )
}
