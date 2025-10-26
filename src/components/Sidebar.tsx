// import React, { useState, ReactNode } from "react";
// import { NavLink } from "react-router-dom";
// import {
//   Cog6ToothIcon,
//   UserGroupIcon,
//   BuildingOfficeIcon,
//   DocumentDuplicateIcon,
//   ChartBarIcon,
//   CalendarDaysIcon,
//   BanknotesIcon,
//   UsersIcon,
// } from "@heroicons/react/24/outline";

// interface ItemProps {
//   to: string;
//   children: ReactNode;
//   icon: ReactNode;
//   collapsed: boolean;
// }

// const Item: React.FC<ItemProps> = ({ to, children, icon, collapsed }) => {
//   return (
//     <NavLink
//       to={to}
//       className={({ isActive }: { isActive: boolean }) =>
//         `flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
//           isActive
//             ? "bg-gray-900 text-white"
//             : "text-gray-700 hover:bg-gray-100"
//         }`
//       }
//     >
//       {icon}
//       {!collapsed && <span>{children}</span>}
//     </NavLink>
//   );
// };

// const Sidebar: React.FC = () => {
//   const [collapsed, setCollapsed] = useState(false);

//   return (
//     <aside
//       className={`${
//         collapsed ? "w-16" : "w-64"
//       } bg-white border-r h-screen flex flex-col transition-all duration-300`}
//     >
//       <div className="flex-1 overflow-y-auto p-3 space-y-2">
//         {!collapsed && (
//           <div className="text-xs uppercase tracking-wide opacity-60">
//             Portals
//           </div>
//         )}
//         <Item to="/admin" collapsed={collapsed} icon={<Cog6ToothIcon className="h-5 w-5" />}>
//           Admin
//         </Item>
//         <Item to="/recruiter" collapsed={collapsed} icon={<UserGroupIcon className="h-5 w-5" />}>
//           Recruiter
//         </Item>
//         <Item to="/recruiter/visa" collapsed={collapsed} icon={<DocumentDuplicateIcon className="h-5 w-5" />}>
//           Visa
//         </Item>
//         <Item to="/manager" collapsed={collapsed} icon={<UsersIcon className="h-5 w-5" />}>
//           Manager
//         </Item>
//         <Item to="/customer" collapsed={collapsed} icon={<BuildingOfficeIcon className="h-5 w-5" />}>
//           Customer
//         </Item>
//         <Item to="/companies" collapsed={collapsed} icon={<BuildingOfficeIcon className="h-5 w-5" />}>
//           Companies
//         </Item>
//         <Item to="/contact" collapsed={collapsed} icon={<BuildingOfficeIcon className="h-5 w-5" />}>
//           Contact
//         </Item>
        
//         {/* Candidate link fetching from backend */}
//         <Item to="/candidate" collapsed={collapsed} icon={<UserGroupIcon className="h-5 w-5" />}>
//           Candidate
//         </Item>

//         {!collapsed && (
//           <div className="text-xs uppercase tracking-wide opacity-60 mt-4">
//             Admin
//           </div>
//         )}
//          <Item to="/admin/audit" collapsed={collapsed} icon={<DocumentDuplicateIcon className="h-5 w-5" />}>
//           Audit Logs
//         </Item>
//         <Item to="/admin/analytics" collapsed={collapsed} icon={<ChartBarIcon className="h-5 w-5" />}>
//           Analytics
//         </Item>
//         <Item to="/admin/analytics/trends" collapsed={collapsed} icon={<ChartBarIcon className="h-5 w-5" />}>
//           Analytics (Trends)
//         </Item>
//         <Item to="/admin/doc-ai" collapsed={collapsed} icon={<DocumentDuplicateIcon className="h-5 w-5" />}>
//           Document AI
//         </Item>
//         <Item to="/admin/analytics/pro" collapsed={collapsed} icon={<ChartBarIcon className="h-5 w-5" />}>
//           Analytics (Pro)
//         </Item>
//         <Item to="/admin/workflows" collapsed={collapsed} icon={<CalendarDaysIcon className="h-5 w-5" />}>
//           Workflows
//         </Item>
//         <Item to="/admin/workflows/timeline" collapsed={collapsed} icon={<CalendarDaysIcon className="h-5 w-5" />}>
//           Workflow Timeline
//         </Item>
//         <Item to="/admin/billing" collapsed={collapsed} icon={<BanknotesIcon className="h-5 w-5" />}>
//           Billing
//         </Item>
//         <Item to="/admin/billing/overview" collapsed={collapsed} icon={<BanknotesIcon className="h-5 w-5" />}>
//           Subscriptions
//         </Item>
//         <Item to="/admin/templates" collapsed={collapsed} icon={<DocumentDuplicateIcon className="h-5 w-5" />}>
//           Templates
//         </Item>
//         <Item to="/admin/visa" collapsed={collapsed} icon={<DocumentDuplicateIcon className="h-5 w-5" />}>
//           Visa Center
//         </Item>
//         <Item to="/admin/providers" collapsed={collapsed} icon={<BuildingOfficeIcon className="h-5 w-5" />}>
//           Providers
//         </Item>
//         <Item to="/admin/settings" collapsed={collapsed} icon={<Cog6ToothIcon className="h-5 w-5" />}>
//           Settings
//         </Item>
//       </div>

