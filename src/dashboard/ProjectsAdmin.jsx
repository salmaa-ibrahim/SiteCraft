import CrudPage from './CrudPage.jsx'
import { useDashboard } from './DashboardContext.jsx'
const yes = (v) => (v ? 'Yes' : 'No')
export default function ProjectsAdmin() {
  const { projects } = useDashboard()
  return <CrudPage title="Projects" singular="Project" collection={projects} sortBy="order"
    defaults={{category:'Business Website',order:projects.items.length+1,technologies:[],tags:[],features:[],published:true}}
    columns={[
      {key:'order',label:'#'},{key:'title',label:'Name'},{key:'client',label:'Client'},
      {key:'status',label:'Status',render:p=><span className="badge">{p.status}</span>},
      {key:'featured',label:'Featured',render:p=>yes(p.featured)},
      {key:'showOnHomepage',label:'On homepage',render:p=>yes(p.showOnHomepage)}
    ]}
    fields={[
      {name:'title',label:'Project name',type:'text',required:true},{name:'slug',label:'URL slug (leave blank to generate)'},
      {name:'client',label:'Client'},{name:'category',label:'Category',type:'select',options:['Business Website','E-commerce','Landing Page','Portfolio']},
      {name:'description',label:'Description',type:'textarea'},{name:'challenge',label:'The challenge',type:'textarea'},
      {name:'approach',label:'Our approach',type:'textarea'},{name:'features',label:'Features',type:'list'},
      {name:'technologies',label:'Technologies',type:'list'},{name:'tags',label:'Tags',type:'list'},
      {name:'liveUrl',label:'Project URL'},{name:'githubUrl',label:'GitHub URL'},{name:'image',label:'Thumbnail',type:'image'},
      {name:'screenshotDesktop',label:'Desktop screenshot',type:'image'},{name:'screenshotMobile',label:'Mobile screenshot',type:'image'},
      {name:'seoTitle',label:'SEO title'},{name:'seoDescription',label:'SEO description',type:'textarea'},
      {name:'order',label:'Order (lower shows first)',type:'number'},
      {name:'featured',label:'Featured project',type:'checkbox'},{name:'showOnHomepage',label:'Show on homepage',type:'checkbox'},
      {name:'showCaseStudy',label:'Show case study',type:'checkbox'}
    ]}
  />
}
