import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/AppLayout'
import { Dashboard } from './pages/Dashboard'
import { Inventory } from './pages/Inventory'
import { MachineProfile } from './pages/MachineProfile'
import { Machines } from './pages/Machines'
import { Reports } from './pages/Reports'
import { TechnicianField } from './pages/TechnicianField'
import { CreateWorkOrder } from './pages/CreateWorkOrder'
import { WorkOrderDetail } from './pages/WorkOrderDetail'
import { WorkOrders } from './pages/WorkOrders'

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="work-orders/new" element={<CreateWorkOrder />} />
        <Route path="work-orders" element={<WorkOrders />} />
        <Route path="work-orders/:id" element={<WorkOrderDetail />} />
        <Route path="machines/:id" element={<MachineProfile />} />
        <Route path="machines" element={<Machines />} />
        <Route path="inventory" element={<Inventory />} />
        <Route path="field" element={<TechnicianField />} />
        <Route path="reports" element={<Reports />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
