import React from 'react';
import { RiskRegister } from '../types';
import { Plus, FileText, Calendar, ChevronRight } from 'lucide-react';

interface Props {
  registers: RiskRegister[];
  onSelectRegister: (id: string) => void;
  onCreateNew: () => void;
}

const RiskRegisterList: React.FC<Props> = ({ registers, onSelectRegister, onCreateNew }) => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Risk Registers</h2>
          <p className="text-gray-500 text-sm mt-1">Manage and analyze operational risk assessments</p>
        </div>
        <button 
          onClick={onCreateNew}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm flex items-center gap-2"
        >
          <Plus size={18} />
          New Risk Register
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {registers.map((reg) => (
          <div 
            key={reg.id}
            onClick={() => onSelectRegister(reg.id)}
            className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all cursor-pointer group"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600">
                <FileText size={20} />
              </div>
              <span className="text-gray-400 group-hover:text-indigo-600 transition-colors">
                <ChevronRight size={20} />
              </span>
            </div>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{reg.name}</h3>
            
            <div className="flex items-center gap-4 text-sm text-gray-500 mt-4">
              <div className="flex items-center gap-1">
                <Calendar size={14} />
                <span>{new Date(reg.date).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-1">
                <div className={`w-2 h-2 rounded-full ${reg.risks.length > 0 ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                <span>{reg.risks.length} Risks</span>
              </div>
            </div>
          </div>
        ))}

        {/* Create New Card (Alternative action) */}
        <div 
          onClick={onCreateNew}
          className="border-2 border-dashed border-gray-200 rounded-xl p-6 flex flex-col items-center justify-center text-gray-400 hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50/50 transition-all cursor-pointer min-h-[180px]"
        >
          <Plus size={32} className="mb-2" />
          <span className="font-medium">Create New Register</span>
        </div>
      </div>
    </div>
  );
};

export default RiskRegisterList;