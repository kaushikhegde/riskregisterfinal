import React from 'react';
import { Bell, Search, HelpCircle } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 lg:px-8">
      <div className="flex items-center gap-4">
        <span className="text-gray-400 text-sm">Projects</span>
        <span className="text-gray-300">/</span>
        <span className="text-gray-900 font-medium text-sm">Corporate Risk Review 2025</span>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center px-3 py-1.5 bg-gray-100 rounded-md border border-gray-200">
          <Search className="w-4 h-4 text-gray-400 mr-2" />
          <input 
            type="text" 
            placeholder="Search risks..." 
            className="bg-transparent border-none outline-none text-sm text-gray-700 placeholder-gray-400 w-48"
          />
        </div>
        <button className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100">
          <HelpCircle size={20} />
        </button>
        <button className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 relative">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
        </button>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm">
          Export Report
        </button>
      </div>
    </header>
  );
};

export default Header;