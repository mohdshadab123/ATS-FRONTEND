// import React, { useState } from "react";
// import {
//   Search,
//   HelpCircle,
//   Mail,
//   Bell,
//   User,
//   Plus,
//   Crown,
//   MonitorSmartphone,
//   X,
//   ChevronDown,
//   UserPlus,
//   Briefcase,
//   Phone,
//   FolderOpen,
//   DollarSign,
//   ClipboardList,
//   FileText,
//   Calendar,
//   PhoneCall,
//   Check,
//   Layers,
//   Mic,
//   MailOpen,
//   Settings,
//   Gauge,
//   ExternalLink,
//   LogOut,
//   SlidersHorizontal,
//   Link,
//   BookOpen,
//   Video,
//   Download,
// } from "lucide-react";

// // --- Dropdown Item Component (Reused) ---
// const DropdownItem = ({ icon: Icon, label, className = '' }) => (
//     <a href="#" className={`flex items-center px-4 py-2 hover:bg-gray-100 transition-colors ${className}`}>
//         <Icon className="w-4 h-4 text-gray-500 mr-3" />
//         <span className="text-sm font-medium text-gray-700">{label}</span>
//     </a>
// );

// // --- Profile Dropdown Component ---
// const ProfileDropdown = ({ open }) => {
//     if (!open) return null;

//     const user = {
//         name: "MOHD SHADAB",
//         email: "mohshadab@example.com",
//     };

//     return (
//         <div className="absolute top-12 right-0 w-72 bg-white rounded-xl shadow-2xl border border-gray-100 flex flex-col z-40 origin-top-right animate-in fade-in zoom-in-95 duration-200">

//             {/* User Info Header */}
//             <div className="p-4 border-b">
//                 <p className="text-lg font-bold text-gray-800">{user.name}</p>
//                 <p className="text-sm text-blue-600 truncate">{user.email}</p>
//             </div>

//             {/* Main Profile Links */}
//             <div className="py-2 border-b">
//                 <DropdownItem icon={User} label="Profile" />
//                 <DropdownItem icon={SlidersHorizontal} label="Email Settings" />
//                 <DropdownItem icon={Calendar} label="Calendar Settings" />
//             </div>

//             {/* Meeting Links */}
//             <div className="py-2 border-b">
//                 <DropdownItem icon={Calendar} label="Meeting Integration" />
//                 <DropdownItem icon={Calendar} label="Meeting Scheduler" />
//             </div>

//             {/* Integrations & Extensions */}
//             <div className="py-2 border-b">
//                 <DropdownItem icon={Link} label="LinkedIn Integration" />
//                 <div className="px-4 py-2 text-xs font-semibold uppercase text-gray-500 mt-1 mb-1">
//                     Help & Support
//                 </div>
//                 <DropdownItem icon={BookOpen} label="Help Articles" />
//                 <DropdownItem icon={Video} label="Help Videos" />
//                 <DropdownItem icon={Download} label="Install Chrome Extension" />
//             </div>

//             {/* Sign Out */}
//             <div className="py-2">
//                 <DropdownItem
//                     icon={LogOut}
//                     label="Sign Out"
//                     className="text-red-600 hover:text-red-700 hover:bg-red-50"
//                 />
//             </div>
//         </div>
//     );
// };


// // --- Add Record Dropdown Component ---
// const AddRecordDropdown = ({ open }) => {
//     if (!open) return null;

//     const records = [
//         { label: "Candidate", icon: UserPlus },
//         { label: "Company", icon: Briefcase },
//         { label: "Contact", icon: Phone },
//         { label: "Job", icon: FolderOpen },
//         { label: "Deal", icon: DollarSign },
//     ];

//     const activities = [
//         { label: "Task", icon: ClipboardList },
//         { label: "Resume Partner", icon: FileText },
//         { label: "Meeting", icon: Calendar },
//         { label: "Call Log", icon: PhoneCall },
//     ];

//     return (
//         <div className="absolute top-12 right-0 w-64 bg-white rounded-lg shadow-2xl border border-gray-100 py-2 z-40 origin-top-right animate-in fade-in zoom-in-95 duration-200">

//             <div className="px-4 py-2 text-xs font-semibold uppercase text-gray-500">
//                 Add Records
//             </div>
//             {records.map((item) => (
//                 <DropdownItem key={item.label} label={item.label} icon={item.icon} />
//             ))}

//             <div className="border-t border-gray-100 my-2"></div>

//             <div className="px-4 py-2 text-xs font-semibold uppercase text-gray-500">
//                 Add Activities
//             </div>
//             {activities.map((item) => (
//                 <DropdownItem key={item.label} label={item.label} icon={item.icon} />
//             ))}
//         </div>
//     );
// };


// // --- Notification Dropdown Component ---
// const NotificationDropdown = ({ open }) => {
//     if (!open) return null;

