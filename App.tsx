import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardStats from './components/DashboardStats';
import RiskHeatmap from './components/RiskHeatmap';
import RiskTable from './components/RiskTable';
import RiskRegisterList from './components/RiskRegisterList';
import CreateRegister from './components/CreateRegister';
import { RiskItem, RiskRegister } from './types';
import { MOCK_REGISTERS } from './constants';
import { analyzeTranscripts } from './services/geminiService';
import { ArrowLeft } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState('registers'); // 'dashboard', 'projects', 'registers', 'reports', 'config'
  const [registers, setRegisters] = useState<RiskRegister[]>(MOCK_REGISTERS);
  const [selectedRegisterId, setSelectedRegisterId] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Derived state for the active register
  const activeRegister = registers.find(r => r.id === selectedRegisterId);

  const handleAnalyze = async (name: string, files: File[]) => {
    setIsAnalyzing(true);
    
    const fileContents: string[] = [];
    for (const file of files) {
      try {
        const text = await file.text();
        fileContents.push(text);
      } catch (err) {
        console.error("Error reading file", file.name, err);
      }
    }

    try {
      const newRisks = await analyzeTranscripts(fileContents);
      
      const newRegister: RiskRegister = {
        id: `REG-${Math.floor(Math.random() * 10000)}`,
        name: name,
        date: new Date().toISOString(),
        risks: newRisks
      };

      setRegisters(prev => [newRegister, ...prev]);
      setIsCreating(false); // Close create form
      setSelectedRegisterId(null); // Go back to list (as per requirement: "take you back to the risk register card list UI")
      setCurrentView('registers');

    } catch (error) {
      console.error("Failed to analyze", error);
      alert("Analysis failed. Please check your API key or try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleUpdateRisk = (updatedRisk: RiskItem) => {
    if (!selectedRegisterId) return;

    setRegisters(prevRegisters => prevRegisters.map(reg => {
      if (reg.id === selectedRegisterId) {
        return {
          ...reg,
          risks: reg.risks.map(r => r.id === updatedRisk.id ? updatedRisk : r)
        };
      }
      return reg;
    }));
  };

  const renderContent = () => {
    // Creating View
    if (isCreating) {
      return (
        <CreateRegister 
          onAnalyze={handleAnalyze} 
          onCancel={() => setIsCreating(false)} 
          isAnalyzing={isAnalyzing} 
        />
      );
    }

    // List View (Default for 'registers' when no selection)
    if (currentView === 'registers' && !selectedRegisterId) {
      return (
        <RiskRegisterList 
          registers={registers} 
          onSelectRegister={setSelectedRegisterId}
          onCreateNew={() => setIsCreating(true)}
        />
      );
    }

    // Detail View
    if (currentView === 'registers' && selectedRegisterId && activeRegister) {
      return (
        <div className="space-y-6">
          <button 
            onClick={() => setSelectedRegisterId(null)}
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 mb-2"
          >
            <ArrowLeft size={16} />
            Back to Registers
          </button>

          <div className="flex justify-between items-center mb-4">
             <h2 className="text-2xl font-bold text-gray-900">{activeRegister.name}</h2>
             <span className="text-gray-500 text-sm">{new Date(activeRegister.date).toLocaleDateString()}</span>
          </div>

          <DashboardStats risks={activeRegister.risks} />
          
          <div className="grid grid-cols-1 gap-6">
            <RiskHeatmap risks={activeRegister.risks} />
          </div>

          <div className="mt-8">
            <RiskTable risks={activeRegister.risks} onUpdateRisk={handleUpdateRisk} />
          </div>
        </div>
      );
    }

    // Fallback/Other Views
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] text-gray-400">
        <p>Select "Risk Register" in the sidebar to view content.</p>
        <button 
          className="mt-4 text-indigo-600 font-medium hover:underline"
          onClick={() => setCurrentView('registers')}
        >
          Go to Risk Registers
        </button>
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-[#f8fafc]">
      <Sidebar currentView={currentView} onChangeView={(view) => {
        setCurrentView(view);
        if (view !== 'registers') setSelectedRegisterId(null);
        setIsCreating(false);
      }} />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        
        <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;