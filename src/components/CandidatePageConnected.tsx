import React, { useState, useEffect, useCallback } from "react";
import {
  PencilSquareIcon,
  FireIcon,
  VideoCameraIcon,
  PlusIcon,
  DocumentArrowDownIcon,
  ChevronDownIcon,
  XMarkIcon,
  ArrowUpTrayIcon,
  MagnifyingGlassIcon,
  BeakerIcon,
  DocumentTextIcon,
} from "@heroicons/react/24/solid";
import axios from "axios";

// --- Configuration ---
// This URL is correct for connecting to the backend running on 127.0.0.1:8000
const API_BASE_URL = "http://127.0.0.1:8000";

// --- Helper Components for Forms ---
const InputField = ({ label, placeholder, type = "text", required = false, value, onChange, name }) => (
  <div className="mb-4">
    <label className="block text-gray-700 text-sm font-semibold mb-1">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <input
      type={type}
      name={name} // <-- Crucial for handling form data
      placeholder={placeholder}
      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150"
      value={value}
      onChange={onChange}
    />
  </div>
);

const SelectField = ({ label, options, required = false, value, onChange, name }) => (
  <div className="mb-4">
    <label className="block text-gray-700 text-sm font-semibold mb-1">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <select
      name={name} // <-- Crucial for handling form data
      value={value}
      onChange={onChange}
      className="w-full p-2 border border-gray-300 bg-white rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150"
    >
      <option value="" disabled>
        Select {label}
      </option>
      {options.map((opt, index) => (
        <option key={index} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  </div>
);

// --- Add Candidate Modal (Right Sidebar) ---
const AddCandidateModal = ({ open, onClose, onCandidateAdded }) => {
  // Initial state maps directly to the backend CandidateIn model properties
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    gender: "", // Default to empty string for required select fields
    jobTitle: "",
    fullAddress: "",
    city: "",
    state: "",
    country: "",
    postalCode: "",
    linkedInProfile: "",
    xingProfile: "",
    facebookProfile: "",
    twitterProfile: "",
    owner: "self", // Default value
    stage: "new", // Default value
    hotlist: "no", // Default value
    ofrLimitStatus: "standard", // Default value
  });
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState(null);

  useEffect(() => {
    // Reset form state when modal closes
    if (!open) {
      setFormData({
        firstName: "", lastName: "", email: "", phone: "", gender: "", jobTitle: "",
        fullAddress: "", city: "", state: "", country: "", postalCode: "",
        linkedInProfile: "", xingProfile: "", facebookProfile: "", twitterProfile: "",
        owner: "self", stage: "new", hotlist: "no", ofrLimitStatus: "standard",
      });
      setSaveError(null);
    }
  }, [open]);

  if (!open) return null;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    // Simple validation for required fields
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.owner) {
      setSaveError("Please fill in all required fields (First Name, Last Name, Email, Candidate Owner).");
      return false;
    }
    setSaveError(null);
    return true;
  };

  const handleSaveCandidate = async () => {
    if (!validateForm()) return;

    setIsSaving(true);
    setSaveError(null);

    // The hotlist value needs to be a boolean for the backend: "yes" -> true, "no" -> false.
    const payload = {
        ...formData,
        hotlist: formData.hotlist === 'yes',
    }

    try {
      // FIX 1 APPLIED: Corrected template literal syntax from ${...} to `${...}`
      const response = await axios.post(`${API_BASE_URL}/api/candidates/add`, payload, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      console.log("Candidate Added Successfully:", response.data);
      onCandidateAdded(response.data); // Notify parent to refresh list
      onClose(); // Close modal on success

    } catch (e) {
      console.error("API Save Error:", e);
      let errorMessage = "An unknown API error occurred.";

      if (e.response) {
        // The request was made and the server responded with a status code that falls out of the range of 2xx
        // FIX 1 APPLIED: Corrected template literal syntax
        errorMessage = `Server Error (${e.response.status}): ${e.response.data.detail || 'Could not save candidate.'}`;
      } else if (e.request) {
        // The request was made but no response was received (Network Error, DNS resolution issue, CORS blocked)
        // FIX 1 APPLIED: Corrected template literal syntax
        errorMessage = `Network Error: Could not connect to the backend API at ${API_BASE_URL}. Please ensure your backend is running on 127.0.0.1:8000.`;
      } else {
        // Something happened in setting up the request that triggered an Error
        errorMessage = e.message;
      }

      setSaveError(errorMessage);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    // FIX 3 APPLIED: Ensure onClose is properly called on overlay click
    <div className="fixed inset-0 bg-gray-900 bg-opacity-70 flex justify-end z-50 transition-opacity duration-300" onClick={onClose}>
      <style>{`
        @keyframes slideInRight {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }
        .animate-slide-in-right {
          animation: slideInRight 0.3s ease-out;
        }
      `}</style>
      <div
        className="bg-white w-full sm:w-[600px] h-full overflow-y-auto shadow-2xl animate-slide-in-right flex flex-col"
        onClick={(e) => e.stopPropagation()} // Prevent click from closing modal
      >
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b sticky top-0 bg-white z-10">
          <h2 className="text-xl font-bold text-gray-800">Add Candidate</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800 p-1 transition-colors rounded-full hover:bg-gray-100"
            aria-label="Close Add Candidate"
          >
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Content Tabs */}
        <div className="flex border-b text-sm font-medium text-gray-600">
          <button className="flex-1 text-center p-3 border-b-4 border-blue-600 text-blue-600">
            Candidate Information
          </button>
          <button className="flex-1 text-center p-3 hover:bg-gray-50 border-b-2 border-transparent">
            Company Information
          </button>
          <button className="flex-1 text-center p-3 hover:bg-gray-50 border-b-2 border-transparent">
            Other Information
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 flex-grow overflow-y-auto">
          {saveError && (
              <div className="mb-4 p-3 bg-red-100 border border-red-300 text-red-700 rounded-lg text-sm font-medium whitespace-pre-wrap">
                  {saveError}
              </div>
          )}

          {/* Resume Upload Section */}
          <div className="border border-indigo-200 bg-indigo-50 p-4 rounded-xl mb-6">
            <h3 className="text-lg font-bold text-indigo-700 mb-2 flex items-center">
              <DocumentTextIcon className="h-5 w-5 mr-2" /> Resume/CV Upload
            </h3>
            <p className="text-sm text-indigo-600 mb-3">
              Upload a resume or paste the URL to automatically populate the fields below. (Note: This is for display only, actual parsing is a separate feature.)
            </p>
            <div className="flex gap-3">
              <button className="flex items-center justify-center flex-1 bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-indigo-600 transition text-sm font-medium shadow-md">
                <ArrowUpTrayIcon className="h-4 w-4 mr-2" /> Upload Resume
              </button>
              <input
                type="text"
                placeholder="Paste LinkedIn or Web URL here"
                className="flex-1 p-2 border border-indigo-300 rounded-lg text-sm"
              />
            </div>
          </div>

          {/* Primary Details */}
          <h3 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Primary Details</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
            <InputField label="First Name" placeholder="John" required name="firstName" value={formData.firstName} onChange={handleInputChange} />
            <InputField label="Last Name" placeholder="Doe" required name="lastName" value={formData.lastName} onChange={handleInputChange} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
            <InputField label="Email" placeholder="john.doe@example.com" type="email" required name="email" value={formData.email} onChange={handleInputChange} />
            <InputField label="Phone" placeholder="123-456-7890" type="tel" name="phone" value={formData.phone} onChange={handleInputChange} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
            <SelectField
              label="Gender"
              name="gender"
              value={formData.gender}
              onChange={handleInputChange}
              options={[
                { value: "", label: "Not Specified" },
                { value: "male", label: "Male" },
                { value: "female", label: "Female" },
              ]}
            />
            <InputField label="Job Title" placeholder="Senior Software Engineer" name="jobTitle" value={formData.jobTitle} onChange={handleInputChange} />
          </div>
          <InputField label="Full Address" placeholder="123 Main St, Apt 4B" name="fullAddress" value={formData.fullAddress} onChange={handleInputChange} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
            <InputField label="City" placeholder="New York" name="city" value={formData.city} onChange={handleInputChange} />
            <InputField label="State" placeholder="NY" name="state" value={formData.state} onChange={handleInputChange} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
            <InputField label="Country" placeholder="USA" name="country" value={formData.country} onChange={handleInputChange} />
            <InputField label="Postal Code" placeholder="10001" name="postalCode" value={formData.postalCode} onChange={handleInputChange} />
          </div>

          {/* Professional & Social Profiles */}
          <h3 className="text-lg font-bold text-gray-800 mt-6 mb-4 border-b pb-2">Professional & Social Profiles</h3>
          <InputField label="LinkedIn Profile" placeholder="https://linkedin.com/in/johndoe" name="linkedInProfile" value={formData.linkedInProfile} onChange={handleInputChange} />
          <InputField label="Xing Profile" placeholder="https://xing.com/profile/johndoe" name="xingProfile" value={formData.xingProfile} onChange={handleInputChange} />
          <InputField label="Facebook Profile" placeholder="https://facebook.com/johndoe" name="facebookProfile" value={formData.facebookProfile} onChange={handleInputChange} />
          <InputField label="Twitter Profile" placeholder="https://twitter.com/johndoe" name="twitterProfile" value={formData.twitterProfile} onChange={handleInputChange} />

          {/* System Details */}
          <h3 className="text-lg font-bold text-gray-800 mt-6 mb-4 border-b pb-2">System Details</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
            <SelectField
              label="Candidate Owner"
              required
              name="owner"
              value={formData.owner}
              onChange={handleInputChange}
              options={[
                { value: "self", label: "Me (Admin)" },
                { value: "recruiter", label: "Recruiter" },
              ]}
            />
            <SelectField
              label="Candidate Stage"
              name="stage"
              value={formData.stage}
              onChange={handleInputChange}
              options={[
                { value: "new", label: "New Lead" },
                { value: "interview", label: "Interviewing" },
                { value: "hired", label: "Hired" },
                { value: "opt-out", label: "Opt-out" },
              ]}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
            <SelectField
              label="Hotlist"
              name="hotlist"
              value={formData.hotlist}
              onChange={handleInputChange}
              options={[
                { value: "no", label: "No" },
                { value: "yes", label: "Yes (🔥)" },
              ]}
            />
            <SelectField
              label="OFR/Limit Status"
              name="ofrLimitStatus"
              value={formData.ofrLimitStatus}
              onChange={handleInputChange}
              options={[
                { value: "standard", label: "Standard" },
                { value: "offered", label: "Offer Made" },
                { value: "limit", label: "Limit Reached" },
              ]}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t bg-gray-50 flex justify-end sticky bottom-0">
          <button
            onClick={onClose}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition font-medium mr-3"
            disabled={isSaving}
          >
            Cancel
          </button>
          <button
            onClick={handleSaveCandidate}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium shadow-md shadow-blue-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            disabled={isSaving}
          >
            {isSaving ? (
                <svg className="animate-spin h-5 w-5 mr-3 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
            ) : null}
            {isSaving ? "Saving..." : "Save Candidate"}
          </button>
        </div>
      </div>
    </div>
  );
};