//     const [activeTab, setActiveTab] = useState('All');

//     const bellIcon = (
//         <svg viewBox="0 0 24 24" fill="none" className="w-12 h-12 text-gray-300 mx-auto mb-4" xmlns="http://www.w3.org/2000/svg">
//             <path d="M12 2C10.9 2 10 2.9 10 4V6.17C7.69 6.88 6 9 6 11.5V17L4 19V20H20V19L18 17V11.5C18 9 16.31 6.88 14 6.17V4C14 2.9 13.1 2 12 2ZM12 22C13.1 22 14 21.1 14 20H10C10 21.1 10.9 22 12 22Z" fill="currentColor"/>
//         </svg>
//     );

//     return (
//         <div className="absolute top-12 right-0 w-80 bg-white rounded-xl shadow-2xl border border-gray-100 flex flex-col z-40 origin-top-right animate-in fade-in zoom-in-95 duration-200">

//             {/* Header */}
//             <div className="p-4 flex justify-between items-center border-b">
//                 <h3 className="text-lg font-bold text-gray-800">Notifications</h3>
//                 <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
//                     Mark all as read
//                 </button>
//             </div>

//             {/* Tabs */}
//             <div className="flex border-b text-sm font-medium">
//                 {['All', 'Unread', 'Mentions'].map(tab => (
//                     <button
//                         key={tab}
//                         className={`py-2 px-4 transition-colors ${
//                             activeTab === tab
//                                 ? 'text-blue-600 border-b-2 border-blue-600'
//                                 : 'text-gray-500 hover:text-gray-700'
//                         }`}
//                         onClick={() => setActiveTab(tab)}
//                     >
//                         {tab}
//                     </button>
//                 ))}
//             </div>

//             {/* Content Area */}
//             <div className="p-6 h-72 overflow-y-auto flex flex-col justify-center items-center text-center">
//                 {bellIcon}
//                 <p className="text-lg font-semibold text-gray-700">No Unread Notifications</p>
//                 <p className="text-sm text-gray-500 mt-2 max-w-xs">
//                     Stay tuned! All notifications have been read. Check back later for updates.
//                 </p>
//             </div>
//         </div>
//     );
// };


// // --- Book a Demo Modal Component ---
// const BookDemoModal = ({ open, onClose }) => {
//   if (!open) return null;

//   const regionOptions = [
//     { value: "na", label: "North America" },
//     { value: "eu", label: "Europe" },
//     { value: "apac", label: "APAC" },
//     { value: "latam", label: "LATAM" },
//     { value: "other", label: "Other" },
//   ];

//   const languageOptions = [
//     { value: "en", label: "English" },
//     { value: "es", label: "Spanish" },
//     { value: "fr", label: "French" },
//     { value: "de", label: "German" },
//   ];

//   return (
//     <div className="fixed inset-0 bg-gray-900 bg-opacity-70 flex items-center justify-center p-4 z-50 transition-opacity duration-300">
//       <div className="bg-white rounded-xl shadow-2xl w-full max-w-5xl h-auto max-h-[90vh] overflow-hidden flex animate-in fade-in zoom-in duration-300">

//         {/* Left Section: Details & Photo */}
//         <div className="hidden lg:block w-2/5 bg-gray-50 p-10 border-r flex flex-col justify-center">

//             {/* Logo/Photo placeholder (Based on screenshot) */}
//             <div className="mb-8">
//                 {/* Simplified SVG for the Recruit CRM logo style */}
//                 <svg viewBox="0 0 24 24" className="w-12 h-12 text-blue-600" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
//                     <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm-1.8 17.5l-4.7-4.7c-.3-.3-.3-.78 0-1.08l1.08-1.08c.3-.3.78-.3 1.08 0l3.08 3.08 6.5-6.5c.3-.3.78-.3 1.08 0l1.08 1.08c.3.3.3.78 0 1.08l-7.58 7.58c-.3.3-.78.3-1.08 0z" fill="url(#gradient-0)" />
//                     <defs>
//                         <linearGradient id="gradient-0" x1="0%" y1="0%" x2="100%" y2="100%">
//                             <stop offset="0%" style={{stopColor: '#3B82F6', stopOpacity: 1}} />
//                             <stop offset="100%" style={{stopColor: '#10B981', stopOpacity: 1}} />
//                         </linearGradient>
//                     </defs>
//                 </svg>
//                 <h3 className="text-3xl font-extrabold text-gray-900 mt-2">recruit crm</h3>
//             </div>

//             {/* Entity/Feature Information (Based on screenshot) */}
//             <h4 className="text-2xl font-semibold text-gray-800 mb-4">
//                 See Recruit CRM in action - personalized just for you
//             </h4>
//             <p className="text-gray-600 mb-6 text-sm leading-relaxed">
//                 Get a live, personalized walkthrough of Recruit CRM and experience how you can transform your entire recruitment & business workflow with us.
//             </p>

