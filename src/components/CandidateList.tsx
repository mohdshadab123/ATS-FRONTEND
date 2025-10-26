

import React from "react";
import { Candidate } from "../../types/Candidate"; 
import { UserIcon, ArrowPathIcon } from "@heroicons/react/24/outline";



type CandidateListProps = {
  candidates: Candidate[];
  loading: boolean;
  error: string | null;
  onRefresh: () => void;
};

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
    const parts = fullName.split(" ");
    if (parts.length > 1) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return parts[0][0].toUpperCase();
  };

  const getStageColor = (stage?: string) => {
    switch (stage?.toLowerCase()) {
      case 'new': return 'bg-blue-100 text-blue-800';
      case 'interview': return 'bg-yellow-100 text-yellow-800';
      case 'hired': return 'bg-green-100 text-green-800';
      case 'opt-out': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center p-12 text-gray-500">
        <svg className="animate-spin h-8 w-8 mr-3 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p className="text-lg font-medium">Loading Candidates...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 bg-red-50 border border-red-300 rounded-lg text-red-800 space-y-3">
        <h3 className="text-xl font-bold">API Connection Error</h3>
        <pre className="text-sm whitespace-pre-wrap">{error}</pre>
        <button onClick={onRefresh} className="flex items-center text-blue-600 hover:text-blue-800 font-semibold mt-4 transition">
            <ArrowPathIcon className="h-5 w-5 mr-2" /> Try Refreshing Data
        </button>
      </div>
    );
  }

  if (candidates.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-gray-500 h-full">
        <UserIcon className="h-12 w-12 mb-4 text-gray-400" />
        <h3 className="text-xl font-semibold text-gray-700 mb-2">No Candidates Found</h3>
        <p className="text-sm">Start by adding a new candidate or check your API connection.</p>
        <button onClick={onRefresh} className="flex items-center text-blue-600 hover:text-blue-800 font-semibold mt-4 transition">
            <ArrowPathIcon className="h-5 w-5 mr-2" /> Refresh Data
        </button>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name / Title</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email / Phone</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stage</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Comm.</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Owner</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {candidates.map((candidate) => (
            <tr 
              key={candidate.id} 
              className="hover:bg-gray-50 transition duration-150 cursor-pointer"
              onClick={() => console.log(`Candidate ${candidate.id} clicked. Navigation to UI not implemented here.`)} // Keeping the click functionality as requested
            >
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-10 w-10">
                    <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-sm">
                        {getInitials(getDisplayName(candidate))}
                    </div>
                  </div>
                  <div className="ml-4">
                    <div className="text-sm font-medium text-gray-900">{getDisplayName(candidate)} {candidate.hotlist ? <span className="text-red-500" title="Hotlist">🔥</span> : null}</div>
                    <div className="text-sm text-gray-500">{candidate.jobTitle || '-'}</div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-900">{candidate.email || '-'}</div>
                <div className="text-sm text-gray-500">{candidate.phone || '-'}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {candidate.city || candidate.country || '-'}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-3 inline-flex text-xs leading-5 font-semibold rounded-full ${getStageColor(candidate.stage)}`}>
                  {candidate.stage || 'N/A'}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {formatDate(candidate.lastCommunication)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {candidate.owner || 'Admin'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CandidateList;