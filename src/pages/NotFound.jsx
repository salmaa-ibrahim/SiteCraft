import Seo from '../components/Seo/Seo.jsx'
import Button from '../components/Button/Button.jsx'
import './Pages.css'

export default function NotFound() {
  return (
    <section className="not-found">
      <Seo title="Page not found" description="This page could not be found." noindex />
      <span className="big">404</span>
      <h1>This page doesn’t exist.</h1>
      <p>The link may be broken or the page may have moved.</p>
      <Button to="/">Back to home</Button>
    </section>
  )
}
