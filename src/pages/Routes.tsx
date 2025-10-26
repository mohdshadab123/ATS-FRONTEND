import { createBrowserRouter } from 'react-router-dom'
import Layout from './Layout'
import AdminDashboard from './admin/Dashboard'
import Providers from './admin/Providers'
import DocAI from './admin/DocAI'
import AnalyticsTrends from './admin/AnalyticsTrends'
import SmartUpload from './candidate/SmartUpload'
import Audit from './admin/Audit'
import Templates from './admin/Templates'
import Settings from './admin/Settings'
import Analytics from './admin/Analytics'
import AnalyticsPro from './admin/AnalyticsPro'
import Billing from './admin/Billing'
import WorkflowBuilder from './admin/WorkflowBuilder'
import BillingOverview from './admin/BillingOverview'
import WorkflowTimeline from './admin/WorkflowTimeline'
import RecruiterDashboard from './recruiter/Dashboard'
import VisaCenter from './admin/VisaCenter'
import VisaConsole from './recruiter/VisaConsole'
import VisaUpload from './candidate/VisaUpload'
import BankDetails from './candidate/BankDetails'
import ManagerDashboard from './manager/Dashboard'
import CustomerDashboard from './customer/Dashboard'
import CandidateDashboard from './candidate/Dashboard'

// ✅ fixed imports with correct filenames
import CandidateOffer from './CandidateOffer'
import CandidateKYC from './CandidateKYC'
import KYCIntl from './candidate/KYCIntl'
import CandidateDocs from './CandidateDocuments'


export const router = createBrowserRouter([
  { path:'/', element:<Layout />, children:[
    { path:'admin', element:<AdminDashboard /> },
    { path:'admin/providers', element:<Providers /> },
    { path:'admin/doc-ai', element:<DocAI /> },
    { path:'admin/analytics/trends', element:<AnalyticsTrends /> },
    { path:'admin/audit', element:<Audit /> },
    { path:'admin/templates', element:<Templates /> },
    { path:'admin/visa', element:<VisaCenter /> },
    { path:'admin/settings', element:<Settings /> },
    { path:'admin/analytics', element:<Analytics /> },
    { path:'admin/analytics/pro', element:<AnalyticsPro /> },
    { path:'admin/billing', element:<Billing /> },
    { path:'admin/workflows', element:<WorkflowBuilder /> },
    { path:'admin/billing/overview', element:<BillingOverview /> },
    { path:'admin/workflow-timeline/:id', element:<WorkflowTimeline instanceId={':id'} /> },
    { path:'recruiter', element:<RecruiterDashboard /> },
    { path:'recruiter/visa', element:<VisaConsole /> },
    { path:'manager', element:<ManagerDashboard /> },
    { path:'customer', element:<CustomerDashboard /> },
    { path:'candidate', element:<CandidateDashboard /> },
    { path:'candidate/offer', element:<CandidateOffer /> },
    { path:'candidate/kyc', element:<CandidateKYC /> },
    { path:'candidate/kyc-intl', element:<KYCIntl /> },
    { path:'candidate/documents', element:<CandidateDocs /> },
    { path:'candidate/smart-upload', element:<SmartUpload /> },
    { path:'candidate/visa-upload', element:<VisaUpload /> },
    { path:'candidate/bank', element:<BankDetails /> },
  ]}
])