// --- Updated Resume Parser Modal (Right Sidebar) ---
const ResumeParserModal = ({ open, onClose }) => {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [parsing, setParsing] = useState(false);
  const [parsedData, setParsedData] = useState(null);
  const [error, setError] = useState(null);
  const [urlInput, setUrlInput] = useState("");

  // FIX 2 APPLIED: Define handleClose to properly clean up state and close
  const handleClose = () => {
    setSelectedFiles([]);
    setParsedData(null);
    setError(null);
    setUrlInput("");
    onClose();
  };

  if (!open) return null;


  const handleFileChange = (event) => {
    // Only process the first file for this example
    setSelectedFiles(Array.from(event.target.files).slice(0, 1));
    setParsedData(null); // Reset on new selection
    setError(null);
    setUrlInput(""); // Clear URL when selecting a file
  };

  const handleParse = async () => {
    setParsing(true);
    setParsedData(null);
    setError(null);

    const formData = new FormData();
    let sourceText = "Input Data"; // Default source for logging

    if (selectedFiles.length > 0) {
      formData.append("resume_file", selectedFiles[0]);
      sourceText = selectedFiles[0].name;
    } else if (urlInput.trim()) {
      // Note: Backend must be configured to fetch from this URL.
      // We will send the URL as a text payload for demonstration.
      formData.append("resume_url", urlInput.trim());
      sourceText = urlInput.trim();
    } else {
      setError("Please select a file or enter a URL.");
      setParsing(false);
      return;
    }

    try {
      // --- API CALL SIMULATION ---
      // In a real application, you would make an Axios POST request here:
      /*
      const response = await axios.post(`${API_BASE_URL}/api/parse-resume`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
      });
      const data = response.data;
      */

      // --- MOCK RESPONSE for Frontend Demo ---
      await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate network delay
      const mockResponse = {
        success: true,
        parsed_data: {
          extracted_name: "Elara Vance",
          extracted_email: "elara.vance@techlabs.com",
          extracted_phone: "555-0192-345",
          extracted_skills: ["Python", "Machine Learning", "TensorFlow", "React", "AWS"],
          source: sourceText,
        }
      };
      const data = mockResponse;
      // --- END MOCK ---

      if (data.success) {
        setParsedData(data.parsed_data);
      } else {
        setError(data.message || "Parsing failed. Data structure error.");
      }
    } catch (e) {
      console.error("Parsing API Error:", e);
      setError("An API error occurred. Ensure the backend is running on http://127.0.0.1:8000/api/parse-resume.");
    } finally {
      setParsing(false);
    }
  };


  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-70 flex justify-end z-50 transition-opacity duration-300" onClick={handleClose}>
      <style>{`
        @keyframes slideInRight {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }
        .animate-slide-in-right {
          animation: slideInRight 0.3s ease-out;
        }
      `}</style>
      <div 
        className="bg-white w-full sm:w-[500px] h-full overflow-y-auto shadow-2xl animate-slide-in-right flex flex-col"
        onClick={(e) => e.stopPropagation()} // Prevent click from closing modal
      >
        <div className="flex justify-between items-center px-6 py-4 border-b sticky top-0 bg-white z-10">
          <h2 className="text-xl font-bold text-gray-800">Resume Parser</h2>
          <button
            onClick={handleClose}
            className="text-gray-500 hover:text-gray-800 p-1 transition-colors rounded-full hover:bg-gray-100"
            aria-label="Close Resume Parser"
          >
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>

        <div className="p-8 flex-grow flex flex-col">
          <div className="mb-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
            <p className="text-sm font-medium text-blue-800 leading-relaxed">
              Upload a resume file (PDF, DOCX) or paste a public URL to automatically extract candidate details using AI.
            </p>
          </div>

          {/* Upload/URL Section */}
          <div className="flex flex-col gap-4 mb-6">
            {/* URL Input */}
            <InputField
              label="Paste Resume URL (e.g., LinkedIn)"
              placeholder="https://linkedin.com/in/..."
              value={urlInput}
              onChange={(e) => {
                setUrlInput(e.target.value);
                // Clear files when typing URL unless URL is empty
                if (e.target.value.trim() !== "") setSelectedFiles([]);
              }}
            />

            <div className="relative flex items-center justify-center my-2">
              <span className="absolute bg-white px-3 text-sm text-gray-500">OR</span>
              <div className="w-full border-t border-gray-300"></div>
            </div>

            {/* File Drop Area */}
            <div
              className={`flex flex-col items-center justify-center p-8 border-4 border-dashed rounded-xl w-full h-40 transition-all duration-300 cursor-pointer ${
                selectedFiles.length > 0
                  ? "border-green-400 bg-green-50"
                  : "border-gray-300 bg-gray-50 hover:bg-gray-100"
              }`}
              onClick={() => document.getElementById("file-upload").click()}
            >
              {/* FIX 4 APPLIED: Corrected template literal syntax in className */}
              <ArrowUpTrayIcon className={`h-10 w-10 mb-2 ${selectedFiles.length > 0 ? "text-green-500" : "text-gray-400"}`} />
              <p className="text-gray-600 font-semibold mb-1">
                {/* FIX 1 APPLIED: Corrected template literal syntax */}
                {selectedFiles.length > 0
                  ? `${selectedFiles[0].name} selected`
                  : "Drop your files here or click to upload"}
              </p>
              <p className="text-xs text-gray-500">Supports PDF, DOCX (Single file only)</p>
              <input
                type="file"
                id="file-upload"
                className="hidden"
                multiple={false} // Only allow single file for this example
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
                // Clear URL input when clicking file upload
                onClick={(e) => {
                  e.target.value = null; // Reset file input value
                  setUrlInput("");
                }}
              />
            </div>
          </div>

          {/* Action Button */}
          <button
            onClick={handleParse}
            disabled={parsing || (selectedFiles.length === 0 && !urlInput.trim())}
            className="flex items-center justify-center bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700 transition-colors font-medium text-lg shadow-md shadow-indigo-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {parsing ? (
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <DocumentArrowDownIcon className="h-5 w-5 mr-2 transform rotate-180" />
            )}
            {parsing ? "Parsing Resume..." : "Start Parsing"}
          </button>

          {/* Results/Feedback Section */}
          <div className="mt-8 pt-4 border-t border-gray-200">
            {error && (
              <p className="text-red-600 bg-red-100 p-3 rounded-lg text-sm font-medium">⚠ Error: {error}</p>
            )}
            {parsedData && (
              <div className="bg-green-50 p-4 rounded-lg shadow-inner">
                <h3 className="text-lg font-bold text-green-800 mb-2">✅ Parse Successful!</h3>
                <p className="text-sm text-green-700 mb-3">
                    {/* FIX 1 APPLIED: Corrected template literal syntax */}
                    Extracted data from *{parsedData.source.substring(0, 50)}{parsedData.source.length > 50 ? '...' : ''}*:
                </p>
                <ul className="text-sm space-y-1 text-gray-700">
                  <li>*Name:* {parsedData.extracted_name}</li>
                  <li>*Email:* {parsedData.extracted_email}</li>
                  <li>*Phone:* {parsedData.extracted_phone}</li>
                  <li>*Skills:* {parsedData.extracted_skills.join(', ')}</li>
                </ul>
                <button
                    className="mt-4 w-full bg-green-600 text-white py-2 rounded-lg text-sm font-semibold hover:bg-green-700 transition"
                    onClick={() => {
                        console.log("Candidate data to be imported:", parsedData);
                        handleClose();
                    }}
                >
                    Use Extracted Data (Check Console)
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- AI Sourcing Sidebar (Left Sidebar) ---
const AISourcingSidebar = ({ open, onClose }) => {
  const [activeTab, setActiveTab] = useState("ai");
  if (!open) return null;

  return (
    // FIX 3 APPLIED: Ensure onClose is properly called on overlay click
    <div className="fixed inset-0 bg-gray-900 bg-opacity-70 flex z-50 transition-opacity duration-300" onClick={onClose}>
      <style>{`
        @keyframes slideInLeft {
          from {
            transform: translateX(-100%);
          }
          to {
            transform: translateX(0);
          }
        }
        .animate-slide-in-left {
          animation: slideInLeft 0.3s ease-out;
        }
      `}</style>
      <div 
        className="bg-white w-full sm:w-[350px] h-full overflow-y-auto shadow-2xl animate-slide-in-left flex flex-col"
        onClick={(e) => e.stopPropagation()} // Prevent click from closing modal
      >
        <div className="flex justify-end items-center px-4 pt-3 pb-2 border-b">
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800 p-1 transition-colors rounded-full hover:bg-gray-100"
            aria-label="Close AI Sourcing"
          >
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>
        <div className="flex border-b">
          <button
            onClick={() => setActiveTab("ai")}
            className={`flex-1 p-3 text-center font-semibold text-sm transition-colors ${
              activeTab === "ai"
                ? "border-b-4 border-blue-600 text-blue-600"
                : "text-gray-600 hover:bg-gray-50 border-b-2 border-transparent"
            }`}
          >
            AI Search
          </button>
          <button
            onClick={() => setActiveTab("keyword")}
            className={`flex-1 p-3 text-center font-semibold text-sm transition-colors ${
              activeTab === "keyword"
                ? "border-b-4 border-blue-600 text-blue-600"
                : "text-gray-600 hover:bg-gray-50 border-b-2 border-transparent"
            }`}
          >
            Keyword Search
          </button>
        </div>
        {activeTab === "ai" ? (
          <div className="p-4 flex flex-col flex-grow">
            <div className="mb-4">
              <label className="text-gray-700 font-semibold text-sm flex items-center mb-1">
                <BeakerIcon className="h-4 w-4 mr-1 text-blue-500" />
                Describe Candidate
              </label>
              <textarea
                placeholder="E.g. Software Developer in London with expertise in Java"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 resize-none h-32 text-sm"
                maxLength={500}
              />
              <div className="text-xs text-gray-500 mt-1 flex justify-end">0/500</div>
            </div>
            <p className="text-xs text-gray-500 mb-6 border-l-4 border-gray-200 pl-3 py-1">
              Enter a clear candidate description for better results - AI converts your input into a LinkedIn candidate search using Google.{" "}
              <a href="#" className="text-blue-600 hover:underline">
                Learn More
              </a>
            </p>
            <button className="flex items-center justify-center bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium text-lg shadow-md shadow-blue-200 w-full">
              Search Candidates <span className="text-sm ml-2 opacity-75">Ctrl+↵</span>
            </button>
          </div>
        ) : (
          <div className="p-4 flex flex-col flex-grow">
            <div className="flex flex-col items-center justify-center h-full text-center p-8 text-gray-500">
              <MagnifyingGlassIcon className="h-10 w-10 mb-3 text-gray-400" />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">Find Candidates Effortlessly!</h3>
              <p className="text-sm">Enter keywords to describe your ideal candidate to see matching profiles.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};


// --- Candidate Page Connected Component (Main App) ---
export default function CandidatePageConnected() {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [showResumeParser, setShowResumeParser] = useState(false);
  const [showAISourcing, setShowAISourcing] = useState(false);
  const [showAddCandidate, setShowAddCandidate] = useState(false);

  // Refactor fetch logic into a reusable function
  // Wrapped in useCallback for best practice, though not strictly required here
  const fetchCandidates = useCallback(() => {
    setLoading(true);
    setError(null);
    // FIX 1 APPLIED: Corrected template literal syntax from ${...} to `${...}`
    axios
      .get(`${API_BASE_URL}/api/candidates`)
      .then((res) => setCandidates(res.data))
      .catch((err) => {
        console.error("Fetch Error:", err.message);
        // Updated error message for HTTP 8000
        setError(`⚠ Connection Error: Failed to connect to API.
1. Ensure the backend (FastAPI/main.py) is running on HTTP 8000 (uvicorn main:app --reload --host 127.0.0.1 --port 8000).
2. Check your browser console for CORS errors. ${err.message}`);
      })
      .finally(() => setLoading(false));
  }, []); // Empty dependency array means it's created once

  useEffect(() => {
    fetchCandidates();
  }, [fetchCandidates]); // Depend on fetchCandidates

  // Handler for successfully adding a candidate
  const handleCandidateAdded = (newCandidate) => {
      // Refresh the list to include the new candidate
      fetchCandidates();
  }

  // Helper function to format date strings from the backend
  const formatDate = (dateString) => {
    if (!dateString || dateString.includes('None')) return '-';
    try {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    } catch (e) {
      // In case the backend sends an unparseable date string
      return dateString;
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-indigo-50 via-white to-teal-50">
      <div className="flex-1 flex flex-col min-h-screen">
        <main className="flex-1 p-4 md:p-8 overflow-auto">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-6">Candidate Management</h1>
          
          {/* Top Buttons */}
          <div className="flex flex-wrap justify-end items-center gap-2 mb-6">
            <button className="flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-md hover:bg-blue-200 text-sm font-medium transition">
              <VideoCameraIcon className="h-5 w-5" />
              Book a Demo
            </button>
            <button
              className="flex items-center gap-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 text-sm font-medium transition"
              onClick={() => setShowAddCandidate(true)}
            >
              <PlusIcon className="h-5 w-5" />
              Add Candidate
              <ChevronDownIcon className="h-4 w-4 ml-1" />
            </button>
            <button
              className="flex items-center gap-2 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-md hover:bg-indigo-200 text-sm font-medium transition"
              onClick={() => setShowAISourcing(true)}
            >
              🤖 AI Sourcing
            </button>
            <button
              className="flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-md hover:bg-green-200 text-sm font-medium transition"
              onClick={() => setShowResumeParser(true)}
            >
              <DocumentArrowDownIcon className="h-5 w-5" />
              Parse Resume
            </button>
          </div>

          {/* Candidate Table Section */}
          <div className="bg-white shadow-xl rounded-xl p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">All Candidates ({candidates.length})</h2>
            
            {loading && (
              <div className="text-center py-10 text-lg text-blue-600 font-medium flex items-center justify-center">
                <svg className="animate-spin h-5 w-5 mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Loading Candidates...
              </div>
            )}

            {error && (
              <div className="text-red-600 bg-red-100 p-4 rounded-lg my-4 whitespace-pre-wrap">
                {error}
              </div>
            )}
            
            {!loading && !error && candidates.length === 0 && (
              <div className="text-center py-10 text-gray-500">
                <p>No candidates found. Click "Add Candidate" to begin!</p>
              </div>
            )}

            {!loading && !error && candidates.length > 0 && (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Job Title</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stage</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Hotlist</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Added On</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {candidates.map((candidate) => (
                      <tr key={candidate.id} className="hover:bg-gray-50 transition duration-150">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {candidate.firstName} {candidate.lastName}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 hover:underline">
                            <a href={`mailto:${candidate.email}`}>{candidate.email}</a>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {candidate.jobTitle || '-'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            candidate.stage === 'hired' ? 'bg-green-100 text-green-800' :
                            candidate.stage === 'interview' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-blue-100 text-blue-800'
                          }`}>
                            {candidate.stage.charAt(0).toUpperCase() + candidate.stage.slice(1)}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-center">
                          {candidate.hotlist ? <FireIcon className="h-5 w-5 text-red-500 mx-auto" /> : '-'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {formatDate(candidate.addedOn)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Modals/Sidebars */}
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