//             <p className="text-lg font-bold text-gray-800 mb-3">During the session, you'll:</p>
//             <ul className="space-y-3 text-sm text-gray-600">
//                 <li className="flex items-start">
//                     <span className="text-blue-500 mr-3 text-lg">•</span>
//                     Get a tailored walkthrough based on your agency's needs
//                 </li>
//                 <li className="flex items-start">
//                     <span className="text-blue-500 mr-3 text-lg">•</span>
//                     See key features in action, like workflow automation, advanced analytics, candidate tracking, automated outreach, and more
//                 </li>
//                 <li className="flex items-start">
//                     <span className="text-blue-500 mr-3 text-lg">•</span>
//                     Have time to ask questions and discuss your challenges
//                 </li>
//             </ul>
//         </div>

//         {/* Right Section: Form */}
//         <div className="w-full lg:w-3/5 p-8 md:p-10 flex flex-col overflow-y-auto">

//             {/* Close Button */}
//             <button
//                 onClick={onClose}
//                 className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 p-2 transition-colors rounded-full hover:bg-gray-100"
//                 aria-label="Close Demo Booking"
//             >
//                 <X className="w-6 h-6" />
//             </button>

//             <h2 className="text-xl font-bold text-gray-800 mb-6 lg:hidden">Book a Demo</h2>

//             {/* Form Fields */}
//             <form className="space-y-6">
//                 <div className="flex flex-col sm:flex-row gap-4">
//                     <div className="flex-1">
//                         <label className="block text-sm font-medium text-gray-700 mb-1">First name *</label>
//                         <input type="text" className="w-full p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" />
//                     </div>
//                     <div className="flex-1">
//                         <label className="block text-sm font-medium text-gray-700 mb-1">Last name *</label>
//                         <input type="text" className="w-full p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" />
//                     </div>
//                 </div>

//                 <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
//                     <input type="email" className="w-full p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" />
//                 </div>

//                 <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">Number of ATS/CRM Users?</label>
//                     <div className="space-y-2">
//                         {['1-3', '4-9', '10-25', '26-99', '100+'].map((range) => (
//                             <div key={range} className="flex items-center">
//                                 <input id={`users-${range}`} name="users" type="radio" className="h-4 w-4 text-blue-600 border-gray-300" />
//                                 <label htmlFor={`users-${range}`} className="ml-2 block text-sm text-gray-700">
//                                     {range}
//                                 </label>
//                             </div>
//                         ))}
//                     </div>
//                 </div>

//                 <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">Region/Continent: Where Most of Your Users are Located?</label>
//                     <div className="relative">
//                         <select className="w-full p-2 appearance-none border border-gray-300 bg-white rounded-lg focus:ring-blue-500 focus:border-blue-500">
//                             <option value="">Select...</option>
//                             {regionOptions.map((opt) => (
//                                 <option key={opt.value} value={opt.value}>{opt.label}</option>
//                             ))}
//                         </select>
//                         <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
//                     </div>
//                 </div>

//                 <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">Demo Language Preference</label>
//                     <div className="relative">
//                         <select className="w-full p-2 appearance-none border border-gray-300 bg-white rounded-lg focus:ring-blue-500 focus:border-blue-500">
//                             <option value="">Select...</option>
//                             {languageOptions.map((opt) => (
//                                 <option key={opt.value} value={opt.value}>{opt.label}</option>
//                             ))}
//                         </select>
//                         <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
//                     </div>
//                 </div>
//             </form>

//             {/* Action Button */}
//             <div className="mt-8">
//                 <button
//                     className="w-full flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors"
//                 >
//                     Choose A Time
//                 </button>
//             </div>
//             <p className="text-xs text-gray-400 text-center mt-4">
//                 Just fill out this form and choose a timeslot with our team.
//             </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// // --- Upgrade/Plans & Billing Modal Component ---
// const PlanFeature = ({ icon: Icon, text }) => (
//     <li className="flex items-start text-sm text-gray-600 mb-3">
//         <Icon className="w-4 h-4 text-green-500 mt-1 mr-2 flex-shrink-0" />
//         {text}
//     </li>
// );

// const PlanCard = ({ plan }) => {
//     const isPopular = plan.tag === "Most Popular";
//     const isBestValue = plan.tag === "Best Value";

//     return (
//         <div className={`relative flex flex-col p-6 border rounded-xl shadow-lg transition-all duration-300 ${isPopular ? 'border-blue-500 ring-2 ring-blue-500' : isBestValue ? 'border-purple-500 ring-2 ring-purple-500' : 'border-gray-200 hover:shadow-xl'}`}>

//             {/* Tag */}
//             {plan.tag && (
//                 <span className={`absolute -top-3 right-4 px-3 py-1 text-xs font-bold uppercase rounded-full shadow-md ${
//                     isPopular ? 'bg-blue-500 text-white' : isBestValue ? 'bg-purple-500 text-white' : 'bg-green-500 text-white'
//                 }`}>
//                     {plan.tag}
//                 </span>
//             )}

