import React from 'react';
import { RiskItem, RiskRating } from '../types';
import { MATRIX_DEFINITIONS, RISK_MATRIX_COLORS, LIKELIHOOD_LABELS, CONSEQUENCE_LABELS } from '../constants';

interface RiskHeatmapProps {
  risks: RiskItem[];
}

const RiskHeatmap: React.FC<RiskHeatmapProps> = ({ risks }) => {
  // Helper to get risks for a specific cell
  const getRisksInCell = (likelihood: number, consequence: number) => {
    return risks.filter(r => r.likelihood === likelihood && r.consequence === consequence);
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm h-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Risk Heatmap</h3>
        <div className="flex gap-2 text-xs">
           <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-green-500"></span> Low</span>
           <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-yellow-400"></span> Mod</span>
           <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-orange-500"></span> High</span>
           <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-red-600"></span> Ext</span>
        </div>
      </div>

      <div className="relative pl-8 pb-8">
        {/* Y Axis Label */}
        <div className="absolute -left-6 top-1/2 -translate-y-1/2 -rotate-90 text-xs font-bold text-gray-500 uppercase tracking-widest whitespace-nowrap">
          Likelihood of Risk Score
        </div>

        <div className="grid grid-cols-5 gap-1 aspect-square w-full max-w-[500px] mx-auto border-l border-b border-gray-300 bg-gray-100 p-1">
          {[5, 4, 3, 2, 1].map((rowLikelihood) => (
            <React.Fragment key={rowLikelihood}>
              {[1, 2, 3, 4, 5].map((colConsequence) => {
                const rating = MATRIX_DEFINITIONS[rowLikelihood][colConsequence];
                const cellRisks = getRisksInCell(rowLikelihood, colConsequence);
                
                return (
                  <div 
                    key={`${rowLikelihood}-${colConsequence}`}
                    className={`relative w-full h-full min-h-[60px] md:min-h-[80px] rounded-sm transition-opacity hover:opacity-90 flex flex-wrap content-center justify-center gap-1 p-1 ${RISK_MATRIX_COLORS[rating]}`}
                    title={`L:${rowLikelihood} C:${colConsequence} - ${rating}`}
                  >
                    {cellRisks.map((risk, i) => (
                      <div 
                        key={risk.id}
                        className="w-7 h-7 bg-white/90 rounded-full flex items-center justify-center text-[10px] font-bold text-gray-800 shadow-sm border border-gray-300 cursor-pointer hover:scale-110 transition-transform z-10"
                        title={risk.name}
                      >
                        {risk.id.replace('R-','')}
                      </div>
                    ))}
                  </div>
                );
              })}
            </React.Fragment>
          ))}
        </div>

        {/* X Axis Label */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-xs font-bold text-gray-500 uppercase tracking-widest mt-4">
          Consequence of Risk Score
        </div>
      </div>
      
      {/* Grid Labels (simplified for layout) */}
      <div className="grid grid-cols-5 text-center text-[10px] text-gray-400 mt-2 max-w-[500px] mx-auto pl-8">
        {[1,2,3,4,5].map(i => <div key={i}>{CONSEQUENCE_LABELS[i as keyof typeof CONSEQUENCE_LABELS]}</div>)}
      </div>

    </div>
  );
};

export default RiskHeatmap;