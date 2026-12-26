import SectionTitle from '../SectionTitle/SectionTitle.jsx'
import './Tech.css'

const tech = ['React', 'CSS3', 'HTML5',  'JavaScript','Vite', 'GitHub', 'Vercel', 'supabase', 'Neon', 'Domain']

export default function Tech() {
  return (
    <section className="section">
      <div className="container">
        <SectionTitle title="Built with modern technology." align="center" />
        <ul className="tech-list">{tech.map((t) => <li key={t} className="surface">{t}</li>)}</ul>
      </div>
    </section>
  )
}
