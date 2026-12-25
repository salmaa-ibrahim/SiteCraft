import CrudPage from './CrudPage.jsx'
import { useDashboard } from './DashboardContext.jsx'
export default function ServicesAdmin() {
  const { services } = useDashboard()
  return <CrudPage title="Services" singular="Service" collection={services} sortBy="order"
    defaults={{number:String(services.items.length+1).padStart(2,'0'),published:true,order:services.items.length+1,benefits:[],features:[]}}
    columns={[{key:'number',label:'#'},{key:'title',label:'Service'},{key:'published',label:'Published',render:s=>s.published?'Yes':'No'}]}
    fields={[
      {name:'number',label:'Number'},{name:'slug',label:'URL slug'},
      {name:'title',label:'Title',required:true},{name:'icon',label:'Icon'},
      {name:'description',label:'Description',type:'textarea'},
      {name:'backgroundImage',label:'Background image',type:'image'},{name:'cardImage',label:'Card image',type:'image'},
      {name:'cardFocus',label:'Card image focus'},{name:'ctaLabel',label:'Button label'},
      {name:'ctaTo',label:'Button destination'},{name:'benefits',label:'Benefits',type:'list'},
      {name:'features',label:'Features',type:'list'},{name:'order',label:'Display order',type:'number'},
      {name:'published',label:'Published',type:'checkbox'}
    ]}
  />
}
