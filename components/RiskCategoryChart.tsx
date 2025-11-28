import React from 'react';
import { RiskItem } from '../types';

interface Props {
  risks: RiskItem[];
}

const RiskCategoryChart: React.FC<Props> = ({ risks }) => {
  // Mock grouping - in reality would group by category
  const categories = [
    { name: 'Financial Controls', key: 'financial' },
    { name: 'Workforce Safety', key: 'safety' },
    { name: 'Legislative Compliance', key: 'legislative' },
    { name: 'Data Security', key: 'security' },
    { name: 'Operational Efficiency', key: 'ops' },
  ];

  // Generate pseudo-random percentages for visual feel based on props length
  const getData = (seed: number) => Math.min(100, Math.max(10, (risks.length * seed * 17) % 100));

  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm h-full flex flex-col justify-center">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Compliance Visualizations</h3>
      
      <div className="space-y-6">
        {categories.map((cat, idx) => {
          const val = getData(idx + 1);
          const colorClass = val > 80 ? 'bg-green-400' : val > 50 ? 'bg-yellow-400' : 'bg-red-400';
          const dotColor = val > 80 ? 'bg-green-500' : val > 50 ? 'bg-yellow-500' : 'bg-red-500';
          
          return (
            <div key={idx} className="w-full">
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium text-gray-600">{cat.name}</span>
                <span className="text-xs font-bold text-gray-400">{val}%</span>
              </div>
              <div className="relative h-4 bg-gray-100 rounded-full w-full">
                <div 
                  className={`absolute left-0 top-0 h-full rounded-full ${colorClass} bg-opacity-60 transition-all duration-1000 ease-out`}
                  style={{ width: `${val}%` }}
                ></div>
                {/* The dot at the end */}
                <div 
                  className={`absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 border-white ${dotColor} shadow-sm z-10 transition-all duration-1000 ease-out`}
                  style={{ left: `${val}%` }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RiskCategoryChart;