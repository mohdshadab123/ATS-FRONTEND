import React from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";
import App from "./src/App";
import CandidatePageConnected from "./components/CandidatePageConnected";
import AdminDashboard from './pages/admin/Dashboard';
import Providers from './pages/admin/Providers';
import DocAI from './pages/admin/DocAI';
import AnalyticsTrends from './pages/admin/AnalyticsTrends';
import SmartUpload from './pages/candidate/SmartUpload';
import Audit from './pages/admin/Audit';
import Templates from './pages/admin/Templates';
import Settings from './pages/admin/Settings';
import Analytics from './pages/admin/Analytics';
import AnalyticsPro from './pages/admin/AnalyticsPro';
import Billing from './pages/admin/Billing';
import WorkflowBuilder from './pages/admin/WorkflowBuilder';
import BillingOverview from './pages/admin/BillingOverview';
import WorkflowTimeline from './pages/admin/WorkflowTimeline';
import RecruiterDashboard from './pages/recruiter/Dashboard';
import VisaCenter from './pages/admin/VisaCenter';
import VisaConsole from './pages/recruiter/VisaConsole';
import VisaUpload from './pages/candidate/VisaUpload';
import BankDetails from './pages/candidate/BankDetails';
import ManagerDashboard from './pages/manager/Dashboard';
import CustomerDashboard from './pages/customer/Dashboard';
import CandidateOffer from './pages/CandidateOffer';
import CandidateKYC from './pages/CandidateKYC';
import KYCIntl from './pages/candidate/KYCIntl';
import CandidateDocs from './pages/CandidateDocuments';

// Use a type-safe router with ReactNode elements
export const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <App />,
      children: [
        { index: true, element: <Navigate to="/candidate" replace /> },

        // Candidate routes
        { path: "candidate", element: <CandidatePageConnected /> },
        { path: "candidate/offer", element: <CandidateOffer /> },
        { path: "candidate/kyc", element: <CandidateKYC /> },
        { path: "candidate/kyc-intl", element: <KYCIntl /> },
        { path: "candidate/documents", element: <CandidateDocs /> },
        { path: "candidate/smart-upload", element: <SmartUpload /> },
        { path: "candidate/visa-upload", element: <VisaUpload /> },
        { path: "candidate/bank", element: <BankDetails /> },

        // Admin routes
        { path: "admin", element: <AdminDashboard /> },
        { path: "admin/providers", element: <Providers /> },
        { path: "admin/doc-ai", element: <DocAI /> },
        { path: "admin/analytics/trends", element: <AnalyticsTrends /> },
        { path: "admin/audit", element: <Audit /> },
        { path: "admin/templates", element: <Templates /> },
        { path: "admin/visa", element: <VisaCenter /> },
        { path: "admin/settings", element: <Settings /> },
        { path: "admin/analytics", element: <Analytics /> },
        { path: "admin/analytics/pro", element: <AnalyticsPro /> },
        { path: "admin/billing", element: <Billing /> },
        { path: "admin/billing/overview", element: <BillingOverview /> },
        { path: "admin/workflows", element: <WorkflowBuilder /> },
        { path: "admin/workflow-timeline/:id", element: <WorkflowTimeline instanceId={":id"} /> },

        // Recruiter routes
        { path: "recruiter", element: <RecruiterDashboard /> },
        { path: "recruiter/visa", element: <VisaConsole /> },

        // Manager route
        { path: "manager", element: <ManagerDashboard /> },

        // Customer route
        { path: "customer", element: <CustomerDashboard /> },

        // Fallback route
        { path: "*", element: <Navigate to="/candidate" replace /> },
      ],
    },
  ],
  {
    future: {
      v7_startTransition: true,
      v7_relativeSplatPath: true,
    },
  }
);
