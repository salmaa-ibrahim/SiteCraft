import CrudPage from './CrudPage.jsx'
import { useDashboard } from './DashboardContext.jsx'
export default function TestimonialsAdmin() {
  const { testimonials } = useDashboard()
  return <CrudPage title="Testimonials" singular="Testimonial" collection={testimonials}
    defaults={{published:false,order:testimonials.items.length+1}}
    columns={[{key:'name',label:'Client'},{key:'company',label:'Company'},{key:'published',label:'Status',render:t=><span className="badge">{t.published?'Published':'Unpublished'}</span>}]}
    fields={[
      {name:'name',label:'Client name',type:'text',required:true},{name:'company',label:'Company'},
      {name:'review',label:'Review',type:'textarea'},{name:'image',label:'Client image',type:'image'},
      {name:'order',label:'Display order',type:'number'},{name:'published',label:'Published',type:'checkbox'}
    ]}
  />
}
