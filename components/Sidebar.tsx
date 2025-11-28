import React from 'react';
import { LayoutDashboard, FileText, PieChart, Settings, ShieldAlert, FolderKanban } from 'lucide-react';

interface Props {
  currentView: string;
  onChangeView: (view: string) => void;
}

const Sidebar: React.FC<Props> = ({ currentView, onChangeView }) => {
  return (
    <div className="w-64 bg-white border-r border-gray-200 min-h-screen flex flex-col hidden md:flex sticky top-0 h-screen">
      <div className="h-16 flex items-center px-6 border-b border-gray-100 shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <ShieldAlert className="text-white w-5 h-5" />
          </div>
          <div>
            <span className="font-bold text-gray-800 text-lg tracking-tight">Compliance</span>
            <span className="font-light text-gray-500">Hub</span>
          </div>
        </div>
      </div>

      <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
        <NavItem 
          icon={<LayoutDashboard size={20} />} 
          label="Dashboard" 
          active={currentView === 'dashboard'} 
          onClick={() => onChangeView('dashboard')}
        />
        <NavItem 
          icon={<FolderKanban size={20} />} 
          label="Projects" 
          active={currentView === 'projects'}
          onClick={() => onChangeView('projects')}
        />
        <NavItem 
          icon={<FileText size={20} />} 
          label="Risk Register" 
          active={currentView === 'registers'}
          onClick={() => onChangeView('registers')}
        />
        <NavItem 
          icon={<PieChart size={20} />} 
          label="Reports" 
          active={currentView === 'reports'}
          onClick={() => onChangeView('reports')}
        />
        <div className="pt-6 pb-2 px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">
          Settings
        </div>
        <NavItem 
          icon={<Settings size={20} />} 
          label="Configuration" 
          active={currentView === 'config'}
          onClick={() => onChangeView('config')}
        />
      </nav>

      <div className="p-4 border-t border-gray-100 shrink-0">
        <div className="flex items-center gap-3">
          <img src="https://picsum.photos/100/100" alt="User" className="w-9 h-9 rounded-full object-cover" />
          <div className="flex flex-col">
            <span className="text-sm font-medium text-gray-700">Jane Doe</span>
            <span className="text-xs text-gray-500">Risk Manager</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const NavItem: React.FC<{ icon: React.ReactNode; label: string; active?: boolean; onClick: () => void }> = ({ icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      active
        ? 'bg-indigo-50 text-indigo-600'
        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
    }`}
  >
    {icon}
    {label}
  </button>
);

export default Sidebar;