import CrudPage from './CrudPage.jsx'
import { useDashboard } from './DashboardContext.jsx'

export default function TestimonialsAdmin() {
  const { testimonials } = useDashboard()
  return (
    <CrudPage
      title="Testimonials" singular="Testimonial" collection={testimonials} defaults={{ published: false }}
      columns={[
        { key: 'name', label: 'Client' }, { key: 'company', label: 'Company' },
        { key: 'published', label: 'Status', render: (t) => <span className="badge">{t.published ? 'Published' : 'Unpublished'}</span> },
      ]}
      fields={[
        { name: 'name', label: 'Client name', type: 'text', required: true }, { name: 'company', label: 'Company', type: 'text' },
        { name: 'review', label: 'Review', type: 'textarea' }, { name: 'image', label: 'Image URL', type: 'text' },
        { name: 'published', label: 'Published', type: 'checkbox' },
      ]}
    />
  )
}