//             {/* Header */}
//             <h3 className={`text-2xl font-bold ${isPopular ? 'text-blue-600' : isBestValue ? 'text-purple-600' : 'text-gray-800'} mb-1`}>
//                 {plan.name}
//             </h3>
//             <p className="text-sm text-gray-500 mb-6 h-10">{plan.description}</p>

//             {/* Price */}
//             <div className="flex items-baseline mb-4">
//                 <span className="text-4xl font-extrabold text-gray-900">
//                     ₹{plan.price}
//                 </span>
//                 <span className="ml-1 text-base font-medium text-gray-500">
//                     per user / per month
//                 </span>
//             </div>

//             {/* Select Button */}
//             <button
//                 className={`w-full flex items-center justify-center font-semibold py-3 rounded-lg transition-colors mb-6 ${
//                     isPopular ? 'bg-blue-600 hover:bg-blue-700 text-white' : isBestValue ? 'bg-purple-600 hover:bg-purple-700 text-white' : 'bg-green-500 hover:bg-green-600 text-white'
//                 }`}
//             >
//                 Select Plan
//             </button>

//             {/* Features List */}
//             <ul className="space-y-3 flex-grow">
//                 {plan.features.map((feature, index) => (
//                     <PlanFeature key={index} icon={Check} text={feature} />
//                 ))}
//             </ul>
//         </div>
//     );
// };

// const UpgradeModal = ({ open, onClose }) => {
//     if (!open) return null;

//     const [isAnnual, setIsAnnual] = useState(true);

//     const plansData = [
//         {
//             name: "Pro",
//             tag: null,
//             description: "Ideal For Professionals Starting Out",
//             price: isAnnual ? "2500" : "3200", // Adjusted for monthly/annual logic
//             features: [
//                 "Unlimited Open Jobs",
//                 "Job Board Posting",
//                 "Phone Calling & Recording",
//                 "Unlimited Bulk Emails",
//                 "Fully Integrated Mailbox",
//             ],
//         },
//         {
//             name: "Business",
//             tag: "Most Popular",
//             description: "Ideal For Established Firms Looking To Scale",
//             price: isAnnual ? "3500" : "4500", // Adjusted for monthly/annual logic
//             features: [
//                 "Everything in Team Plan",
//                 "API Access",
//                 "Custom Roles & Access Control Rules",
//                 "Resume/CV formatting",
//                 "100 Custom Fields For Each Entity",
//             ],
//         },
//         {
//             name: "Enterprise",
//             tag: "Best Value",
//             description: "Tailored for firms wanting a powerful and complete solution",
//             price: isAnnual ? "8333" : "9999", // Adjusted for monthly/annual logic
//             features: [
//                 "Everything in Business Plan",
//                 "Included Add Ons",
//                 "Advanced Analytics",
//                 "Calling Credits (worth ₹1000/User/Month)",
//                 "Data Enrichment (500 Credits/User/Month)",
//                 "Data Enrichment (500 Credits/User/Month)",
//             ],
//         },
//     ];

//     return (
//         <div className="fixed inset-0 bg-gray-900 bg-opacity-70 flex items-center justify-center p-4 z-50 transition-opacity duration-300">
//             <div className="bg-white rounded-xl shadow-2xl w-full max-w-7xl h-[95vh] overflow-hidden flex flex-col animate-in fade-in zoom-in duration-300">

//                 {/* Header and Close Button */}
//                 <div className="p-4 border-b flex justify-between items-center relative">
//                     <h2 className="text-xl font-bold text-gray-800">Plans And Billing</h2>
//                     <button
//                         onClick={onClose}
//                         className="text-gray-500 hover:text-gray-800 p-2 transition-colors rounded-full hover:bg-gray-100"
//                         aria-label="Close Plans and Billing"
//                     >
//                         <X className="w-6 h-6" />
//                     </button>
//                 </div>

//                 <div className="flex-grow flex overflow-hidden">
//                     {/* Left Sidebar Menu */}
//                     <div className="w-64 bg-gray-50 border-r p-6 hidden md:block">
//                         <div className="space-y-2 text-sm font-medium">
//                             <p className="text-xs text-gray-500 uppercase mb-3">Admin Settings</p>
//                             <a href="#" className="block p-2 rounded-lg text-gray-700 hover:bg-gray-200">View Current Plan</a>
//                             <a href="#" className="block p-2 rounded-lg text-gray-700 hover:bg-gray-200">Invoice History</a>
//                             <a href="#" className="block p-2 rounded-lg text-gray-700 hover:bg-gray-200">Payment Method(s)</a>
//                             <a href="#" className="block p-2 rounded-lg text-gray-700 hover:bg-gray-200">Billing Information</a>
//                             <a href="#" className="block p-2 rounded-lg bg-blue-100 text-blue-700 font-semibold">Plans</a>
//                         </div>
//                     </div>