//       <div className="p-3 border-t">
//         <button
//           onClick={() => setCollapsed((prev) => !prev)}
//           className="w-full flex items-center justify-center p-2 text-gray-500 hover:bg-gray-200 rounded-md"
//           type="button"
//         >
//           {collapsed ? "»" : "«"}
//         </button>
//       </div>
//     </aside>
//   );
// };

// export default Sidebar; 

// import React, { useState, ReactNode } from "react";
// import { NavLink } from "react-router-dom";
// import { UserGroupIcon } from "@heroicons/react/24/outline";

// interface ItemProps {
//   to: string;
//   children: ReactNode;
//   icon: ReactNode;
//   collapsed: boolean;
// }

// const Item: React.FC<ItemProps> = ({ to, children, icon, collapsed }) => {
//   return (
//     <NavLink
//       to={to}
//       className={({ isActive }: { isActive: boolean }) =>
//         `flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
//           isActive
//             ? "bg-gray-900 text-white"
//             : "text-gray-700 hover:bg-gray-100"
//         }`
//       }
//     >
//       {icon}
//       {!collapsed && <span>{children}</span>}
//     </NavLink>
//   );
// };

// const Sidebar: React.FC = () => {
//   const [collapsed, setCollapsed] = useState(false);

//   return (
//     <aside
//       className={`${
//         collapsed ? "w-16" : "w-64"
//       } bg-white border-r h-screen flex flex-col transition-all duration-300`}
//     >
//       <div className="flex-1 overflow-y-auto p-3 space-y-2">
//         {!collapsed && (
//           <div className="text-xs uppercase tracking-wide opacity-60">
//             Candidate Portal
//           </div>
//         )}

//         {/* Candidate link */}
//         <Item to="/candidate" collapsed={collapsed} icon={<UserGroupIcon className="h-5 w-5" />}>
//           Candidate
//         </Item>

//         {/* Other entities (commented out for now) */}
//         {/*
//         <Item to="/admin" collapsed={collapsed} icon={<Cog6ToothIcon className="h-5 w-5" />}>
//           Admin
//         </Item>
//         <Item to="/recruiter" collapsed={collapsed} icon={<UserGroupIcon className="h-5 w-5" />}>
//           Recruiter
//         </Item>
//         <Item to="/manager" collapsed={collapsed} icon={<UsersIcon className="h-5 w-5" />}>
//           Manager
//         </Item>
//         <Item to="/customer" collapsed={collapsed} icon={<BuildingOfficeIcon className="h-5 w-5" />}>
//           Customer
//         </Item>
//         */}
//       </div>

//       <div className="p-3 border-t">
//         <button
//           onClick={() => setCollapsed((prev) => !prev)}
//           className="w-full flex items-center justify-center p-2 text-gray-500 hover:bg-gray-200 rounded-md"
//           type="button"
//         >
//           {collapsed ? "»" : "«"}
//         </button>
//       </div>
//     </aside>
//   );
// };

// export default Sidebar;

import React, { useState, ReactNode } from "react";
import { NavLink } from "react-router-dom";
import {
  Cog6ToothIcon,
  UserGroupIcon,
  BuildingOfficeIcon,
  DocumentDuplicateIcon,
  ChartBarIcon,
  CalendarDaysIcon,
  BanknotesIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";

// --- Props for reusable sidebar item ---
interface ItemProps {
  to: string;
  children: ReactNode;
  icon: ReactNode;
  collapsed: boolean;
}

// --- Sidebar Item Component ---
const Item: React.FC<ItemProps> = ({ to, children, icon, collapsed }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }: { isActive: boolean }) =>
        `flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
          isActive
            ? "bg-gray-900 text-white"
            : "text-gray-700 hover:bg-gray-100"
        }`
      }
    >
      {icon}
      {!collapsed && <span className="text-sm font-medium">{children}</span>}
    </NavLink>
  );
};

