'use client';

import { ReactNode } from 'react';
import DashboardIcon from '@mui/icons-material/Dashboard';
import BuildIcon from '@mui/icons-material/Build';
import SettingsIcon from '@mui/icons-material/Settings';
import PeopleIcon from '@mui/icons-material/People';
import NotificationsIcon from '@mui/icons-material/Notifications';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import GroupIcon from '@mui/icons-material/Group';
import TemplateIcon from '@mui/icons-material/Description';
import PersonIcon from '@mui/icons-material/Person';
import ListAltIcon from '@mui/icons-material/ListAlt';

// ------------------------
// Nav item component
// ------------------------
interface NavItemProps {
  label: string;
  icon?: ReactNode;
  active?: boolean;
}

function NavItem({ label, icon, active }: NavItemProps) {
  return (
    <div
      className={`flex items-center gap-2 px-3 py-3 rounded-md cursor-pointer text-base
        ${
          active
            ? 'bg-green-100 text-green-700 font-medium'
            : 'hover:bg-gray-100 text-black hover:text-[var(--action-hover)]'
        }`}
    >
      {icon && <span className="text-gray-500">{icon}</span>}
      {label}
    </div>
  );
}

// ------------------------
// Sidebar navigation config
// ------------------------
interface NavSection {
  title?: string;
  items: { key: string; label: string; icon?: ReactNode }[];
}

const navConfig: NavSection[] = [
  {
    items: [
      { key: 'dashboard', label: 'Dashboard', icon: <DashboardIcon fontSize="small" /> },
      { key: 'services', label: 'Services', icon: <BuildIcon fontSize="small" /> },
      { key: 'configurations', label: 'Configurations', icon: <SettingsIcon fontSize="small" /> },
      { key: 'members', label: 'Members', icon: <PeopleIcon fontSize="small" /> },
    ],
  },
  {
    title: 'NOTIFICATION',
    items: [
      {
        key: 'notifications',
        label: 'Notification Handler',
        icon: <NotificationsIcon fontSize="small" />,
      },
      { key: 'action-flow', label: 'Action Flow', icon: <PlayArrowIcon fontSize="small" /> },
      { key: 'groups', label: 'Groups', icon: <GroupIcon fontSize="small" /> },
      { key: 'templates', label: 'Templates', icon: <TemplateIcon fontSize="small" /> },
      { key: 'customers', label: 'Customers', icon: <PersonIcon fontSize="small" /> },
      { key: 'logs', label: 'Logs', icon: <ListAltIcon fontSize="small" /> },
    ],
  },
];

// ------------------------
// Sidebar component
// ------------------------
export const Sidebar = ({ activeKey = 'action-flow' }: { activeKey?: string }) => {
  return (
    <aside className="w-64 bg-[var(--background-paper)] border-r border-[var(--divider)] h-screen flex flex-col justify-between">
      {/* Header */}
      <div>
        <div className="p-4 flex items-center gap-2">
          <div className="bg-pink-500 text-white w-8 h-8 rounded-full flex items-center justify-center">
            AB
          </div>
          <span className="font-medium">Project name</span>
        </div>

        {/* Navigation sections */}
        <nav className="px-2">
          {navConfig.map((section, idx) => (
            <div key={idx} className="mb-2">
              {section.title && (
                <div className="flex items-center h-8 px-2">
                  <p className="text-xs text-gray-400 pr-2 whitespace-nowrap">{section.title}</p>
                  <div className="flex-1 h-px bg-gray-300"></div>
                </div>
              )}
              <div className="space-y-1">
                {section.items.map((item) => (
                  <NavItem
                    key={item.key}
                    label={item.label}
                    icon={item.icon}
                    active={item.key === activeKey}
                  />
                ))}
              </div>
            </div>
          ))}
        </nav>
      </div>

      {/* Footer */}
      <div className="p-4 text-sm text-gray-600 flex items-center gap-2">
        <div className="w-8 h-8 rounded bg-gray-200 flex items-center justify-center">🌐</div>
        <div>
          <p>Google</p>
          <p>2443454454</p>
        </div>
      </div>
    </aside>
  );
};