//                     {/* Right Content Area */}
//                     <div className="flex-grow p-6 md:p-10 overflow-y-auto">

//                         {/* Tab Navigation for Plan Selection Steps */}
//                         <div className="flex justify-between items-center mb-10">
//                             <div className="flex space-x-8 text-center text-sm">
//                                 <div className="text-blue-600 font-semibold border-b-2 border-blue-600 pb-2">
//                                     <Layers className="w-5 h-5 mx-auto mb-1 text-blue-500"/> Choose Your Plan
//                                 </div>
//                                 <div className="text-gray-400 pb-2">
//                                     <Settings className="w-5 h-5 mx-auto mb-1"/> Customize Your Plan
//                                 </div>
//                                 <div className="text-gray-400 pb-2">
//                                     <Check className="w-5 h-5 mx-auto mb-1"/> Checkout
//                                 </div>
//                             </div>

//                             {/* Monthly/Annual Toggle */}
//                             <div className="flex items-center bg-gray-200 p-1 rounded-full relative">
//                                 <button
//                                     className={`px-4 py-1 text-sm font-semibold rounded-full transition-all ${isAnnual ? 'bg-white text-gray-700 shadow' : 'text-gray-600'}`}
//                                     onClick={() => setIsAnnual(false)}
//                                 >
//                                     MONTHLY
//                                 </button>
//                                 <button
//                                     className={`px-4 py-1 text-sm font-semibold rounded-full transition-all ${isAnnual ? 'bg-white text-gray-700 shadow' : 'text-gray-600'}`}
//                                     onClick={() => setIsAnnual(true)}
//                                 >
//                                     ANNUAL
//                                 </button>
//                                 {isAnnual && <span className="absolute right-0 top-0 mr-1 mt-1 px-2 py-0.5 text-xs font-bold text-green-700 bg-green-100 rounded-lg">Save up to 20%</span>}
//                             </div>
//                         </div>

//                         {/* Plan Cards Grid */}
//                         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//                             {plansData.map((plan) => (
//                                 <PlanCard key={plan.name} plan={plan} />
//                             ))}
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };


// // --- Email Connect Modal Component ---
// const PlayIcon = (props) => (
//     <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
//         <path d="M8 5v14l11-7z" />
//     </svg>
// );

// const GmailIcon = () => (
//     <svg viewBox="0 0 24 24" className="w-12 h-12 text-red-600" fill="none" xmlns="http://www.w3.org/2000/svg">
//         <path d="M22 6.91891L13.3887 13.9181C12.759 14.4239 12 14.7171 12 14.7171C12 14.7171 11.241 14.4239 10.6113 13.9181L2 6.91891V17.0001C2 18.1047 2.89543 19.0001 4 19.0001H20C21.1046 19.0001 22 18.1047 22 17.0001V6.91891Z" fill="#EA4335"/>
//         <path d="M12.0298 12.784L22 4V6.91891L13.3887 13.9181C12.759 14.4239 12 14.7171 12 14.7171C12 14.7171 11.241 14.4239 10.6113 13.9181L2 6.91891V4L12.0298 12.784Z" fill="#C5221F"/>
//         <path d="M22 6.91891L13.3887 13.9181C12.759 14.4239 12 14.7171 12 14.7171C12 14.7171 11.241 14.4239 10.6113 13.9181L2 6.91891V4L12.0298 12.784Z" fill="#FFFFFF" opacity="0.2"/>
//     </svg>
// )

// const EmailConnectModal = ({ open, onClose }) => {
//     if (!open) return null;

//     const benefits = [
//         "You will never have to juggle between your Email Client, CRM, & ATS.",
//         "Emails from candidates & contacts in your database will be automatically tagged to them.",
//         "Create & Update candidates by parsing resumes you receive on email.",
//         "Get a notification when someone opens an email you sent them.",
//         "Recruit CRM will sync your emails every couple hours to fetch new messages.",
//         "You always have your email settings at any point and we will delete all unrelated emails.",
//     ];

//     return (
//         <div className="fixed inset-0 bg-gray-900 bg-opacity-70 flex items-center justify-center p-4 z-50 transition-opacity duration-300">
//             <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl h-auto max-h-[90vh] overflow-hidden flex flex-col animate-in fade-in zoom-in duration-300">

//                 {/* Header and Close Button */}
//                 <div className="p-5 border-b flex justify-between items-center relative">
//                     <h2 className="text-xl font-bold text-gray-800">Connect Your Email Account</h2>
//                     <button
//                         onClick={onClose}
//                         className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 p-2 transition-colors rounded-full hover:bg-gray-100"
//                         aria-label="Close Email Connect Modal"
//                     >
//                         <X className="w-6 h-6" />
//                     </button>
//                 </div>

