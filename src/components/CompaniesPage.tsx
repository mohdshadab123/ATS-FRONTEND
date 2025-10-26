import React, { useState, useRef, useEffect } from 'react';
import { Plus, ChevronDown, X, User, Briefcase, Globe, Pencil, Video, Search, Info, Trash2, ArrowRight, Settings, Share2 } from 'lucide-react';

// --- Reusable Input Components ---

// Helper for standard text/URL inputs
const InputField = ({ label, name, placeholder, type = 'text', fullWidth = false, required = false, hint = null, value, onChange }) => (
    <div className={`flex flex-col ${fullWidth ? 'col-span-2' : 'col-span-1'}`}>
      <label className="text-sm font-medium text-gray-700 mb-1 flex items-center">
        {label} {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-blue-500 focus:border-blue-500 transition"
      />
      {hint && <p className="text-xs text-gray-500 mt-1">{hint}</p>}
    </div>
);

// --- 1. ActionMenuDropdown Component ---
const ActionMenuDropdown = ({ buttonTitle, icon: Icon, actions, triggerClass }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    // Close the dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleActionClick = (actionName) => {
        console.log(`Action clicked: ${actionName}`);
        setIsOpen(false);
        // Add specific logic here
    };

    return (
        <div className="relative" ref={dropdownRef}>
            <button 
                className={`flex items-center bg-white text-blue-600 border border-blue-600 px-3 py-2 rounded-xl hover:bg-blue-50 transition shadow-sm ${triggerClass}`}
                title={buttonTitle}
                onClick={() => setIsOpen(!isOpen)}
            >
                {Icon && <Icon className="w-4 h-4 mr-1" />}
                {buttonTitle}
                <ChevronDown className={`w-4 h-4 ml-1 transition-transform duration-200 ${isOpen ? 'rotate-180' : 'rotate-0'}`} />
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-xl shadow-xl z-20 origin-top-right transform scale-100 opacity-100 transition duration-150 ease-out">
                    <div className="py-1">
                        {actions.length > 0 ? (
                            actions.map((action) => (
                                <button
                                    key={action.name}
                                    onClick={() => handleActionClick(action.name)}
                                    className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-blue-600 transition"
                                >
                                    <action.icon className="w-4 h-4 mr-3" />
                                    {action.name}
                                </button>
                            ))
                        ) : (
                            <div className="px-4 py-2 text-sm text-gray-500">No actions defined.</div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};
// --- End: ActionMenuDropdown Component ---


// --- 2. ShowHideColumnsModal Component ---
const columnList = [
    { id: 'id', name: 'ID', defaultChecked: false },
    { id: 'facebook', name: 'Facebook Profile', defaultChecked: false },
    { id: 'twitter', name: 'Twitter Profile', defaultChecked: false },
    { id: 'linkedin', name: 'LinkedIn Profile', defaultChecked: true },
    { id: 'industry', name: 'Industry', defaultChecked: true },
    { id: 'city', name: 'City', defaultChecked: false },
    { id: 'fullAddress', name: 'Full Address', defaultChecked: true },
    { id: 'website', name: 'Website', defaultChecked: true },
    { id: 'openJobs', name: 'Open Jobs', defaultChecked: true },
    { id: 'closedJobs', name: 'Closed Jobs', defaultChecked: true },
    { id: 'onHoldJobs', name: 'On Hold Jobs', defaultChecked: true },
    { id: 'cancelledJobs', name: 'Cancelled Jobs', defaultChecked: true },
    { id: 'owner', name: 'Owner', defaultChecked: true },
    { id: 'hotlist', name: 'Hotlist', defaultChecked: false },
    { id: 'stage', name: 'Stage', defaultChecked: false },
    { id: 'created', name: 'Created On', defaultChecked: false },
];

const ShowHideColumnsModal = ({ isOpen, onClose }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [columns, setColumns] = useState(columnList.map(col => ({ ...col, isChecked: col.defaultChecked })));

    if (!isOpen) return null;

    const handleToggleColumn = (id) => {
        setColumns(prevColumns => 
            prevColumns.map(col => 
                col.id === id ? { ...col, isChecked: !col.isChecked } : col
            )
        );
    };

    const handleSelectAll = () => {
        setColumns(prevColumns => 
            prevColumns.map(col => ({ ...col, isChecked: true }))
        );
    };

    const handleDeselectAll = () => {
        setColumns(prevColumns => 
            prevColumns.map(col => ({ ...col, isChecked: false }))
        );
    };

    const filteredColumns = columns.filter(col => 
        col.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="fixed inset-0 z-50 pointer-events-none flex justify-end">
            <div 
                className="absolute inset-0 pointer-events-auto" 
                onClick={onClose} 
            />
            
            <div className="bg-white w-full max-w-sm h-full shadow-2xl flex flex-col transform translate-x-0 transition-transform duration-300 pointer-events-auto">
                <div className="flex justify-between items-center p-5 border-b sticky top-0 bg-white z-10">
                    <h3 className="text-xl font-semibold text-gray-800">Show / Hide Columns</h3>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700 p-1 rounded-full hover:bg-gray-100 transition">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <div className="p-4 border-b">
                    <div className="relative mb-3">
                        <input 
                            type="text" 
                            placeholder="Search..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-blue-500 focus:border-blue-500 transition"
                        />
                        <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                    </div>
                    <div className="flex justify-start space-x-3 text-sm font-medium">
                        <button 
                            onClick={handleSelectAll}
                            className="text-blue-600 hover:text-blue-700 px-3 py-1.5 rounded-lg border border-transparent hover:bg-blue-50 transition"
                        >
                            Select All
                        </button>
                        <button 
                            onClick={handleDeselectAll}
                            className="text-gray-600 hover:text-gray-700 px-3 py-1.5 rounded-lg border border-transparent hover:bg-gray-100 transition"
                        >
                            Deselect All
                        </button>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto divide-y divide-gray-100">
                    {filteredColumns.length === 0 ? (
                        <div className="p-6 text-center text-gray-500">No columns found.</div>
                    ) : (
                        filteredColumns.map((col) => (
                            <div 
                                key={col.id} 
                                className="flex justify-between items-center p-4 hover:bg-gray-50 transition cursor-pointer"
                                onClick={() => handleToggleColumn(col.id)}
                            >
                                <span className="text-sm text-gray-800">{col.name}</span>
                                <input
                                    type="checkbox"
                                    checked={col.isChecked}
                                    onChange={() => handleToggleColumn(col.id)}
                                    className="form-checkbox h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                                    onClick={(e) => e.stopPropagation()}
                                />
                            </div>
                        ))
                    )}
                </div>

                <div className="p-4 border-t bg-gray-50 sticky bottom-0 z-10">
                    <button 
                        onClick={() => { console.log('Applying Column Changes:', columns.filter(c => c.isChecked).map(c => c.name)); onClose(); }}
                        className="w-full px-4 py-2 text-white bg-green-600 rounded-lg font-medium hover:bg-green-700 transition shadow-md"
                    >
                        Apply Changes
                    </button>
                </div>
            </div>
        </div>
    );
};
// --- End: ShowHideColumnsModal ---

// --- 3. AdvancedSearchModal Component (Unchanged) ---
const AdvancedSearchModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    const [activeTab, setActiveTab] = useState('filters');
    
    // Initial state matching the required filters
    const initialFilters = [
        { columnName: 'Full Address', filterType: 'Radius Search', searchValue: '' },
        { columnName: 'Website', filterType: 'Contains', searchValue: '' },
        { columnName: 'Open Jobs', filterType: 'Is', searchValue: 0 },
        { columnName: 'Closed Jobs', filterType: 'Is', searchValue: 0 },
        { columnName: 'On Hold Jobs', filterType: 'Is', searchValue: 0 },
        { columnName: 'Cancelled Jobs', filterType: 'Contains', searchValue: 0 },
        { columnName: 'Owner', filterType: 'Contains At Least', searchValue: 'search' },
        { columnName: 'Hotlist', filterType: 'Contains At Least', searchValue: 'search' },
    ];
    
    const [filters, setFilters] = useState(initialFilters);

    const handleFilterChange = (index, field, value) => {
        const newFilters = filters.map((filter, i) => 
            i === index ? { ...filter, [field]: value } : filter
        );
        setFilters(newFilters);
    };

    const handleApplyFilters = () => {
        console.log("Applying Advanced Search Filters:", filters);
        onClose();
    };

    const handleClearFilters = () => {
        setFilters(initialFilters);
    };

    const tabClasses = (tabName) => 
        `px-4 py-2 text-sm font-medium rounded-t-lg transition duration-150 ${
            activeTab === tabName 
                ? 'bg-white text-blue-600 border-b-2 border-blue-600' 
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
        }`;

    const filterTypeOptions = {
        'Full Address': ['Radius Search'],
        'Website': ['Contains', 'Is', 'Not'],
        'Jobs': ['Is', 'Is Not', 'Is Greater Than', 'Is Less Than'],
        'Owner': ['Contains At Least', 'Is', 'Is Not'],
        'Hotlist': ['Contains At Least', 'Is', 'Is Not'],
    };

    const getFilterTypeOptions = (columnName) => {
        if (columnName.includes('Jobs')) return filterTypeOptions.Jobs;
        if (columnName === 'Owner') return filterTypeOptions.Owner;
        if (columnName === 'Hotlist') return filterTypeOptions.Hotlist;
        return filterTypeOptions[columnName] || ['Is', 'Contains'];
    }

    const renderSearchValueInput = (filter) => {
        if (filter.filterType === 'Radius Search') {
            return (
                <div className="flex flex-col justify-center">
                    <p className="text-sm text-red-600 flex items-center">
                        <Info className='w-4 h-4 mr-1'/>
                        Please contact your admin to enable Radius Search from <a href="#" className='underline ml-1'>Admin Settings</a>
                    </p>
                </div>
            );
        }
        
        if (filter.columnName === 'Owner' || filter.columnName === 'Hotlist') {
            return (
                <select
                    value={filter.searchValue}
                    onChange={(e) => handleFilterChange(filter.index, 'searchValue', e.target.value)}
                    className="border border-gray-300 rounded-lg p-2 text-sm focus:ring-blue-500 focus:border-blue-500"
                >
                    <option value="search">Search</option>
                    <option value="user1">User 1</option>
                    <option value="user2">User 2</option>
                </select>
            );
        }

        if (filter.columnName.includes('Jobs')) {
            return (
                <input
                    type="number"
                    value={filter.searchValue}
                    onChange={(e) => handleFilterChange(filter.index, 'searchValue', parseInt(e.target.value) || 0)}
                    placeholder="Enter Count"
                    min="0"
                    className="border border-gray-300 rounded-lg p-2 text-sm focus:ring-blue-500 focus:border-blue-500"
                />
            );
        }

        return (
            <input
                type="text"
                value={filter.searchValue}
                onChange={(e) => handleFilterChange(filter.index, 'searchValue', e.target.value)}
                placeholder="Enter Search Value"
                className="border border-gray-300 rounded-lg p-2 text-sm focus:ring-blue-500 focus:border-blue-500"
            />
        );
    }

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-gray-900 bg-opacity-50 flex items-start justify-center p-4 sm:p-6">
            <div className="bg-white w-full max-w-3xl rounded-xl shadow-2xl flex flex-col my-10 transform scale-100 transition-transform duration-300">
                <div className="flex justify-between items-center p-5 border-b">
                    <h3 className="text-xl font-semibold text-gray-800">Advanced Search</h3>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700 p-1 rounded-full hover:bg-gray-100 transition">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <div className="flex border-b border-gray-200 px-5 pt-3">
                    <button onClick={() => setActiveTab('filters')} className={tabClasses('filters')}>
                        Boolean Search & Filters
                    </button>
                    <button onClick={() => setActiveTab('saved')} className={tabClasses('saved')}>
                        Saved Searches
                    </button>
                    <button onClick={() => setActiveTab('notes')} className={tabClasses('notes')}>
                        Search in Notes
                    </button>
                </div>

                <div className="p-6 space-y-6">
                    {activeTab === 'filters' && (
                        <div className="space-y-6">
                            <div className="space-y-4 pt-4">
                                <h4 className="text-md font-semibold text-gray-800">Filter Search</h4>
                                <div className="grid grid-cols-3 gap-3 text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                                    <span>Select Column Name</span>
                                    <span>Select Filter Type</span>
                                    <span>Enter Your Search</span>
                                </div>

                                {filters.map((filter, index) => (
                                    <div key={index} className="grid grid-cols-3 gap-3 items-center">
                                        <div className='py-2 text-sm text-gray-800 font-medium border border-gray-300 rounded-lg px-2 bg-gray-50 truncate'>
                                            {filter.columnName}
                                        </div>
                                        
                                        <select
                                            value={filter.filterType}
                                            onChange={(e) => handleFilterChange(index, 'filterType', e.target.value)}
                                            className="border border-gray-300 rounded-lg p-2 text-sm focus:ring-blue-500 focus:border-blue-500"
                                            disabled={filter.columnName === 'Full Address'}
                                        >
                                            {getFilterTypeOptions(filter.columnName).map(type => (
                                                <option key={type} value={type}>{type}</option>
                                            ))}
                                        </select>
                                        
                                        {renderSearchValueInput({ ...filter, index })}
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-3 pt-4 border-t border-gray-200">
                                <h4 className="text-md font-semibold text-gray-800">Boolean Search</h4>
                                <p className="text-sm text-gray-500">
                                    Example: Project: Mansfield, MBA, Paris, OR Berlin, NOT Mining
                                </p>
                                <textarea
                                    rows="3"
                                    placeholder="Hit 'Enter' To Separate, Use 'OR' & 'NOT' Between Values To Apply Boolean Operations"
                                    className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:ring-blue-500 focus:border-blue-500 resize-none"
                                />
                                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center">
                                    <Video className="w-4 h-4 mr-1" /> Click Here To Watch A Video On How This Works
                                </button>
                            </div>
                        </div>
                    )}
                    {activeTab !== 'filters' && (
                        <div className='flex justify-center items-center h-40 text-gray-500'>
                            Content for "{activeTab === 'saved' ? 'Saved Searches' : 'Search in Notes'}" goes here.
                        </div>
                    )}
                </div>

                <div className="flex justify-between items-center p-4 border-t bg-gray-50 rounded-b-xl">
                    <button onClick={onClose} className="px-5 py-2 text-gray-700 bg-gray-200 rounded-lg font-medium hover:bg-gray-300 transition">
                        Close
                    </button>
                    <div className="space-x-3">
                        <button onClick={() => { handleApplyFilters(); console.log('Filters Saved'); }} className="px-5 py-2 text-white bg-blue-600 rounded-lg font-medium hover:bg-blue-700 transition shadow-md">
                            Apply Filter & Save Search
                        </button>
                        <button onClick={handleClearFilters} className="px-5 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg font-medium hover:bg-gray-100 transition">
                            Clear Filters
                        </button>
                        <button onClick={handleApplyFilters} className="px-5 py-2 text-white bg-green-600 rounded-lg font-medium hover:bg-green-700 transition shadow-md">
                            Apply Filters
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
// --- End: AdvancedSearchModal ---

// --- 4. AddCompanyFormModal Component (Unchanged for brevity, truncated) ---
const AddCompanyFormModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;
    const [formData, setFormData] = useState({
      companyName: '', industry: '', website: '', locality: '', city: '', state: '',
      country: '', postalCode: '', fullAddress: '', aboutCompany: '', title: '',
      email: '', phone: '', facebookUrl: '', twitterUrl: '', linkedinUrl: '',
      xingUrl: '', stage: 'Lead', linkedinCompanyId: '', monsterBoardCompanyId: '',
      indeedOptedOut: 'No',
    });
    const handleChange = (e) => {
      const { name, value, type, checked } = e.target;
      setFormData(prev => ({ 
        ...prev, 
        [name]: type === 'checkbox' ? (checked ? 'Yes' : 'No') : value 
      }));
    };
    const handleSubmit = (e) => {
      e.preventDefault();
      console.log("Submitting Company Data:", formData);
      onClose();
    };
  
    return (
      <div className="fixed inset-0 z-50 overflow-y-auto bg-gray-900 bg-opacity-50 flex justify-end">
        <div className="bg-white w-full max-w-xl h-full shadow-2xl flex flex-col transform translate-x-0 transition-transform duration-300">
          <div className="flex justify-between items-center p-5 border-b sticky top-0 bg-white z-10">
            <h3 className="text-xl font-semibold text-gray-800">Add Company</h3>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700 p-1 rounded-full hover:bg-gray-100 transition">
              <X className="w-6 h-6" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="border border-gray-200 rounded-xl p-4 bg-gray-50">
                <div className="flex items-center text-blue-600 font-semibold mb-3">
                  <Briefcase className="w-5 h-5 mr-2" /> Company Details <ChevronDown className="w-4 h-4 ml-auto" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <InputField label="Company Name" name="companyName" placeholder="Enter Company Name" hint="(Used To Check/Merge Duplicates)" required value={formData.companyName} onChange={handleChange} />
                  <InputField label="Industry" name="industry" placeholder="Select Industry" value={formData.industry} onChange={handleChange} />
                  <InputField label="Website" name="website" placeholder="www.example.com" hint="(Used To Check/Merge Duplicates)" value={formData.website} onChange={handleChange} />
                  <InputField label="Locality" name="locality" placeholder="Search or Enter Locality" value={formData.locality} onChange={handleChange} />
                  <InputField label="City" name="city" placeholder="Search or Enter City" value={formData.city} onChange={handleChange} />
                  <InputField label="State" name="state" placeholder="Search or Enter State" value={formData.state} onChange={handleChange} />
                  <InputField label="Country" name="country" placeholder="Search or Enter Country" value={formData.country} onChange={handleChange} />
                  <InputField label="Postal Code" name="postalCode" placeholder="Search or Enter Postal Code" value={formData.postalCode} onChange={handleChange} />
                  <InputField label="Full Address" name="fullAddress" placeholder="Street Address" fullWidth value={formData.fullAddress} onChange={handleChange} />
                  <div className="col-span-2 flex flex-col">
                    <label className="text-sm font-medium text-gray-700 mb-1">About Company</label>
                    <textarea name="aboutCompany" rows="3" placeholder="Add a detailed description..." value={formData.aboutCompany} onChange={handleChange} className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-blue-500 focus:border-blue-500 transition resize-none" />
                  </div>
                </div>
              </div>
              <div className="border border-gray-200 rounded-xl p-4 bg-gray-50">
                <div className="flex items-center text-blue-600 font-semibold mb-3">
                  <User className="w-5 h-5 mr-2" /> Primary Contact Details <ChevronDown className="w-4 h-4 ml-auto" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <InputField label="Title" name="title" placeholder="HR Manager" value={formData.title} onChange={handleChange} />
                  <InputField label="Email" name="email" placeholder="ryan@bmw.com" value={formData.email} onChange={handleChange} />
                  <InputField label="Phone" name="phone" placeholder="+1-202-555-0194" value={formData.phone} onChange={handleChange} />
                  <InputField label="Facebook Profile URL" name="facebookUrl" placeholder="www.facebook.com/ryan.cooper" value={formData.facebookUrl} onChange={handleChange} />
                  <InputField label="Twitter Profile URL" name="twitterUrl" placeholder="www.twitter.com/ryancooper" value={formData.twitterUrl} onChange={handleChange} />
                  <InputField label="LinkedIn Profile URL" name="linkedinUrl" placeholder="www.linkedin.com/ryancooper" value={formData.linkedinUrl} onChange={handleChange} />
                  <InputField label="Xing Profile URL" name="xingUrl" placeholder="www.xing.com/ryancooper" value={formData.xingUrl} onChange={handleChange} />
                  <div className="flex flex-col">
                      <label className="text-sm font-medium text-gray-700 mb-1 flex items-center">Stage</label>
                      <select name="stage" value={formData.stage} onChange={handleChange} className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-blue-500 focus:border-blue-500 transition">
                          <option value="Lead">Lead</option>
                          <option value="Prospect">Prospect</option>
                          <option value="Customer">Customer</option>
                      </select>
                  </div>
                </div>
              </div>
              <div className="border border-gray-200 rounded-xl p-4 bg-gray-50">
                <div className="flex items-center text-blue-600 font-semibold mb-3">
                  <Globe className="w-5 h-5 mr-2" /> Job Board Integration <ChevronDown className="w-4 h-4 ml-auto" />
                </div>
                <div className="my-4 p-3 bg-white border border-gray-200 rounded-lg">
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Select Existing Contacts</label>
                  <div className="relative">
                    <input type="text" placeholder="Search by Name or Email" className="w-full border border-gray-300 rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-blue-500 focus:border-blue-500 transition"/>
                    <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <InputField label="LinkedIn Company ID" name="linkedinCompanyId" placeholder="Enter LinkedIn Company ID" hint="(Optional for posting on Organic Job Boards)" value={formData.linkedinCompanyId} onChange={handleChange} />
                  <InputField label="Monster Board Company ID" name="monsterBoardCompanyId" placeholder="Enter Monster Board Company ID" hint="(Optional for posting on Organic Job Boards)" value={formData.monsterBoardCompanyId} onChange={handleChange} />
                  <div className="col-span-1 flex flex-col">
                    <label className="text-sm font-medium text-gray-700 mb-2">Indeed Opted Out</label>
                    <div className="flex space-x-4">
                      <label className="flex items-center text-sm">
                        <input type="radio" name="indeedOptedOut" value="No" checked={formData.indeedOptedOut === 'No'} onChange={handleChange} className="form-radio text-blue-600 h-4 w-4"/>
                        <span className="ml-2 text-gray-700">No</span>
                      </label>
                      <label className="flex items-center text-sm">
                        <input type="radio" name="indeedOptedOut" value="Yes" checked={formData.indeedOptedOut === 'Yes'} onChange={handleChange} className="form-radio text-blue-600 h-4 w-4"/>
                        <span className="ml-2 text-gray-700">Yes</span>
                      </label>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">(Optional for posting on Organic Job Boards)</p>
                  </div>
                </div>
              </div>
            </form>
          </div>
          <div className="flex justify-end space-x-3 p-4 border-t sticky bottom-0 bg-white">
            <button onClick={onClose} className="px-5 py-2 text-gray-700 bg-gray-200 rounded-lg font-medium hover:bg-gray-300 transition">Close</button>
            <button onClick={handleSubmit} type="submit" className="px-5 py-2 text-white bg-green-600 rounded-lg font-medium hover:bg-green-700 transition shadow-md">Submit</button>
          </div>
        </div>
      </div>
    );
};
// --- End: AddCompanyFormModal ---

// --- 5. Main Page Component ---
const CompaniesListPage = () => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModal] = useState(false);
  const [isShowHideModalOpen, setIsShowHideModalOpen] = useState(false);

  // UPDATED: Define the actions for the "General Action 1" button
  const generalActions = [
    { name: 'Set Default', icon: Settings },
    { name: 'Change Type', icon: Briefcase },
    // Added 'Export All Form Fields' action
    { name: 'Export All Form Fields', icon: Share2 },
  ];


  const companies = [{
    id: 1, name: 'Dunder Mifflin', locality: 'San Francisco', industry: 'Business Supplies and Equipment',
    fullAddress: '705 Parnassus Ave San Francisco CA 94143', website: 'recruitcrm.io', openJobs: 1, closedJobs: 0,
    cancelledJobs: 0, owner: 'MOHD SHADAB', hotlab: 'Yes',
  }];

  const tableHeaders = [
    { key: 'name', label: 'COMPANY NAME' }, { key: 'industry', label: 'INDUSTRY' }, 
    { key: 'fullAddress', label: 'FULL ADDRESS' }, { key: 'website', label: 'WEBSITE' }, 
    { key: 'openJobs', label: 'OPEN JOBS' }, { key: 'closedJobs', label: 'CLOSED JOBS' }, 
    { key: 'onHoldJobs', label: 'ON HOLD JOBS' }, { key: 'cancelledJobs', label: 'CANCELLED JOBS' }, 
    { key: 'owner', label: 'OWNER' }, { key: 'hotlab', label: 'HOTLAB' }, 
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 font-sans p-4">
      
      {/* Secondary Action Bar (Companies List Title and Actions) */}
      <div className="bg-white p-4 rounded-xl shadow-md mb-4 flex justify-between items-center">
        <h2 className="text-lg font-semibold text-gray-700">Companies List - Page 1</h2>
        <div className="flex space-x-2 text-sm font-medium">
          <button 
            className="flex items-center bg-green-600 text-white px-3 py-2 rounded-xl hover:bg-green-700 transition shadow-md"
            onClick={() => setIsAddModalOpen(true)} // Open Add Company modal
          >
            <Plus className="w-4 h-4 mr-1" /> Add Company
          </button>
          
          <button 
            className="flex items-center bg-white text-gray-700 border border-gray-300 px-3 py-2 rounded-xl hover:bg-gray-100 transition shadow-sm"
            onClick={() => setIsSearchModal(true)} // Open Advanced Search modal
          >
            Advanced Search
            <ChevronDown className="w-4 h-4 ml-1" />
          </button>

          {/* General Action 1: Dropdown Menu (Now includes Export All Form Fields) */}
          <ActionMenuDropdown 
            buttonTitle="General Action 1" 
            icon={Pencil} 
            actions={generalActions}
          />

          {/* General Action 2 button REMOVED */}

          {/* Column Management Button (Settings icon) */}
          <button 
            className="flex items-center bg-white text-gray-700 border border-gray-300 p-2 rounded-xl hover:bg-gray-100 transition shadow-sm"
            title="Show/Hide Columns"
            onClick={() => setIsShowHideModalOpen(true)}
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* --- Companies Table Section --- */}
      <div className="bg-white rounded-xl shadow-md overflow-x-auto flex-1">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50 sticky top-0">
            <tr>
              {tableHeaders.map((header) => (
                <th key={header.key} className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                  {header.label}
                  {['industry', 'fullAddress', 'website'].includes(header.key) && (<span className="text-blue-500 ml-1">F</span>)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {companies.map((company) => (
              <tr key={company.id} className="hover:bg-blue-50 transition duration-150">
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-200 text-blue-800 flex items-center justify-center font-bold text-xs mr-3">DM</div>
                    <div>
                      <div className="text-gray-900 font-semibold">{company.name}</div>
                      <div className="text-gray-500 text-xs">{company.locality}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{company.industry}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 max-w-xs truncate">{company.fullAddress}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 hover:text-blue-800 cursor-pointer">{company.website}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium text-center">{company.openJobs}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium text-center">{company.closedJobs}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium text-center">0</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium text-center">{company.cancelledJobs}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{company.owner}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">{company.hotlab}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* --- Footer and Pagination Section --- */}
      <div className="bg-white p-4 rounded-xl shadow-md mt-4 flex justify-between items-center text-sm border-t border-gray-100">
        <div className="text-gray-600">Showing 1 records from 1 to 1 of 1 records</div>
        <div className="flex items-center space-x-3">
          <button className="p-2 border border-gray-300 rounded-lg text-gray-400 bg-gray-100 cursor-not-allowed" disabled>&lt;</button>
          <button className="px-3 py-1 border border-blue-600 rounded-lg text-blue-600 font-semibold bg-blue-50">1</button>
          <button className="p-2 border border-gray-300 rounded-lg text-gray-400 cursor-not-allowed" disabled>&gt;</button>
          <div className="flex items-center space-x-2">
            <span className="text-gray-600">Go To Page:</span>
            <input type="number" defaultValue="1" min="1" max="1" className="w-16 border border-gray-300 rounded-lg p-1.5 text-center text-sm focus:ring-blue-500"/>
            <button className="bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 transition font-medium">GO</button>
          </div>
        </div>
      </div>
      
      {/* Modals Render */}
      <AddCompanyFormModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
      />
      <AdvancedSearchModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModal(false)}
      />
      <ShowHideColumnsModal
        isOpen={isShowHideModalOpen}
        onClose={() => setIsShowHideModalOpen(false)}
      />
    </div>
  );
};

export default CompaniesListPage;
