import CrudPage from './CrudPage.jsx'
import { useDashboard } from './DashboardContext.jsx'
export default function ClientsAdmin() {
  const { clients } = useDashboard()
  return <CrudPage title="Clients" singular="Client" collection={clients}
    columns={[{key:'name',label:'Client'},{key:'business',label:'Business'},{key:'email',label:'Email'},{key:'phone',label:'Phone / WhatsApp'}]}
    fields={[
      {name:'name',label:'Client name',type:'text',required:true},{name:'business',label:'Business'},
      {name:'email',label:'Email'},{name:'phone',label:'Phone / WhatsApp'},
      {name:'notes',label:'Notes',type:'textarea'}
    ]}
  />
}