//                 {/* Content Area */}
//                 <div className="p-6 md:p-8 overflow-y-auto">

//                     {/* Connection Instructions */}
//                     <div className="text-sm text-gray-600 mb-6 flex items-center justify-center space-x-2">
//                         <span>Connecting your email account to Recruit CRM.</span>
//                         <span className="font-semibold text-gray-800">Start by selecting your email provider</span>
//                         <ExternalLink className="w-4 h-4 text-blue-500" />
//                     </div>

//                     {/* Email Provider Card (Focus on Gmail as requested) */}
//                     <div className="border border-gray-200 rounded-xl p-5 shadow-lg flex items-center justify-between mb-8">
//                         <div className="flex items-center space-x-4">
//                             <div className="p-3 bg-red-100 rounded-lg">
//                                 <MailOpen className="w-6 h-6 text-red-600" /> {/* Using a generic mail icon for the card */}
//                             </div>
//                             <div className="flex flex-col">
//                                 <p className="text-lg font-semibold text-gray-800 flex items-center space-x-2">
//                                     <GmailIcon /> {/* Using the custom Gmail icon SVG */}
//                                     <span className="text-xl">Email</span>
//                                 </p>
//                                 <p className="text-sm text-gray-500 mt-1">
//                                     Connect Email Account to Recruit CRM
//                                 </p>
//                             </div>
//                         </div>
//                         <button
//                             className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors shadow-md"
//                         >
//                             Connect
//                         </button>
//                     </div>

//                     {/* Benefits Section */}
//                     <h3 className="text-lg font-semibold text-gray-800 mb-4">
//                         Why should you connect your email account to Recruit CRM?
//                     </h3>

//                     <ul className="space-y-4">
//                         {benefits.map((benefit, index) => (
//                             <li key={index} className="flex items-start">
//                                 <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-1" />
//                                 <span className="text-sm text-gray-600">{benefit}</span>
//                             </li>
//                         ))}
//                     </ul>

//                     {/* Embedded Video Placeholder (based on screenshot) */}
//                     <div className="mt-8">
//                         <div className="relative aspect-video bg-gray-300 rounded-lg overflow-hidden flex items-center justify-center">
//                             {/* Simple placeholder replicating the video player UI from the screenshot */}
//                             <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
//                                 <PlayIcon className="w-16 h-16 text-white opacity-80" />
//                             </div>
//                             <div className="absolute bottom-2 left-2 text-white text-xs bg-black bg-opacity-70 px-2 py-0.5 rounded">
//                                 Recruit CRM
//                             </div>
//                             <div className="absolute bottom-2 right-2 text-white text-xs bg-black bg-opacity-70 px-2 py-0.5 rounded">
//                                 01:04
//                             </div>
//                             <img src="https://placehold.co/600x337/3B82F6/FFFFFF?text=Connecting+Your+Email" alt="Video thumbnail placeholder" className="w-full h-full object-cover opacity-50" />
//                         </div>
//                     </div>

//                 </div>
//             </div>
//         </div>
//     );
// };


// // --- Header Component ---
// const Header = ({ onBookDemoClick, onAddClick, onUpgradeClick, onMailClick, onBellClick, onProfileClick, isAddDropdownOpen, isBellDropdownOpen, isProfileDropdownOpen }) => {
//   return (
//     <header className="w-full bg-white border-b shadow-sm flex items-center justify-between px-4 md:px-6 py-2 sticky top-0 z-10">
//       {/* 🔍 Search Bar */}
//       <div className="flex items-center w-full max-w-lg">
//         <div className="relative w-full">
//           <Search className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
//           <input
//             type="text"
//             placeholder="Search By Name, Job, Email & LinkedIn URL"
//             className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//           />
//         </div>
//       </div>

//       {/* Right Side Buttons + Icons */}
//       <div className="flex items-center gap-3 ml-4">
//         {/* 📺 Book a Demo Button */}
//         <button
//           className="hidden sm:flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-md transition-all"
//           onClick={onBookDemoClick}
//         >
//           <MonitorSmartphone className="w-4 h-4" />
//           Book a Demo
//         </button>

//         {/* ➕ Add Button / Dropdown Toggle */}
//         <div className="relative">
//             <button
//                 className={`flex items-center justify-center w-9 h-9 ${isAddDropdownOpen ? 'bg-blue-700' : 'bg-blue-600 hover:bg-blue-700'} text-white rounded-full transition`}
//                 onClick={onAddClick}
//             >
//                 <Plus className="w-5 h-5" />
//             </button>

//             {/* Conditional Dropdown Rendering */}
//             <AddRecordDropdown open={isAddDropdownOpen} />
//         </div>


//         {/* 👑 Upgrade Button */}
//         <button
//           className="hidden sm:flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-md transition-all"
//           onClick={onUpgradeClick}
//         >
//           <Crown className="w-4 h-4" />
//           Upgrade Your Account
//         </button>

