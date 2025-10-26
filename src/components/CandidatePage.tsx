// src/components/CandidateList/CandidateList.tsx

import React from "react";
import { Candidate } from "../../types/Candidate";
import { PlusIcon } from "@heroicons/react/24/solid";

interface CandidateListProps {
  candidates: Candidate[];
  loading: boolean;
  error: string | null;
  onRefresh: () => void;
}

const CandidateList: React.FC<CandidateListProps> = ({ candidates, loading, error, onRefresh }) => {
  
  const formatDate = (dateString?: string | null) => {
    if (!dateString || String(dateString).includes("None")) return "-";
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
    } catch (e) {
      return String(dateString);
    }
  };

  const getDisplayName = (c: Candidate) => {
    const name = c.name || [c.firstName, c.lastName].filter(Boolean).join(" ");
    return name?.trim() || "Unknown";
  };

  const getInitials = (fullName?: string) => {
    if (!fullName) return "??";
    const parts = fullName.trim().split(/\s+/);
    return parts.map(p => p.charAt(0)).join('').toUpperCase().substring(0, 2);
  };


  if (loading) {
    return <div className="text-center p-10 text-gray-500 font-semibold">Loading candidates...</div>;
  }

  if (error) {
    return (
        <div className="p-6 bg-red-50 border border-red-300 text-red-800 rounded-lg m-6">
            <p className="font-bold mb-2">Error connecting to the API:</p>
            <pre className="whitespace-pre-wrap text-sm">{error}</pre>
            <button 
                onClick={onRefresh} 
                className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-medium"
            >
                Try Refreshing
            </button>
        </div>
    );
  }

  if (candidates.length === 0) {
    return <div className="text-center p-10 text-gray-500 font-semibold">No candidates found. Click "Add Candidate" to get started.</div>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Candidate</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Job Title</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Owner / Stage</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Comm.</th>
            <th className="px-6 py-3"></th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {candidates.map((candidate) => (
            <tr key={candidate.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-10 w-10">
                    <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">
                      {getInitials(getDisplayName(candidate))}
                    </div>
                  </div>
                  <div className="ml-4">
                    <div className="text-sm font-medium text-gray-900">{getDisplayName(candidate)} {candidate.hotlist && <span className="text-red-500" title="Hotlist">🔥</span>}</div>
                    <div className="text-xs text-gray-500">{candidate.email}</div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {candidate.phone || '-'}
                <div className="text-xs text-gray-400">{candidate.city && candidate.country ? `${candidate.city}, ${candidate.country}` : candidate.country || ''}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {candidate.jobTitle || '-'}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    candidate.stage === 'new' ? 'bg-indigo-100 text-indigo-800' : 
                    candidate.stage === 'interview' ? 'bg-yellow-100 text-yellow-800' : 
                    'bg-gray-100 text-gray-800'
                }`}>
                  {candidate.stage}
                </span>
                <div className="text-xs text-gray-500 mt-1">Owner: {candidate.owner || 'N/A'}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {formatDate(candidate.lastCommunication) || formatDate(candidate.lastEmailSentOn)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <a href={`/candidate/${candidate.id}`} className="text-indigo-600 hover:text-indigo-900 transition-colors">View</a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CandidateList;