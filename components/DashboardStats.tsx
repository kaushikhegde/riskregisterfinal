import React from 'react';
import { RiskItem, RiskRating } from '../types';
import { AlertTriangle, CheckCircle, Clock, Shield } from 'lucide-react';

interface DashboardStatsProps {
  risks: RiskItem[];
}

const DashboardStats: React.FC<DashboardStatsProps> = ({ risks }) => {
  const total = risks.length;
  const extreme = risks.filter(r => r.rating === RiskRating.EXTREME).length;
  const high = risks.filter(r => r.rating === RiskRating.HIGH).length;
  const compliant = risks.filter(r => r.status === 'Compliant').length;
  const nonCompliant = risks.filter(r => r.status === 'Non-Compliant').length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <StatCard 
        label="Total Requirements" 
        value={total} 
        subtext="Analyzed Risks"
        icon={<Shield className="text-indigo-600" />}
        borderColor="border-indigo-200"
      />
      <StatCard 
        label="Compliant" 
        value={compliant} 
        percentage={`${total > 0 ? Math.round((compliant/total)*100) : 0}%`}
        subtext="Controls Effective"
        icon={<CheckCircle className="text-green-600" />}
        borderColor="border-green-200"
        valueColor="text-green-600"
      />
      <StatCard 
        label="Non-Compliant" 
        value={nonCompliant} 
        percentage={`${total > 0 ? Math.round((nonCompliant/total)*100) : 0}%`}
        subtext="Requires Action"
        icon={<AlertTriangle className="text-red-600" />}
        borderColor="border-red-200"
        valueColor="text-red-600"
      />
      <StatCard 
        label="Extreme / High Risks" 
        value={extreme + high} 
        subtext="Critical Attention"
        icon={<Clock className="text-orange-500" />}
        borderColor="border-orange-200"
        valueColor="text-orange-600"
      />
    </div>
  );
};

const StatCard: React.FC<{ 
  label: string; 
  value: number; 
  percentage?: string; 
  subtext?: string; 
  icon?: React.ReactNode;
  borderColor?: string;
  valueColor?: string;
}> = ({ label, value, percentage, subtext, icon, borderColor = "border-gray-200", valueColor = "text-gray-900" }) => (
  <div className={`bg-white p-5 rounded-xl border ${borderColor} shadow-sm flex flex-col justify-between h-full`}>
    <div className="flex justify-between items-start mb-2">
      <h4 className="text-sm font-medium text-gray-500">{label}</h4>
      <div className="p-2 bg-gray-50 rounded-lg">{icon}</div>
    </div>
    <div>
      <div className="flex items-baseline gap-2">
        <span className={`text-3xl font-bold ${valueColor}`}>{value}</span>
        {percentage && <span className="text-sm font-medium text-gray-400">{percentage}</span>}
      </div>
      {subtext && <p className="text-xs text-gray-400 mt-1">{subtext}</p>}
    </div>
  </div>
);

export default DashboardStats;