//         {/* ❓ Help Icon with Pink Dot */}
//         <div className="relative">
//           <button className="p-2 text-gray-600 hover:text-blue-600 transition" onClick={() => console.log("Help clicked")}>
//             <HelpCircle className="w-5 h-5" />
//           </button>
//           <span className="absolute top-1 right-1 w-2 h-2 bg-pink-500 rounded-full"></span>
//         </div>

//         {/* ✉️ Mail Icon */}
//         <button
//             className="p-2 text-gray-600 hover:text-blue-600 transition"
//             onClick={onMailClick}
//         >
//           <Mail className="w-5 h-5" />
//         </button>

//         {/* 🔔 Notification Icon / Dropdown Toggle */}
//         <div className="relative">
//             <button
//                 className={`p-2 transition ${isBellDropdownOpen ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'}`}
//                 onClick={onBellClick}
//             >
//                 <Bell className="w-5 h-5" />
//             </button>
//             {/* Conditional Dropdown Rendering */}
//             <NotificationDropdown open={isBellDropdownOpen} />
//         </div>


//         {/* 👤 Profile Avatar / Dropdown Toggle */}
//         <div className="relative">
//             <button
//                 className={`w-8 h-8 rounded-full bg-gray-200 border flex items-center justify-center text-gray-500 transition ${isProfileDropdownOpen ? 'ring-2 ring-blue-400' : 'hover:ring-2 hover:ring-blue-400'}`}
//                 onClick={onProfileClick}
//             >
//                 <User className="w-5 h-5" />
//             </button>
//             {/* Conditional Dropdown Rendering */}
//             <ProfileDropdown open={isProfileDropdownOpen} />
//         </div>
//       </div>
//     </header>
//   );
// };


// // --- Main Application Component ---
// export default function App() {
//   const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
//   const [isAddDropdownOpen, setIsAddDropdownOpen] = useState(false);
//   const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
//   const [isMailModalOpen, setIsMailModalOpen] = useState(false);
//   const [isBellDropdownOpen, setIsBellDropdownOpen] = useState(false);
//   const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

//   // Function to close all modals/dropdowns
//   const closeAll = () => {
//     setIsDemoModalOpen(false);
//     setIsAddDropdownOpen(false);
//     setIsUpgradeModalOpen(false);
//     setIsMailModalOpen(false);
//     setIsBellDropdownOpen(false);
//     setIsProfileDropdownOpen(false);
//   }

//   // Handlers to manage state and ensure only one dropdown/modal is open at a time
//   const handleBookDemoClick = () => {
//     closeAll();
//     setIsDemoModalOpen(true);
//   };

//   const handleAddClick = () => {
//     closeAll();
//     setIsAddDropdownOpen(prev => !prev); // Toggle dropdown
//   };

//   const handleUpgradeClick = () => {
//     closeAll();
//     setIsUpgradeModalOpen(true);
//   };

//   const handleMailClick = () => {
//     closeAll();
//     setIsMailModalOpen(true);
//   };

//   const handleBellClick = () => {
//     closeAll();
//     setIsBellDropdownOpen(prev => !prev); // Toggle dropdown
//   };

//   const handleProfileClick = () => {
//     closeAll();
//     setIsProfileDropdownOpen(prev => !prev); // Toggle dropdown
//   };


//   return (
//     <div className="min-h-screen bg-gray-100 flex flex-col">
//       {/* Pass the handlers and state to the Header component */}
//       <Header
//         onBookDemoClick={handleBookDemoClick}
//         onAddClick={handleAddClick}
//         onUpgradeClick={handleUpgradeClick}
//         onMailClick={handleMailClick}
//         onBellClick={handleBellClick}
//         onProfileClick={handleProfileClick}
//         isAddDropdownOpen={isAddDropdownOpen}
//         isBellDropdownOpen={isBellDropdownOpen}
//         isProfileDropdownOpen={isProfileDropdownOpen}
//       />

//       {/* Render the Modals (Dropdowns are rendered inside Header/div.relative) */}
//       <BookDemoModal
//         open={isDemoModalOpen}
//         onClose={() => setIsDemoModalOpen(false)}
//       />

//       <UpgradeModal
//         open={isUpgradeModalOpen}
//         onClose={() => setIsUpgradeModalOpen(false)}
//       />

//       <EmailConnectModal
//         open={isMailModalOpen}
//         onClose={() => setIsMailModalOpen(false)}
//       />
//     </div>
//   );
// }


import React from "react";
import {
  Search,
  HelpCircle,
  Mail,
  Bell,
  User,
  Plus,
  Crown,
  MonitorSmartphone,
  UserPlus,
  Briefcase,
  LogOut,
} from "lucide-react";

