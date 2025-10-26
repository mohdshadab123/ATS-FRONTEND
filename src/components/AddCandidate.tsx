// src/components/AddCandidate.tsx

import React, { useState, useEffect } from "react";
import axios from "axios";
import { XMarkIcon, ArrowUpTrayIcon, DocumentTextIcon } from "@heroicons/react/24/solid";
import { API_BASE_URL } from "../config";
import { Candidate } from "../types";

// --- Helper Components ---

type InputFieldProps = {
  label: string;
  placeholder?: string;
  type?: string;
  required?: boolean;
  value?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  name?: string;
};

const InputField: React.FC<InputFieldProps> = ({ label, placeholder, type = "text", required = false, value, onChange, name }) => (
  <div className="mb-4">
    <label className="block text-gray-700 text-sm font-semibold mb-1">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150"
      value={value}
      onChange={onChange}
    />
  </div>
);

type SelectFieldProps = {
  label: string;
  options: { value: string; label: string }[];
  required?: boolean;
  value?: string;
  onChange?: React.ChangeEventHandler<HTMLSelectElement>;
  name?: string;
};

const SelectField: React.FC<SelectFieldProps> = ({ label, options, required = false, value, onChange, name }) => (
  <div className="mb-4">
    <label className="block text-gray-700 text-sm font-semibold mb-1">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <select
      name={name}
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

interface AddCandidateProps {
  open: boolean;
  onClose: () => void;
  onCandidateAdded: (c: Candidate) => void;
}

const AddCandidate: React.FC<AddCandidateProps> = ({ open, onClose, onCandidateAdded }) => {
  const [formData, setFormData] = useState({
    firstName: "", lastName: "", email: "", phone: "", gender: "na", jobTitle: "",
    fullAddress: "", city: "", state: "", country: "", postalCode: "",
    linkedinProfile: "", xingProfile: "", facebookProfile: "", twitterProfile: "",
    owner: "self", stage: "new", hotlist: "no", ofrLimitStatus: "standard",
  });
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) {
      // Reset form data and error when closing
      setFormData({
        firstName: "", lastName: "", email: "", phone: "", gender: "na", jobTitle: "",
        fullAddress: "", city: "", state: "", country: "", postalCode: "",
        linkedinProfile: "", xingProfile: "", facebookProfile: "", twitterProfile: "",
        owner: "self", stage: "new", hotlist: "no", ofrLimitStatus: "standard",
      });
      setSaveError(null);
    }
  }, [open]);

  if (!open) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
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

    const payload = {
      ...formData,
      hotlist: formData.hotlist === "yes",
    };

    try {
      const response = await axios.post(`${API_BASE_URL}/api/candidates/add`, payload, {
        headers: { "Content-Type": "application/json" },
      });
      console.log("Candidate Added Successfully:", response.data);
      onCandidateAdded(response.data);
      onClose();
    } catch (e: any) {
      console.error("API Save Error:", e);
      let errorMessage = "An unknown API error occurred.";

      if (e.response) {
        errorMessage = `Server Error (${e.response.status}): ${e.response.data?.detail || "Could not save candidate."}`;
      } else if (e.request) {
        errorMessage = `Network Error: Could not connect to the backend API at ${API_BASE_URL}. Please ensure your backend is running.`;
      } else {
        errorMessage = e.message;
      }
      setSaveError(errorMessage);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-70 flex justify-end z-50 transition-opacity duration-300" onClick={onClose}>
      <style>{`@keyframes slideInRight { from { transform: translateX(100%); } to { transform: translateX(0); } } .animate-slide-in-right { animation: slideInRight 0.3s ease-out; }`}</style>
      <div
        className="bg-white w-full sm:w-[600px] h-full overflow-y-auto shadow-2xl animate-slide-in-right flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center px-6 py-4 border-b sticky top-0 bg-white z-10">
          <h2 className="text-xl font-bold text-gray-800">Add Candidate</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800 p-1 transition-colors rounded-full hover:bg-gray-100" aria-label="Close Add Candidate">
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>

        <div className="flex border-b text-sm font-medium text-gray-600">
          <button className="flex-1 text-center p-3 border-b-4 border-blue-600 text-blue-600">Candidate Information</button>
          <button className="flex-1 text-center p-3 hover:bg-gray-50 border-b-2 border-transparent">Company Information</button>
          <button className="flex-1 text-center p-3 hover:bg-gray-50 border-b-2 border-transparent">Other Information</button>
        </div>

        <div className="p-6 flex-grow overflow-y-auto">
          {saveError && (
            <div className="mb-4 p-3 bg-red-100 border border-red-300 text-red-700 rounded-lg text-sm font-medium whitespace-pre-wrap">{saveError}</div>
          )}

          <div className="border border-indigo-200 bg-indigo-50 p-4 rounded-xl mb-6">
            <h3 className="text-lg font-bold text-indigo-700 mb-2 flex items-center">
              <DocumentTextIcon className="h-5 w-5 mr-2" /> Resume/CV Upload
            </h3>
            <p className="text-sm text-indigo-600 mb-3">Upload a resume or paste the URL to automatically populate the fields below. (Note: This is for display only, actual parsing is a separate feature.)</p>
            <div className="flex gap-3">
              <button className="flex items-center justify-center flex-1 bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-indigo-600 transition text-sm font-medium shadow-md">
                <ArrowUpTrayIcon className="h-4 w-4 mr-2" /> Upload Resume
              </button>
              <input type="text" placeholder="Paste LinkedIn or Web URL here" className="flex-1 p-2 border border-indigo-300 rounded-lg text-sm" />
            </div>
          </div>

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
              label="Gender" name="gender" value={formData.gender} onChange={handleInputChange}
              options={[{ value: "", label: "Not Specified" }, { value: "male", label: "Male" }, { value: "female", label: "Female" }, { value: "na", label: "Prefer not to say" }, ]}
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

          <h3 className="text-lg font-bold text-gray-800 mt-6 mb-4 border-b pb-2">Professional & Social Profiles</h3>
          <InputField label="LinkedIn Profile" placeholder="https://linkedin.com/in/johndoe" name="linkedinProfile" value={formData.linkedinProfile} onChange={handleInputChange} />
          <InputField label="Xing Profile" placeholder="https://xing.com/profile/johndoe" name="xingProfile" value={formData.xingProfile} onChange={handleInputChange} />
          <InputField label="Facebook Profile" placeholder="https://facebook.com/johndoe" name="facebookProfile" value={formData.facebookProfile} onChange={handleInputChange} />
          <InputField label="Twitter Profile" placeholder="https://twitter.com/johndoe" name="twitterProfile" value={formData.twitterProfile} onChange={handleInputChange} />

          <h3 className="text-lg font-bold text-gray-800 mt-6 mb-4 border-b pb-2">System Details</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
            <SelectField
              label="Candidate Owner" required name="owner" value={formData.owner} onChange={handleInputChange}
              options={[{ value: "self", label: "Me (Admin)" }, { value: "recruiter", label: "Recruiter" }, ]}
            />
            <SelectField
              label="Candidate Stage" name="stage" value={formData.stage} onChange={handleInputChange}
              options={[{ value: "new", label: "New Lead" }, { value: "interview", label: "Interviewing" }, { value: "hired", label: "Hired" }, { value: "opt-out", label: "Opt-out" }, ]}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
            <SelectField
              label="Hotlist" name="hotlist" value={formData.hotlist} onChange={handleInputChange}
              options={[{ value: "no", label: "No" }, { value: "yes", label: "Yes (🔥)" }, ]}
            />
            <SelectField
              label="OFR/Limit Status" name="ofrLimitStatus" value={formData.ofrLimitStatus} onChange={handleInputChange}
              options={[{ value: "standard", label: "Standard" }, { value: "offered", label: "Offer Made" }, { value: "limit", label: "Limit Reached" }, ]}
            />
          </div>
        </div>

        <div className="p-4 border-t bg-gray-50 flex justify-end sticky bottom-0">
          <button onClick={onClose} className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition font-medium mr-3" disabled={isSaving}>Cancel</button>
          <button onClick={handleSaveCandidate} className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium shadow-md shadow-blue-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center" disabled={isSaving}>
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

export default AddCandidate;