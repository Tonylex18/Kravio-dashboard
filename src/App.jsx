import './App.css'
import { Routes, Route, Navigate } from 'react-router-dom'
import Dashboard from './components/Dashboard'
import TicketsPage from './components/pages/TicketsPage'
import AllQueuePage from './components/pages/AllQueuePage'
import SLABreachPage from './components/pages/SLABreachPage'
import EscalationsPage from './components/pages/EscalationsPage'
import ClientsPage from './components/pages/ClientsPage'
import AgentsPage from './components/pages/AgentsPage'
import KnowledgePage from './components/pages/KnowledgePage'
import IntegrationsPage from './components/pages/IntegrationsPage'
import SLACompliancePage from './components/pages/SLACompliancePage'
import CSATPage from './components/pages/CSATPage'
import WorkloadPage from './components/pages/WorkloadPage'
import ReportsPage from './components/pages/ReportsPage'
import FeedbackPage from './components/pages/FeedbackPage'
import HelpPage from './components/pages/HelpPage'
import SettingsPage from './components/pages/SettingsPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/overview" replace />} />
      <Route path="/overview" element={<Dashboard />} />
      {/* Main navigation */}
      <Route path="/tickets" element={<TicketsPage />} />
      <Route path="/tickets/all-queue" element={<AllQueuePage />} />
      <Route path="/tickets/sla-breach" element={<SLABreachPage />} />
      <Route path="/tickets/escalations" element={<EscalationsPage />} />
      <Route path="/clients" element={<ClientsPage />} />
      <Route path="/agents" element={<AgentsPage />} />
      <Route path="/knowledge" element={<KnowledgePage />} />
      <Route path="/integrations" element={<IntegrationsPage />} />
      {/* Analytics */}
      <Route path="/sla-compliance" element={<SLACompliancePage />} />
      <Route path="/csat" element={<CSATPage />} />
      <Route path="/workload" element={<WorkloadPage />} />
      <Route path="/reports" element={<ReportsPage />} />
      {/* Support */}
      <Route path="/feedback" element={<FeedbackPage />} />
      <Route path="/help" element={<HelpPage />} />
      <Route path="/settings" element={<SettingsPage />} />
    </Routes>
  )
}

export default App
