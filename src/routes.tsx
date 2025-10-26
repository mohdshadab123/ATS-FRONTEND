// import { createBrowserRouter, Navigate } from 'react-router-dom';
// import App from './App';
// import CandidatePageConnected from './components/CandidatePageConnected';

// // Only Candidate page is active; all other routes are commented

// export const router = createBrowserRouter([
//   {
//     path: '/',
//     element: <App />,
//     children: [
//       // Default redirect to Candidate page
//       { index: true, element: <Navigate to="/candidate" replace /> },

//       // Candidate route
//       { path: 'candidate', element: <CandidatePageConnected /> },

//       // Other routes are commented
//       /*
//       { path: 'admin', element: <AdminDashboard /> },
//       { path: 'recruiter', element: <RecruiterDashboard /> },
//       { path: 'manager', element: <ManagerDashboard /> },
//       { path: 'customer', element: <CustomerDashboard /> },
//       { path: 'companies', element: <CompaniesListPage /> },
//       { path: 'contacts', element: <ContactPage /> },
//       */

//       // Fallback route
//       { path: '*', element: <Navigate to="/candidate" replace /> },
//     ],
//   },
// ], {

//   future: {
//     v7_startTransition: true,
//     v7_relativeSplatPath: true,
//   },
// });
// frontend/src/routes.tsx
// import { createBrowserRouter, Navigate } from 'react-router-dom';
// import App from './App';
// import CandidatePageConnected from './components/CandidatePageConnected';

// export const router = createBrowserRouter([
//   {
//     path: '/',
//     element: <App />,
//     children: [
//       { index: true, element: <Navigate to="/candidate" replace /> },
//       { path: 'candidate', element: <CandidatePageConnected /> },
//       { path: '*', element: <Navigate to="/candidate" replace /> },
//     ],
//   },
// ], {
//   future: {
//     v7_startTransition: true,
//     v7_relativeSplatPath: true,
//   },
// });

import { createBrowserRouter, Navigate } from "react-router-dom";
import App from "./App";

// ✅ Import all required page components
import CandidatePageConnected from "./components/CandidatePageConnected";
import CompaniesPage from "./components/CompaniesPage";
import ContactPage from "./components/ContactPage";

export const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <App />,
      children: [
        // Default redirect to Candidate page
        { index: true, element: <Navigate to="/candidate" replace /> },

        // ✅ Candidate Page
        { path: "candidate", element: <CandidatePageConnected /> },

        // ✅ Companies Page
        { path: "companies", element: <CompaniesPage /> },

        // ✅ Contact Page
        { path: "contact", element: <ContactPage /> },

        // Catch-all redirect to Candidate page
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
