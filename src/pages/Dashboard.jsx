import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Seo from '../components/Seo/Seo.jsx'
import Login from '../dashboard/Login.jsx'
import DashboardLayout from '../dashboard/DashboardLayout.jsx'
import { DashboardProvider } from '../dashboard/DashboardContext.jsx'
import Overview from '../dashboard/Overview.jsx'
import ProjectsAdmin from '../dashboard/ProjectsAdmin.jsx'
import LeadsAdmin from '../dashboard/LeadsAdmin.jsx'
import ClientsAdmin from '../dashboard/ClientsAdmin.jsx'
import TestimonialsAdmin from '../dashboard/TestimonialsAdmin.jsx'
import ContentAdmin from '../dashboard/ContentAdmin.jsx'
import SettingsAdmin from '../dashboard/SettingsAdmin.jsx'
import MediaLibrary from '../dashboard/MediaLibrary.jsx'
import { getSession, logout, isAdminSession } from '../services/auth.js'

export default function Dashboard() {
  const [session, setSession] = useState(() => isAdminSession() ? getSession() : null)

  if (!session || session.role !== 'admin') {
    return <><Seo title="Admin login" description="SiteCraft admin" noindex /><Login onLogin={setSession} /></>
  }

  return (
    <DashboardProvider>
      <Seo title="Dashboard" description="SiteCraft admin dashboard" noindex />
      <Routes>
        <Route element={<DashboardLayout session={session} onLogout={() => { logout(); setSession(null) }} />}>
          <Route index element={<Overview session={session} />} />
          <Route path="projects" element={<ProjectsAdmin />} />
          <Route path="leads" element={<LeadsAdmin />} />
          <Route path="clients" element={<ClientsAdmin />} />
          <Route path="testimonials" element={<TestimonialsAdmin />} />
          <Route path="content" element={<ContentAdmin />} />
          <Route path="media" element={<MediaLibrary />} />
          <Route path="settings" element={<SettingsAdmin />} />
          <Route path="*" element={<p>Page not found in the dashboard.</p>} />
        </Route>
      </Routes>
    </DashboardProvider>
  )
}
