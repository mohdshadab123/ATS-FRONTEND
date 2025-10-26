

import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  PencilSquareIcon,
  FireIcon,
  PlusIcon,
  DocumentArrowDownIcon,
  ChevronDownIcon,
} from "@heroicons/react/24/solid";


import AddCandidateModal from "../components/AddCandidate.tsx";
import ResumeParserModal from "../components/ResumeParser.tsx";
import AISourcingSidebar from "../components/AISourcing.tsx";

import CandidateList from "../components/CandidateList.tsx"; 
import { Candidate } from "../types/Candidate.ts";
import { API_BASE_URL } from "../config.ts";


export default function CandidatePageConnected() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [showResumeParser, setShowResumeParser] = useState(false);
  const [showAISourcing, setShowAISourcing] = useState(false);
  const [showAddCandidate, setShowAddCandidate] = useState(false);



  const fetchCandidates = () => {
    setLoading(true);
    setError(null);
    axios
      .get<Candidate[]>(`${API_BASE_URL}/api/candidates`)
      .then((res) => {
        setCandidates(Array.isArray(res.data) ? res.data : []);
      })
      .catch((err) => {
        console.error("Fetch Error:", err?.message || err);
        setError(
          `Failed to connect to API.\n1. Ensure the backend (FastAPI/main.py) is running on HTTP 8000 (uvicorn main:app --reload --host 127.0.0.1 --port 8000).\n2. Check your browser console for CORS errors.\nError: ${err?.message || ""}`
        );
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchCandidates();
  }, []);

  const handleCandidateAdded = (_newCandidate: Candidate) => {
    fetchCandidates(); 
  };

  

  return (
    <div className="flex flex-col h-full bg-gray-50">
    
      <header className="p-6 bg-white border-b sticky top-0 z-20 flex-shrink-0">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-800">Candidate Dashboard</h1>
          
          <div className="flex space-x-3">
       
            <button
              onClick={() => setShowAISourcing(true)}
              className="flex items-center bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition font-medium shadow-md"
              aria-label="Open AI Sourcing Sidebar"
            >
              <FireIcon className="h-5 w-5 mr-2" /> AI Sourcing
            </button>
            
          
            <div className="relative">
              <button
                className="flex items-center bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-100 transition font-medium shadow-sm"
                aria-haspopup="true"
              >
                Actions <ChevronDownIcon className="h-4 w-4 ml-2" />
              </button>
            </div>
            
          
            <button
              onClick={() => setShowResumeParser(true)}
              className="flex items-center bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition font-medium shadow-md"
              aria-label="Open Resume Parser Modal"
            >
              <DocumentArrowDownIcon className="h-5 w-5 mr-2 transform rotate-180" /> Resume Parser
            </button>

            <button
              onClick={() => setShowAddCandidate(true)}
              className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition font-medium shadow-md shadow-blue-200"
              aria-label="Open Add Candidate Modal"
            >
              <PlusIcon className="h-5 w-5 mr-1" /> Add Candidate
            </button>
          </div>
        </div>
      </header>


      <main className="flex-grow p-6 overflow-y-auto">
        <div className="bg-white p-6 rounded-xl shadow-lg h-full">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                <PencilSquareIcon className="h-6 w-6 mr-2 text-indigo-500" /> All Candidates ({candidates.length})
            </h2>
            <CandidateList 
                candidates={candidates} 
                loading={loading} 
                error={error} 
                onRefresh={fetchCandidates} 
            />
        </div>
      </main>

      <AddCandidateModal
        open={showAddCandidate}
        onClose={() => setShowAddCandidate(false)}
        onCandidateAdded={handleCandidateAdded}
      />

      <ResumeParserModal
        open={showResumeParser}
        onClose={() => setShowResumeParser(false)}
      />

      <AISourcingSidebar
        open={showAISourcing}
        onClose={() => setShowAISourcing(false)}
      />
    </div>
  );
}