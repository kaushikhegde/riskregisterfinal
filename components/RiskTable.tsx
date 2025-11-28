import React, { useState, useEffect, useMemo } from 'react';
import { RiskItem } from '../types';
import { RISK_MATRIX_COLORS, MATRIX_DEFINITIONS } from '../constants';
import { Pencil, ChevronLeft, ChevronRight, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';

interface RiskTableProps {
  risks: RiskItem[];
  onUpdateRisk: (updatedRisk: RiskItem) => void;
}

const ITEMS_PER_PAGE = 5;

// Define order for ratings for sorting purposes
const RATING_ORDER: Record<string, number> = {
  'Low': 1,
  'Moderate': 2,
  'High': 3,
  'Extreme': 4
};

interface EditableCellProps {
  value: string | number;
  onSave: (val: any) => void;
  type?: 'text' | 'number';
  multiline?: boolean;
  className?: string;
  align?: 'left' | 'center';
}

const EditableCell: React.FC<EditableCellProps> = ({ 
  value, 
  onSave, 
  type = 'text', 
  multiline = false,
  className = '',
  align = 'left'
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [localValue, setLocalValue] = useState(value);

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  const commit = () => {
    setIsEditing(false);
    if (localValue !== value) {
      onSave(localValue);
    }
  };

  if (isEditing) {
    if (multiline) {
      return (
        <textarea
          autoFocus
          value={localValue}
          onChange={(e) => setLocalValue(e.target.value)}
          onBlur={commit}
          className={`w-full text-xs p-2 border border-indigo-500 rounded shadow-sm focus:outline-none bg-white ${className}`}
          rows={4}
        />
      );
    }
    return (
      <input
        autoFocus
        type={type}
        value={localValue}
        onChange={(e) => setLocalValue(type === 'number' ? parseInt(e.target.value) || 0 : e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => e.key === 'Enter' && commit()}
        min={type === 'number' ? 1 : undefined}
        max={type === 'number' ? 5 : undefined}
        className={`w-full text-xs p-1 border border-indigo-500 rounded shadow-sm focus:outline-none bg-white ${align === 'center' ? 'text-center' : ''} ${className}`}
      />
    );
  }

  return (
    <div 
      onClick={() => setIsEditing(true)}
      className={`group relative min-h-[40px] p-2 rounded hover:bg-gray-50 cursor-pointer border border-transparent hover:border-gray-200 transition-all flex items-start ${align === 'center' ? 'justify-center' : ''} ${className}`}
    >
      <div className={`text-xs text-gray-700 whitespace-pre-wrap break-words ${align === 'center' ? 'text-center' : ''} w-full`}>
        {value}
      </div>
      <Pencil className="absolute top-1 right-1 w-3 h-3 text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  );
};

const RiskTable: React.FC<RiskTableProps> = ({ risks, onUpdateRisk }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState<{ key: keyof RiskItem | null; direction: 'asc' | 'desc' }>({ key: null, direction: 'asc' });

  // Reset to page 1 if risks change or sort changes
  useEffect(() => {
    setCurrentPage(1);
  }, [risks.length, sortConfig]);

  const sortedRisks = useMemo(() => {
    let sortableRisks = [...risks];
    if (sortConfig.key) {
      sortableRisks.sort((a, b) => {
        let aVal: any = a[sortConfig.key!];
        let bVal: any = b[sortConfig.key!];

        // Handle Rating specifically
        if (sortConfig.key === 'rating') {
          aVal = RATING_ORDER[aVal] || 0;
          bVal = RATING_ORDER[bVal] || 0;
        } 
        // Handle Strings (case insensitive)
        else if (typeof aVal === 'string') {
          aVal = aVal.toLowerCase();
          bVal = bVal.toLowerCase();
        }

        if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }
    return sortableRisks;
  }, [risks, sortConfig]);

  const totalPages = Math.ceil(sortedRisks.length / ITEMS_PER_PAGE);
  const paginatedRisks = sortedRisks.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const handleChange = (id: string, field: keyof RiskItem, value: any) => {
    const risk = risks.find(r => r.id === id);
    if (!risk) return;

    let updatedRisk = { ...risk, [field]: value };

    // Auto-recalculate rating if likelihood or consequence changes
    if (field === 'likelihood' || field === 'consequence') {
      const l = field === 'likelihood' ? Number(value) : risk.likelihood;
      const c = field === 'consequence' ? Number(value) : risk.consequence;
      if (l >= 1 && l <= 5 && c >= 1 && c <= 5) {
        updatedRisk.rating = MATRIX_DEFINITIONS[l][c];
      }
    }

    onUpdateRisk(updatedRisk);
  };

  const requestSort = (key: keyof RiskItem) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (key: keyof RiskItem) => {
    if (sortConfig.key !== key) return <ArrowUpDown size={14} className="text-gray-400 ml-1 inline-block" />;
    return sortConfig.direction === 'asc' 
      ? <ArrowUp size={14} className="text-indigo-600 ml-1 inline-block" />
      : <ArrowDown size={14} className="text-indigo-600 ml-1 inline-block" />;
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden flex flex-col">
      <div className="p-6 border-b border-gray-200 flex justify-between items-center bg-gray-50">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Detailed Risk Register</h3>
          <p className="text-xs text-gray-500 mt-1">
            Showing {paginatedRisks.length > 0 ? (currentPage - 1) * ITEMS_PER_PAGE + 1 : 0} to {Math.min(currentPage * ITEMS_PER_PAGE, sortedRisks.length)} of {sortedRisks.length} entries
          </p>
        </div>
        <button className="text-sm text-indigo-600 font-medium hover:text-indigo-800">Download CSV</button>
      </div>
      
      <div className="overflow-x-auto custom-scrollbar flex-1">
        <table className="min-w-max w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-200">
            <tr>
              <th className="py-3 px-4 w-20">ID</th>
              <th 
                className="py-3 px-4 w-48 cursor-pointer hover:bg-gray-100 transition-colors select-none"
                onClick={() => requestSort('name')}
              >
                <div className="flex items-center">
                  Risk Name {getSortIcon('name')}
                </div>
              </th>
              <th className="py-3 px-4 w-64">Description</th>
              <th className="py-3 px-4 w-48">Causes</th>
              <th className="py-3 px-4 w-48">Consequences</th>
              <th className="py-3 px-4 w-48">Controls</th>
              <th className="py-3 px-4 w-48">Treatments</th>
              <th className="py-3 px-4 w-16 text-center" title="Likelihood (1-5)">Like.</th>
              <th className="py-3 px-4 w-16 text-center" title="Consequence (1-5)">Cons.</th>
              <th 
                className="py-3 px-4 w-32 cursor-pointer hover:bg-gray-100 transition-colors select-none"
                onClick={() => requestSort('rating')}
              >
                <div className="flex items-center">
                  Rating {getSortIcon('rating')}
                </div>
              </th>
              <th className="py-3 px-4 w-48">Risk Custodian</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {paginatedRisks.map((risk) => (
              <tr key={risk.id} className="hover:bg-gray-50 transition-colors group">
                <td className="py-2 px-2 align-top">
                  <EditableCell 
                    value={risk.id} 
                    onSave={(val) => handleChange(risk.id, 'id', val)} 
                  />
                </td>
                <td className="py-2 px-2 align-top">
                  <EditableCell 
                    value={risk.name} 
                    multiline
                    onSave={(val) => handleChange(risk.id, 'name', val)} 
                    className="font-medium text-gray-900"
                  />
                </td>
                <td className="py-2 px-2 align-top">
                  <EditableCell 
                    value={risk.description} 
                    multiline
                    onSave={(val) => handleChange(risk.id, 'description', val)} 
                  />
                </td>
                <td className="py-2 px-2 align-top">
                  <EditableCell 
                    value={risk.causes} 
                    multiline
                    onSave={(val) => handleChange(risk.id, 'causes', val)} 
                  />
                </td>
                <td className="py-2 px-2 align-top">
                  <EditableCell 
                    value={risk.consequences} 
                    multiline
                    onSave={(val) => handleChange(risk.id, 'consequences', val)} 
                  />
                </td>
                <td className="py-2 px-2 align-top">
                  <EditableCell 
                    value={risk.controls} 
                    multiline
                    onSave={(val) => handleChange(risk.id, 'controls', val)} 
                  />
                </td>
                <td className="py-2 px-2 align-top">
                  <EditableCell 
                    value={risk.treatments} 
                    multiline
                    onSave={(val) => handleChange(risk.id, 'treatments', val)} 
                  />
                </td>
                <td className="py-2 px-2 align-top">
                  <EditableCell 
                    value={risk.likelihood} 
                    type="number"
                    align="center"
                    onSave={(val) => handleChange(risk.id, 'likelihood', val)} 
                  />
                </td>
                <td className="py-2 px-2 align-top">
                   <EditableCell 
                    value={risk.consequence} 
                    type="number"
                    align="center"
                    onSave={(val) => handleChange(risk.id, 'consequence', val)} 
                  />
                </td>
                <td className="py-3 px-4 align-top">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium text-white shadow-sm ${RISK_MATRIX_COLORS[risk.rating]}`}>
                    {risk.rating}
                  </span>
                </td>
                <td className="py-2 px-2 align-top">
                   <EditableCell 
                    value={risk.custodian} 
                    onSave={(val) => handleChange(risk.id, 'custodian', val)} 
                  />
                </td>
              </tr>
            ))}
            {paginatedRisks.length === 0 && (
               <tr>
                 <td colSpan={11} className="py-8 text-center text-gray-400">
                   No risks found in this register.
                 </td>
               </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="border-t border-gray-200 px-6 py-4 flex items-center justify-between bg-gray-50">
          <div className="flex-1 flex justify-between sm:hidden">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
            >
              Previous
            </button>
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
            >
              Next
            </button>
          </div>
          <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-gray-700">
                Page <span className="font-medium">{currentPage}</span> of <span className="font-medium">{totalPages}</span>
              </p>
            </div>
            <div>
              <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="sr-only">Previous</span>
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                {/* Simple page numbers */}
                {[...Array(totalPages)].map((_, i) => (
                  <button
                    key={i + 1}
                    onClick={() => handlePageChange(i + 1)}
                    className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                      currentPage === i + 1
                        ? 'z-10 bg-indigo-50 border-indigo-500 text-indigo-600'
                        : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="sr-only">Next</span>
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </nav>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RiskTable;