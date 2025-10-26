import React, { useState } from "react";
import {
  PlusIcon,
  FunnelIcon,
  Squares2X2Icon,
  AdjustmentsHorizontalIcon,
  UserGroupIcon,
  VideoCameraIcon,
  ChevronDownIcon,
  UserIcon,
  MagnifyingGlassIcon,
  XMarkIcon,
  CheckIcon,
} from "@heroicons/react/24/outline";

// Helper component for tab buttons
const TabButton = ({ label, name, activeTab, setActiveTab }) => (
    <button
        onClick={() => setActiveTab(name)}
        className={`px-4 py-2 text-sm font-medium transition-colors duration-150 rounded-t-lg ${
            activeTab === name
                ? 'text-indigo-700 border-b-2 border-indigo-700 bg-indigo-50'
                : 'text-gray-600 hover:text-indigo-600 hover:bg-gray-50 border-b-2 border-transparent'
        }`}
    >
        {label}
    </button>
);

// --- Advance Search Modal Component (New) ---
const AdvanceSearchModal = ({ open, onClose }) => {
  // State for managing the active tab: 'filters', 'saved', or 'notes'
  const [activeTab, setActiveTab] = useState("filters"); 
  
  // Mock data for filter builder options
  const columnOptions = ["Name", "Title", "Company", "Email", "Phone", "Stage"];
  const filterTypeOptions = ["Contains", "Equals", "Starts With", "Ends With", "Does Not Contain"];

  // State for the simple filter search inputs
  const [filterSearch, setFilterSearch] = useState({
    column: "Name",
    type: "Contains",
    value: "",
  });

  const handleFilterChange = (e) => {
    setFilterSearch(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleClearFilters = () => {
    setFilterSearch({ column: "Name", type: "Contains", value: "" });
    // Note: In a real app, you'd also clear the Boolean Search textarea here
  };

  if (!open) return null;

  return (
    // Backdrop
    <div className="fixed inset-0 bg-gray-900 bg-opacity-70 flex items-start justify-center p-4 pt-12 z-50 transition-opacity duration-300">
      <style jsx global>{`
          @keyframes fadeIn {
              from { opacity: 0; transform: scale(0.98); }
              to { opacity: 1; transform: scale(1); }
          }
          .animate-fade-in {
              animation: fadeIn 0.3s ease-out forwards;
          }
      `}</style>

      {/* Modal Container */}
      <div className="bg-white w-full max-w-4xl rounded-xl shadow-2xl transition-all duration-300 transform scale-100 opacity-100 animate-fade-in max-h-[90vh] flex flex-col">
          
        {/* Header/Tabs */}
        <div className="flex justify-between items-center border-b p-4 sticky top-0 bg-white z-10">
          <div className="flex space-x-2">
            <TabButton label="Boolean Search & Filters" name="filters" activeTab={activeTab} setActiveTab={setActiveTab} />
            <TabButton label="Saved Searches" name="saved" activeTab={activeTab} setActiveTab={setActiveTab} />
            <TabButton label="Search in Notes" name="notes" activeTab={activeTab} setActiveTab={setActiveTab} />
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800 p-1 transition-colors rounded-full hover:bg-gray-100"
            aria-label="Close Advanced Search"
          >
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Content Area */}
        <div className="p-6 overflow-y-auto flex-grow">
          {activeTab === "filters" && (
            <div className="space-y-6">
              
              {/* Beta Banner */}
              <div className="bg-yellow-50 border-l-4 border-yellow-500 text-yellow-800 p-4 rounded-xl shadow-md flex flex-col sm:flex-row items-start justify-between">
                  <div className="flex-1">
                      <h4 className="font-semibold text-base flex items-center">New Advanced Search - Explore Smarter, Find Faster! <span className="text-xs bg-indigo-600 text-white px-2 py-0.5 rounded-full ml-2">Beta</span></h4>
                      <p className="text-sm mt-1">Experience a smarter way to search quickly and easily. The quick search in the top-left corner will also be faster. Please note new or updated data may take up to 150 seconds to be accessible via Boolean Searches. <a href="#" className="text-yellow-700 underline font-medium hover:text-yellow-900 transition-colors">Learn More</a>.</p>
                  </div>
                  <button className="bg-indigo-600 text-white text-sm px-4 py-2 rounded-xl hover:bg-indigo-700 transition-colors mt-3 sm:mt-0 sm:ml-4 shadow-md">Try Now!</button>
              </div>

              {/* Boolean Search Section */}
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Boolean Search</h3>
                <p className="text-sm text-gray-500 mb-2">Example: Project: Mansfield, MBA, OR Berlin, NOT Mining</p>
                <textarea
                  placeholder='Hit "Enter" To Separate, Use "OR" & "NOT" Between Values To Apply Boolean Operations'
                  rows={4}
                  className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:ring-blue-500 focus:border-blue-500 transition-shadow"
                ></textarea>
                <div className="text-sm text-blue-600 flex items-center mt-2 cursor-pointer hover:underline">
                    <VideoCameraIcon className="w-4 h-4 mr-1" />
                    Click Here To Watch A Video On How This Works
                </div>
              </div>

              {/* Filter Search Section */}
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4 border-t pt-4">Filter Search</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  
                  {/* Select Column Name */}
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Select Column Name</label>
                    <select
                      name="column"
                      value={filterSearch.column}
                      onChange={handleFilterChange}
                      className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-blue-500 focus:border-blue-500"
                    >
                      {columnOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                    </select>
                  </div>
                  
                  {/* Select Filter Type */}
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Select Filter Type</label>
                    <select
                      name="type"
                      value={filterSearch.type}
                      onChange={handleFilterChange}
                      className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-blue-500 focus:border-blue-500"
                    >
                      {filterTypeOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                    </select>
                  </div>
                  
                  {/* Enter Your Search */}
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Enter Your Search</label>
                    <input
                      type="text"
                      name="value"
                      placeholder="Enter Your Search"
                      value={filterSearch.value}
                      onChange={handleFilterChange}
                      className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
          {activeTab === "saved" && (
            <div className="p-10 text-center text-gray-500 bg-gray-50 rounded-xl">
                <p className="text-lg font-medium">No Saved Searches found.</p>
                <p className="text-sm mt-2">Create a search using the **Boolean Search & Filters** tab and save it to access it here.</p>
            </div>
          )}
          {activeTab === "notes" && (
            <div className="p-10 text-center text-gray-500 bg-gray-50 rounded-xl">
                <p className="text-lg font-medium">Search functionality for Notes is not yet implemented.</p>
                <p className="text-sm mt-2">This feature will allow searching text within contact notes.</p>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t flex justify-end space-x-3 bg-white sticky bottom-0 z-10">
          <button
            onClick={onClose}
            className="border border-gray-300 text-gray-700 px-5 py-2 rounded-xl hover:bg-gray-100 transition-colors font-medium shadow-sm"
          >
            Close
          </button>
          <button
            className="bg-indigo-600 border border-indigo-700 text-white px-5 py-2 rounded-xl hover:bg-indigo-700 transition-colors font-medium shadow-md"
            // In a real app, this would apply the search and save it
          >
            Apply Filter & Save Search
          </button>
          <button
            className="border border-gray-300 text-gray-700 px-5 py-2 rounded-xl hover:bg-gray-100 transition-colors font-medium shadow-sm"
            onClick={handleClearFilters}
          >
            Clear Filters
          </button>
          <button
            className="bg-green-600 text-white px-6 py-2 rounded-xl hover:bg-green-700 transition-colors font-medium shadow-md shadow-green-200"
            // In a real app, this would apply the search and close the modal
            onClick={onClose}
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
};


// --- StagesDropdown Component ---
const StagesDropdown = ({ open, onClose, selectedStages, toggleStage }) => {
  // Mock data for contact stages
  const allStages = ["Lead", "Follow Up", "Client", "MQL", "SQL", "Won", "Lost"];
  const [stageSearch, setStageSearch] = useState("");

  if (!open) return null;

  const filteredStages = allStages.filter(stage =>
    stage.toLowerCase().includes(stageSearch.toLowerCase())
  );

  return (
    // Absolute positioning relative to the 'Showing Stages' container
    <div className="absolute left-0 top-12 sm:top-14 mt-1 w-64 bg-white rounded-xl shadow-2xl border border-gray-100 p-4 z-50 transition-all duration-200 origin-top-left animate-pop-in">
        <style jsx global>{`
            @keyframes popIn {
                from { opacity: 0; transform: scale(0.95) translateY(-5px); }
                to { opacity: 1; transform: scale(1) translateY(0); }
            }
            .animate-pop-in {
                animation: popIn 0.2s ease-out forwards;
            }
        `}</style>
        
      {/* Search Bar */}
      <div className="relative mb-3">
        <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search stages"
          value={stageSearch}
          onChange={(e) => setStageSearch(e.target.value)}
          className="w-full border border-gray-300 rounded-lg py-2 pl-9 pr-2 text-sm focus:ring-blue-500 focus:border-blue-500"
        />
        <button onClick={onClose} className="absolute right-1 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1">
            <XMarkIcon className="w-5 h-5" />
        </button>
      </div>
      
      {/* Stages List */}
      <div className="max-h-60 overflow-y-auto space-y-1">
        {filteredStages.length > 0 ? (
          filteredStages.map(stage => (
            <div
              key={stage}
              className="flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer hover:bg-indigo-50 transition-colors"
              onClick={() => toggleStage(stage)}
            >
              <span className="text-sm font-medium text-gray-800">{stage}</span>
              <div
                className={`w-4 h-4 rounded border-2 flex items-center justify-center ${
                  selectedStages.includes(stage) ? 'bg-indigo-600 border-indigo-600' : 'bg-white border-gray-300'
                }`}
              >
                {selectedStages.includes(stage) && <CheckIcon className="w-3 h-3 text-white" />}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-4 text-sm text-gray-500">
            No stages found.
          </div>
        )}
      </div>
    </div>
  );
};


// --- FilterDropdown Component ---
const FilterDropdown = ({ open, onClose }) => {
  const [filterData, setFilterData] = useState({
    owner: "",
    company: "",
  });

  // Mock data for filter options
  const [owners] = useState(["Alice Johnson", "Bob Smith", "Charlie Day"]);

  const handleApply = () => {
    // In a real application, you would apply the filtering logic here
    console.log("Applying filters:", filterData);
    onClose();
  };

  const handleReset = () => {
    setFilterData({ owner: "", company: "" });
    console.log("Filters reset.");
  };

  if (!open) return null;

  return (
    // Absolute positioning relative to the 'Filter Contacts' button container
    <div className="absolute right-0 top-12 sm:right-0 sm:top-14 mt-1 w-72 bg-white rounded-xl shadow-2xl border border-gray-100 p-4 z-40 transition-all duration-200 origin-top-right animate-pop-in">
      <h3 className="text-md font-semibold text-gray-800 mb-4 border-b pb-2 flex items-center justify-between">
        Filter Contacts
        <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1">
            <XMarkIcon className="w-5 h-5" />
        </button>
      </h3>
      
      <div className="space-y-4">
        {/* Filter By Owner */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-1 block">
            Filter By Owner
          </label>
          <div className="relative">
            <select
              value={filterData.owner}
              onChange={(e) => setFilterData({...filterData, owner: e.target.value})}
              className="w-full border border-gray-300 rounded-lg p-2 pr-8 text-sm focus:ring-blue-500 focus:border-blue-500 appearance-none"
            >
              <option value="">Select Owner</option>
              {owners.map(owner => (
                <option key={owner} value={owner}>{owner}</option>
              ))}
            </select>
            <ChevronDownIcon className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Filter By Company (Searchable/Select input mock) */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-1 block">
            Filter By Company
          </label>
          <div className="relative flex items-center border border-gray-300 rounded-lg p-2 text-sm focus-within:ring-1 focus-within:ring-blue-500">
            <MagnifyingGlassIcon className="w-4 h-4 text-gray-400 mr-2" />
            <input
              type="text"
              placeholder="Search & Select"
              value={filterData.company}
              onChange={(e) => setFilterData({...filterData, company: e.target.value})}
              className="flex-1 outline-none text-gray-800"
            />
            {/* Mock dropdown indicator */}
            <ChevronDownIcon className="w-4 h-4 text-gray-400 ml-2" />
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between items-center mt-5 pt-3 border-t">
        <button
          type="button"
          onClick={handleReset}
          className="text-sm text-gray-500 px-3 py-1 rounded-lg hover:bg-gray-100 transition-colors"
        >
          Reset
        </button>
        <button
          type="button"
          onClick={handleApply}
          className="flex items-center bg-green-600 text-white text-sm px-4 py-2 rounded-xl hover:bg-green-700 transition-colors shadow-md"
        >
          <CheckIcon className="w-4 h-4 mr-1"/>
          Apply
        </button>
      </div>
    </div>
  );
};


// --- ContactPageForm Component (The Slide-Out Modal) ---
const ContactPageForm = ({ open, onClose }) => {
  // State for all form fields
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    company: "",
    title: "",
    email: "",
    phone: "",
    facebook: "",
    twitter: "",
    linkedin: "",
    xing: "",
    stage: "Lead",
    locality: "",
    city: "",
    state: "",
    country: "",
    postalCode: "",
    fullAddress: "",
  });

  // Mock data for search dropdowns
  const [states] = useState(["California", "Texas", "New York", "Florida", "Washington"]);
  const [countries] = useState(["United States", "India", "Canada", "Germany", "United Kingdom"]);
  
  // State for managing search/filtering in dropdowns
  const [stateSearch, setStateSearch] = useState("");
  const [countrySearch, setCountrySearch] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    if (name === 'state' && stateSearch) setStateSearch("");
    if (name === 'country' && countrySearch) setCountrySearch("");
  };

  const handleStateSelect = (selectedState) => {
    setFormData({ ...formData, state: selectedState });
    setStateSearch("");
  };

  const handleCountrySelect = (selectedCountry) => {
    setFormData({ ...formData, country: selectedCountry });
    setCountrySearch("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted contact:", formData);
    onClose();
    // Reset form for next use
    setFormData({
        firstName: "", lastName: "", company: "", title: "", email: "", phone: "",
        facebook: "", twitter: "", linkedin: "", xing: "", stage: "Lead",
        locality: "", city: "", state: "", country: "", postalCode: "", fullAddress: "",
    });
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-70 flex justify-end z-50 transition-opacity duration-300">
      <style jsx global>{`
            @keyframes slideIn {
                from { transform: translateX(100%); }
                to { transform: translateX(0); }
            }
            .animate-slide-in {
                animation: slideIn 0.3s ease-out;
            }
        `}</style>
      <div className="bg-white w-full sm:w-[540px] h-full overflow-y-auto shadow-2xl animate-slide-in">
        
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b">
          <h2 className="text-xl font-bold text-gray-800">Add New Contact</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800 p-1 transition-colors rounded-full hover:bg-gray-100"
            aria-label="Close form"
          >
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Form Content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          
          {/* Section: Primary Information */}
          <div className="pt-2">
            <h3 className="text-lg font-semibold text-indigo-600 border-b border-indigo-100 pb-2 flex items-center gap-2">
              <UserIcon className="w-5 h-5" />
              Primary Information
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* First Name */}
            <FormInput name="firstName" label="First Name" value={formData.firstName} onChange={handleChange} placeholder="Ryan" required={true} />
            {/* Last Name */}
            <FormInput name="lastName" label="Last Name" value={formData.lastName} onChange={handleChange} placeholder="Cooper" />
            {/* Title */}
            <FormInput name="title" label="Title" value={formData.title} onChange={handleChange} placeholder="HR Manager" />
            {/* Stage */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Stage</label>
              <select
                name="stage"
                value={formData.stage}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow"
              >
                <option value="Lead">Lead</option>
                <option value="Prospect">Prospect</option>
                <option value="Client">Client</option>
              </select>
            </div>
          </div>

          {/* Company Search Field (Full Width) */}
          <div className="sm:col-span-2">
            <label className="text-sm font-medium text-gray-700 mb-1 block">
              Company<span className="text-red-500 ml-1">*</span>
            </label>
            <div className="flex items-center border border-gray-300 rounded-lg p-2 focus-within:ring-2 focus-within:ring-blue-500 transition-all bg-white">
              <MagnifyingGlassIcon className="w-5 h-5 text-gray-400 mr-2" />
              <input
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Search by Company Name or ID"
                className="flex-1 outline-none text-gray-800"
                required
              />
              <button
                type="button"
                className="text-blue-600 font-bold text-lg px-2 hover:bg-blue-50 rounded-md"
                tabIndex={-1}
                aria-label="Add new company"
              >
                +
              </button>
            </div>
          </div>

          {/* Section: Contact Details & Social */}
          <div className="pt-4">
            <h3 className="text-lg font-semibold text-indigo-600 border-b border-indigo-100 pb-2">
              Contact & Social
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Email */}
            <div className="sm:col-span-2">
              <FormInput type="email" name="email" label="Email" value={formData.email} onChange={handleChange} placeholder="ryan@abc.com" />
              <p className="text-xs text-gray-500 mt-1">Used To Check/Merge Duplicates</p>
            </div>
            {/* Phone */}
            <FormInput type="tel" name="phone" label="Phone" value={formData.phone} onChange={handleChange} placeholder="+1-202-555-0194" />
            {/* Empty for alignment */}
            <div className="hidden sm:block"></div> 
            {/* Facebook */}
            <FormInput name="facebook" label="Facebook Profile URL" value={formData.facebook} onChange={handleChange} placeholder="www.facebook.com/ryancooper" />
            {/* Twitter */}
            <FormInput name="twitter" label="Twitter Profile URL" value={formData.twitter} onChange={handleChange} placeholder="www.twitter.com/ryancooper" />
            {/* LinkedIn */}
            <div>
                <FormInput name="linkedin" label="LinkedIn Profile URL" value={formData.linkedin} onChange={handleChange} placeholder="www.linkedin.com/ryancooper" />
                <p className="text-xs text-gray-500 mt-1">Used To Check/Merge Duplicates</p>
            </div>
            {/* Xing */}
            <div>
                <FormInput name="xing" label="Xing Profile URL" value={formData.xing} onChange={handleChange} placeholder="www.xing.com/ryancooper" />
                <p className="text-xs text-gray-500 mt-1">Used To Check/Merge Duplicates</p>
            </div>
          </div>

          {/* Section: Address Details */}
          <div className="pt-4">
            <h3 className="text-lg font-semibold text-indigo-600 border-b border-indigo-100 pb-2">
              Address Details
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Locality */}
            <FormInput name="locality" label="Locality" value={formData.locality} onChange={handleChange} placeholder="Search or Enter Locality" />
            {/* City */}
            <FormInput name="city" label="City" value={formData.city} onChange={handleChange} placeholder="Search or Enter City" />
            
            {/* State/Province Searchable Dropdown */}
            <div className="z-20">
              <label className="text-sm font-medium text-gray-700 mb-1 block">State</label>
              <div className="relative">
                <input
                  name="state"
                  value={stateSearch === "" ? formData.state : stateSearch}
                  onChange={(e) => setStateSearch(e.target.value)}
                  placeholder="Search or Enter State"
                  className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow"
                />
                {(stateSearch || !formData.state) && (
                  <div className="absolute bg-white border border-gray-200 mt-1 rounded-lg shadow-xl w-full max-h-40 overflow-y-auto z-30">
                    {states
                      .filter((s) => s.toLowerCase().includes(stateSearch.toLowerCase()))
                      .map((s) => (
                        <div
                          key={s}
                          className="px-3 py-2 hover:bg-blue-50 cursor-pointer text-gray-700 text-sm"
                          onClick={() => handleStateSelect(s)}
                        >
                          {s}
                        </div>
                      ))}
                    {states.filter((s) => s.toLowerCase().includes(stateSearch.toLowerCase())).length === 0 && (
                      <div className="px-3 py-2 text-gray-500 text-sm">No Results Found</div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Country Searchable Dropdown */}
            <div className="z-10">
              <label className="text-sm font-medium text-gray-700 mb-1 block">Country</label>
              <div className="relative">
                <input
                  name="country"
                  value={countrySearch === "" ? formData.country : countrySearch}
                  onChange={(e) => setCountrySearch(e.target.value)}
                  placeholder="Search or Enter Country"
                  className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow"
                />
                {(countrySearch || !formData.country) && (
                  <div className="absolute bg-white border border-gray-200 mt-1 rounded-lg shadow-xl w-full max-h-40 overflow-y-auto z-30">
                    {countries
                      .filter((c) => c.toLowerCase().includes(countrySearch.toLowerCase()))
                      .map((c) => (
                        <div
                          key={c}
                          className="px-3 py-2 hover:bg-blue-50 cursor-pointer text-gray-700 text-sm"
                          onClick={() => handleCountrySelect(c)}
                        >
                          {c}
                        </div>
                      ))}
                    {countries.filter((c) => c.toLowerCase().includes(countrySearch.toLowerCase())).length === 0 && (
                      <div className="px-3 py-2 text-gray-500 text-sm">No Results Found</div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Postal Code */}
            <FormInput name="postalCode" label="Postal Code" value={formData.postalCode} onChange={handleChange} placeholder="Search or Enter Postal Code" />
          
            {/* Full Address */}
            <div className="sm:col-span-2">
              <label className="text-sm font-medium text-gray-700 mb-1 block">Full Address</label>
              <textarea
                name="fullAddress"
                value={formData.fullAddress}
                onChange={handleChange}
                placeholder="Street Address, Apt/Suite"
                rows={3}
                className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow"
              />
            </div>
          </div>
        
          {/* Footer Buttons (Fixed at the bottom for better UX) */}
          <div className="sticky bottom-0 bg-white border-t -mx-6 px-6 py-4 flex justify-end gap-3 shadow-top z-40">
            <button
              type="button"
              onClick={onClose}
              className="border border-gray-300 text-gray-700 px-5 py-2 rounded-xl hover:bg-gray-100 transition-colors font-medium shadow-sm"
            >
              Close
            </button>
            <button
              type="submit"
              className="bg-green-600 text-white px-6 py-2 rounded-xl hover:bg-green-700 transition-colors font-medium shadow-md shadow-green-200"
            >
              Submit Contact
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Helper component for standard form inputs
const FormInput = ({ name, label, value, onChange, placeholder, type = "text", required = false }) => (
  <div>
    <label htmlFor={name} className="text-sm font-medium text-gray-700 mb-1 block">
      {label}{required && <span className="text-red-500 ml-1">*</span>}
    </label>
    <input
      type={type}
      id={name}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow"
    />
  </div>
);


// --- Main ContactPage Component ---
export default function ContactPage() {
  const [showForm, setShowForm] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [showStages, setShowStages] = useState(false);
  // NEW STATE: To control the visibility of the Advanced Search Modal
  const [showAdvanceSearch, setShowAdvanceSearch] = useState(false); 
  
  // Example state: two stages are selected out of a theoretical 7 total stages
  const [selectedStages, setSelectedStages] = useState(["Lead", "Client"]); 

  const handleToggleStage = (stage) => {
    setSelectedStages(prev => 
      prev.includes(stage)
        ? prev.filter(s => s !== stage)
        : [...prev, stage]
    );
  };

  const totalStages = 7; // Must match the number of stages in StagesDropdown mock data

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 text-gray-800 font-sans">
      <style jsx global>{`
        /* Global Styles for Tailwind and Font */
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        body {
          font-family: 'Inter', sans-serif;
        }
        .shadow-top {
            box-shadow: 0 -4px 6px -1px rgb(0 0 0 / 0.1), 0 -2px 4px -2px rgb(0 0 0 / 0.1);
        }
      `}</style>
      
      <main className="flex-1 flex flex-col overflow-auto">
        {/* Top Row: Actions */}
        <div className="flex flex-wrap items-center justify-between px-6 py-4 bg-white border-b shadow-sm z-30 sticky top-0">
          {/* Left Section */}
          <div className="flex items-center space-x-3">
            <UserGroupIcon className="w-6 h-6 text-indigo-600" />
            <span className="text-xl font-semibold text-gray-800">Contacts List</span>
          </div>

          {/* Right Section: Action Buttons */}
          <div className="flex items-center space-x-3 mt-2 sm:mt-0">
            <button className="flex items-center bg-blue-50 hover:bg-blue-100 text-blue-700 font-medium px-4 py-2 rounded-xl text-sm transition-colors duration-150 shadow-sm">
              <VideoCameraIcon className="w-5 h-5 mr-1" />
              Book a Demo
            </button>

            {/* Advance Search Button (Now opens the new modal) */}
            <button 
              className="hidden sm:inline-flex items-center bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-4 py-2 rounded-xl text-sm shadow-md transition-colors duration-150"
              onClick={() => setShowAdvanceSearch(true)} // Handler added here
            >
              <MagnifyingGlassIcon className="w-5 h-5 mr-1" />
              Advance Search
            </button>

            {/* Add Contact Button */}
            <button
              className="flex items-center bg-green-600 hover:bg-green-700 text-white font-medium px-4 py-2 rounded-xl text-sm shadow-md transition-colors duration-150"
              onClick={() => setShowForm(true)}
              aria-label="Add new contact"
            >
              <PlusIcon className="w-5 h-5 mr-1" />
              Add Contact
              <ChevronDownIcon className="w-5 h-5 ml-1" />
            </button>
          </div>
        </div>

        {/* Filter & View Row */}
        <div className="flex flex-wrap items-center justify-between px-6 py-3 bg-white border-b">
          {/* Left Section: View Controls and Stages Dropdown */}
          <div className="flex items-center space-x-3">
            <button title="Grid View" className="p-2 bg-indigo-100 rounded-lg text-indigo-600 transition-colors">
              <Squares2X2Icon className="w-5 h-5" />
            </button>
            <button title="Settings" className="p-2 hover:bg-gray-100 rounded-lg text-gray-600 transition-colors">
              <AdjustmentsHorizontalIcon className="w-5 h-5" />
            </button>
            
            {/* Stages Button/Display (Relative for its dropdown) */}
            <div className="relative ml-2">
                <button
                className="text-sm text-gray-500 font-medium relative group flex items-center hover:text-indigo-600 transition-colors py-2"
                onClick={() => setShowStages(!showStages)}
                aria-expanded={showStages}
                aria-controls="stages-menu"
                >
                Showing {selectedStages.length}/{totalStages} Stages
                <ChevronDownIcon className={`w-4 h-4 ml-1 transition-transform ${showStages ? 'rotate-180' : 'rotate-0'}`} />
                </button>
                {/* Stages Dropdown rendered here */}
                <StagesDropdown
                open={showStages}
                onClose={() => setShowStages(false)}
                selectedStages={selectedStages}
                toggleStage={handleToggleStage}
                />
            </div>

          </div>

          {/* Right Section: Filter Button (Relative position for dropdown) */}
          <div className="relative flex items-center space-x-2 mt-3 md:mt-0">
            <button 
              className={`flex items-center border ${showFilter ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-300 bg-white text-gray-700'} px-4 py-2 rounded-xl hover:bg-gray-100 text-sm font-medium transition-colors duration-150 shadow-sm`}
              onClick={() => setShowFilter(!showFilter)}
              aria-expanded={showFilter}
              aria-controls="filter-menu"
            >
              <FunnelIcon className="w-5 h-5 mr-1" />
              Filter Contacts
            </button>
            
            {/* Filter Dropdown rendered here */}
            <FilterDropdown open={showFilter} onClose={() => setShowFilter(false)} />

          </div>
        </div>

        {/* Empty State Section */}
        <div className="flex flex-col items-center justify-center flex-grow text-center p-6 bg-gray-50">
          <div className="bg-green-100 rounded-full p-8 mb-6">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="#16a34a"
              className="w-16 h-16"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 9V5.25m0 0L12 8.25m3.75-3L18 8.25M8.25 15v3.75m0 0L12 15.75m-3.75 3L6 15.75M3 9l9 6 9-6"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800">
            No Contact Stages Selected
          </h2>
          <p className="text-gray-500 text-base mt-2 max-w-sm">
            Please select contact stages or customize your pipeline settings to view contacts in the Kanban board.
          </p>
          <button className="text-indigo-600 text-base font-medium mt-4 hover:text-indigo-700 transition-colors duration-150 underline underline-offset-4">
            Customize Pipeline
          </button>
        </div>
      </main>
      
      {/* Contact Form Modal (renders on showForm state change) */}
      <ContactPageForm open={showForm} onClose={() => setShowForm(false)} />

      {/* Advanced Search Modal (renders on showAdvanceSearch state change) */}
      <AdvanceSearchModal open={showAdvanceSearch} onClose={() => setShowAdvanceSearch(false)} />
    </div>
  );
}