// --- Dropdown Item Component (Static visual only) ---
// Used to demonstrate the structure of links that would appear in a dropdown.
const DropdownItem = ({ icon: Icon, label, className = '' }) => (
    <a href="#" onClick={(e) => e.preventDefault()} className={`flex items-center px-4 py-2 hover:bg-gray-100 transition-colors ${className}`}>
        <Icon className="w-4 h-4 text-gray-500 mr-3" />
        <span className="text-sm font-medium text-gray-700">{label}</span>
    </a>
);

// --- Simplified, Static Profile Dropdown Structure (Visually hidden, non-interactive) ---
const StaticProfileDropdown = () => {
    const user = { name: "MOHD SHADAB", email: "mohshadab@example.com" };
    return (
        // Added opacity-0 and pointer-events-none to ensure it's visually present in the structure but non-functional
        <div className="absolute top-12 right-0 w-72 bg-white rounded-xl shadow-2xl border border-gray-100 flex flex-col z-40 opacity-0 pointer-events-none">
            <div className="p-4 border-b">
                <p className="text-lg font-bold text-gray-800">{user.name}</p>
                <p className="text-sm text-blue-600 truncate">{user.email}</p>
            </div>
            <div className="py-2 border-b">
                <DropdownItem icon={User} label="Profile" />
                <DropdownItem icon={LogOut} label="Sign Out" className="text-red-600"/>
            </div>
        </div>
    );
};

// --- Simplified, Static Add Record Dropdown Structure (Visually hidden, non-interactive) ---
const StaticAddRecordDropdown = () => {
    const records = [ { label: "Candidate", icon: UserPlus }, { label: "Company", icon: Briefcase } ];
    return (
        // Added opacity-0 and pointer-events-none to ensure it's visually present in the structure but non-functional
        <div className="absolute top-12 right-0 w-64 bg-white rounded-lg shadow-2xl border border-gray-100 py-2 z-40 opacity-0 pointer-events-none">
            <div className="px-4 py-2 text-xs font-semibold uppercase text-gray-500">
                Add Records
            </div>
            {records.map((item) => (
                <DropdownItem key={item.label} label={item.label} icon={item.icon} />
            ))}
        </div>
    );
};

// --- Main Static Header Component ---
export default function HeaderStatic() {
  return (
    <header className="w-full bg-white border-b shadow-sm flex items-center justify-between px-4 md:px-6 py-2 sticky top-0 z-10">
      {/* Search Bar: Input is now read-only */}
      <div className="flex items-center w-full max-w-lg">
        <div className="relative w-full">
          <Search className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search By Name, Job, Email & LinkedIn URL"
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            readOnly // Functionality removed
          />
        </div>
      </div>

      {/* Right Side Buttons + Icons: All functionality replaced with static links or anchors */}
      <div className="flex items-center gap-3 ml-4">
        {/* Book a Demo Button */}
        <a
          href="#"
          onClick={(e) => e.preventDefault()}
          className="hidden sm:flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-md transition-all"
        >
          <MonitorSmartphone className="w-4 h-4" />
          Book a Demo
        </a>

        {/* Add Button / Dropdown */}
        <div className="relative">
            <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="flex items-center justify-center w-9 h-9 bg-blue-600 hover:bg-blue-700 text-white rounded-full transition"
            >
                <Plus className="w-5 h-5" />
            </a>
            {/* Dropdown structure is present but hidden and non-interactive */}
            <StaticAddRecordDropdown />
        </div>


        {/* Upgrade Button */}
        <a
          href="#"
          onClick={(e) => e.preventDefault()}
          className="hidden sm:flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-md transition-all"
        >
          <Crown className="w-4 h-4" />
          Upgrade Your Account
        </a>

        {/* Help Icon with Pink Dot */}
        <div className="relative">
          <a href="#" onClick={(e) => e.preventDefault()} className="p-2 text-gray-600 hover:text-blue-600 transition">
            <HelpCircle className="w-5 h-5" />
          </a>
          <span className="absolute top-1 right-1 w-2 h-2 bg-pink-500 rounded-full"></span>
        </div>

        {/* Mail Icon */}
        <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="p-2 text-gray-600 hover:text-blue-600 transition"
        >
          <Mail className="w-5 h-5" />
        </a>

        {/* Notification Icon */}
        <div className="relative">
            <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="p-2 transition text-gray-600 hover:text-blue-600"
            >
                <Bell className="w-5 h-5" />
            </a>
        </div>


        {/* Profile Avatar / Dropdown */}
        <div className="relative">
            <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="w-8 h-8 rounded-full bg-gray-200 border flex items-center justify-center text-gray-500 transition hover:ring-2 hover:ring-blue-400"
            >
                <User className="w-5 h-5" />
            </a>
            {/* Dropdown structure is present but hidden and non-interactive */}
            <StaticProfileDropdown />
        </div>
      </div>
    </header>
  );
}