// --- Sidebar Main Component ---
const Sidebar: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`${
        collapsed ? "w-16" : "w-64"
      } bg-white border-r h-screen flex flex-col transition-all duration-300 flex-shrink-0`}
    >
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {/* Section Title */}
        {!collapsed && (
          <div className="text-xs uppercase tracking-wide text-gray-500 font-semibold mb-4">
            Portals
          </div>
        )}

        {/* Sidebar Items */}
        <Item to="/admin" collapsed={collapsed} icon={<Cog6ToothIcon className="h-5 w-5" />}>
          Admin
        </Item>

        <Item to="/recruiter" collapsed={collapsed} icon={<UserGroupIcon className="h-5 w-5" />}>
          Recruiter
        </Item>

        <Item to="/recruiter/visa" collapsed={collapsed} icon={<DocumentDuplicateIcon className="h-5 w-5" />}>
          Visa
        </Item>

        <Item to="/manager" collapsed={collapsed} icon={<UsersIcon className="h-5 w-5" />}>
          Manager
        </Item>

        <Item to="/customer" collapsed={collapsed} icon={<BuildingOfficeIcon className="h-5 w-5" />}>
          Customer
        </Item>

        {/* ✅ Companies Page */}
        <Item to="/companies" collapsed={collapsed} icon={<BuildingOfficeIcon className="h-5 w-5" />}>
          Companies
        </Item>

        {/* ✅ Contact Page */}
        <Item to="/contact" collapsed={collapsed} icon={<BuildingOfficeIcon className="h-5 w-5" />}>
          Contact
        </Item>

        {/* ✅ Candidate Page (Connected) */}
        <Item to="/candidate" collapsed={collapsed} icon={<UserGroupIcon className="h-5 w-5" />}>
          Candidate
        </Item>

        {/* Admin Section */}
        {!collapsed && (
          <div className="text-xs uppercase tracking-wide text-gray-500 font-semibold mt-6 mb-2">
            Admin
          </div>
        )}

        <Item to="/admin/audit" collapsed={collapsed} icon={<DocumentDuplicateIcon className="h-5 w-5" />}>
          Audit Logs
        </Item>

        <Item to="/admin/analytics" collapsed={collapsed} icon={<ChartBarIcon className="h-5 w-5" />}>
          Analytics
        </Item>

        <Item to="/admin/analytics/trends" collapsed={collapsed} icon={<ChartBarIcon className="h-5 w-5" />}>
          Analytics (Trends)
        </Item>

        <Item to="/admin/doc-ai" collapsed={collapsed} icon={<DocumentDuplicateIcon className="h-5 w-5" />}>
          Document AI
        </Item>

        <Item to="/admin/analytics/pro" collapsed={collapsed} icon={<ChartBarIcon className="h-5 w-5" />}>
          Analytics (Pro)
        </Item>

        <Item to="/admin/workflows" collapsed={collapsed} icon={<CalendarDaysIcon className="h-5 w-5" />}>
          Workflows
        </Item>

        <Item to="/admin/workflows/timeline" collapsed={collapsed} icon={<CalendarDaysIcon className="h-5 w-5" />}>
          Workflow Timeline
        </Item>

        <Item to="/admin/billing" collapsed={collapsed} icon={<BanknotesIcon className="h-5 w-5" />}>
          Billing
        </Item>

        <Item to="/admin/billing/overview" collapsed={collapsed} icon={<BanknotesIcon className="h-5 w-5" />}>
          Subscriptions
        </Item>

        <Item to="/admin/templates" collapsed={collapsed} icon={<DocumentDuplicateIcon className="h-5 w-5" />}>
          Templates
        </Item>

        <Item to="/admin/visa" collapsed={collapsed} icon={<DocumentDuplicateIcon className="h-5 w-5" />}>
          Visa Center
        </Item>

        <Item to="/admin/providers" collapsed={collapsed} icon={<BuildingOfficeIcon className="h-5 w-5" />}>
          Providers
        </Item>

        <Item to="/admin/settings" collapsed={collapsed} icon={<Cog6ToothIcon className="h-5 w-5" />}>
          Settings
        </Item>
      </div>

      {/* Collapse / Expand Button */}
      <div className="p-3 border-t">
        <button
          onClick={() => setCollapsed((prev) => !prev)}
          className="w-full flex items-center justify-center p-2 text-gray-500 hover:bg-gray-200 rounded-md transition-colors duration-150"
          type="button"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <span className="text-xl font-bold">{collapsed ? "»" : "«"}</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
