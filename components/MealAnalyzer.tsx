
import React, { useState, useRef } from 'react';
import { geminiService } from '../services/gemini';
import { Trimester, AnalysisResult } from '../types';

interface MealAnalyzerProps {
  trimester: Trimester;
  onAnalysisComplete: (result: AnalysisResult, image: string, suggestion: string) => void;
}

const MealAnalyzer: React.FC<MealAnalyzerProps> = ({ trimester, onAnalysisComplete }) => {
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!preview) return;
    setLoading(true);
    try {
      const analysis = await geminiService.analyzeMealImage(preview, trimester);
      const summary = `Components: ${analysis.components.join(', ')}. Assessment: ${analysis.overallAssessment}`;
      const suggestion = await geminiService.getFollowUpSuggestion(trimester, summary);
      
      onAnalysisComplete(analysis, preview, suggestion);
      setPreview(null);
    } catch (error) {
      console.error(error);
      alert("Failed to analyze meal. Please ensure the image is clear.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mt-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="bg-emerald-100 p-2 rounded-lg">
          <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
        <h2 className="text-xl font-semibold text-slate-800">Meal Analysis</h2>
      </div>

      <div className="space-y-4">
        {!preview ? (
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-slate-200 rounded-2xl p-12 flex flex-col items-center justify-center gap-4 cursor-pointer hover:bg-slate-50 transition-colors"
          >
            <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <p className="text-slate-500 font-medium">Click to upload your meal photo</p>
            <p className="text-xs text-slate-400">Identify ingredients, nutrients & safety</p>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              className="hidden" 
              accept="image/*"
            />
          </div>
        ) : (
          <div className="space-y-4">
            <div className="relative rounded-2xl overflow-hidden aspect-video bg-slate-100">
              <img src={preview} alt="Meal Preview" className="w-full h-full object-contain" />
              <button 
                onClick={() => setPreview(null)}
                className="absolute top-2 right-2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <button
              onClick={handleAnalyze}
              disabled={loading}
              className="w-full py-4 bg-emerald-500 text-white font-bold rounded-xl hover:bg-emerald-600 disabled:bg-slate-300 transition-all flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Analyzing Nutritional Content...
                </>
              ) : (
                'Start Analysis'
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MealAnalyzer;
