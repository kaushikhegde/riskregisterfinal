import React, { useState, useRef } from 'react';
import { UploadCloud, FileText, X, Sparkles, Loader2, ArrowLeft } from 'lucide-react';

interface Props {
  onAnalyze: (name: string, files: File[]) => void;
  onCancel: () => void;
  isAnalyzing: boolean;
}

const CreateRegister: React.FC<Props> = ({ onAnalyze, onCancel, isAnalyzing }) => {
  const [name, setName] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(prev => [...prev, ...Array.from(e.target.files!)]);
    }
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files) {
      setFiles(prev => [...prev, ...Array.from(e.dataTransfer.files)]);
    }
  };

  const handleSubmit = () => {
    if (!name.trim() || files.length === 0) return;
    onAnalyze(name, files);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <button 
        onClick={onCancel}
        className="flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-6 transition-colors"
      >
        <ArrowLeft size={16} />
        Back to List
      </button>

      <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Create New Risk Register</h2>
        
        <div className="mb-8">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Risk Register Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Audit Committee Meeting Q3 2024"
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
          />
        </div>

        <div className="mb-8">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Upload Meeting Transcripts
          </label>
          <div 
            className="border-2 border-dashed border-gray-300 rounded-lg p-10 text-center hover:bg-gray-50 transition-colors cursor-pointer bg-gray-50/50"
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <input 
              type="file" 
              multiple 
              className="hidden" 
              ref={fileInputRef} 
              accept=".txt,.md,.json,.csv"
              onChange={handleFileChange}
            />
            <div className="flex flex-col items-center justify-center gap-3">
              <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mb-2">
                <UploadCloud size={28} />
              </div>
              <p className="text-base font-medium text-gray-900">
                Click to upload or drag and drop
              </p>
              <p className="text-sm text-gray-500">
                Meeting transcripts (TXT, MD), Notes, or CSV files
              </p>
            </div>
          </div>

          {files.length > 0 && (
            <div className="mt-4 space-y-2">
              {files.map((file, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-white rounded-md border border-gray-200 shadow-sm">
                  <div className="flex items-center gap-3">
                    <FileText className="text-gray-400 w-5 h-5" />
                    <span className="text-sm text-gray-700 font-medium">{file.name}</span>
                    <span className="text-xs text-gray-400">({(file.size / 1024).toFixed(1)} KB)</span>
                  </div>
                  <button onClick={(e) => { e.stopPropagation(); removeFile(idx); }} className="text-gray-400 hover:text-red-500">
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex justify-end pt-4 border-t border-gray-100">
          <button 
            disabled={!name.trim() || files.length === 0 || isAnalyzing}
            onClick={handleSubmit}
            className={`flex items-center gap-2 px-8 py-3 rounded-lg font-bold text-white transition-all transform active:scale-95 ${
              !name.trim() || files.length === 0 || isAnalyzing
                ? 'bg-gray-300 cursor-not-allowed'
                : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-md hover:shadow-lg'
            }`}
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="animate-spin w-5 h-5" />
                Analyzing Transcripts...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Analyze with AI
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateRegister;