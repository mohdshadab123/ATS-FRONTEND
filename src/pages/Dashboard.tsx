// src/pages/Dashboard.tsx

import React from 'react';
import Sidebar from '../components/Sidebar'; // Corrected import path
import CandidatePageConnected from './CandidatePageConnected'; // Corrected import path

// Note: I'm assuming you meant to use the CandidatePageConnected as the main content for the /candidate route.
// If you have a separate Dashboard view, this can be renamed.

const Dashboard: React.FC = () => {
  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar - Remains outside the main content scroll */}
      <Sidebar />
      
      {/* Main Content Area - Takes up the remaining space */}
      <main className="flex-1 overflow-y-auto">
        {/*
          Since this is a Dashboard layout, the content here will change based on routing.
          However, based on the prompt, we assume this is the area for the CandidatePage.
        */}
        <CandidatePageConnected />
      </main>
    </div>
  );
};

export default Dashboard;