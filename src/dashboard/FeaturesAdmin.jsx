import CrudPage from './CrudPage.jsx'
import { useDashboard } from './DashboardContext.jsx'
export default function FeaturesAdmin() {
  const { features } = useDashboard()
  return <CrudPage title="Why SiteCraft" singular="Feature" collection={features}
    defaults={{ number: String(features.items.length + 1).padStart(2, '0'), published: true, order: features.items.length + 1 }}
    columns={[{key:'number',label:'#'},{key:'title',label:'Feature'},{key:'published',label:'Published',render:x=>x.published?'Yes':'No'}]}
    fields={[
      {name:'number',label:'Number'},{name:'eyebrow',label:'Eyebrow'},
      {name:'title',label:'Title',required:true},{name:'description',label:'Description',type:'textarea'},
      {name:'image',label:'Image',type:'image'},{name:'imageAlt',label:'Image alt text'},
      {name:'icon',label:'Icon'},{name:'order',label:'Order',type:'number'},
      {name:'published',label:'Published',type:'checkbox'}
    ]}
  />
}
