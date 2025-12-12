
import React, { useState, useEffect } from 'react';
import { Trimester, HistoryItem, AnalysisResult } from './types';
import TrimesterBanner from './components/TrimesterBanner';
import MealInspiration from './components/MealInspiration';
import MealAnalyzer from './components/MealAnalyzer';
import SafetyGuide from './components/SafetyGuide';
import HistoryCard from './components/HistoryCard';
import CravingsAssistant from './components/CravingsAssistant';

type ActiveTab = 'explore' | 'analyze' | 'journal';

const App: React.FC = () => {
  const [trimester, setTrimester] = useState<Trimester>('1st');
  const [activeTab, setActiveTab] = useState<ActiveTab>('explore');
  const [history, setHistory] = useState<HistoryItem[]>([]);

  // Load history from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('nourishmama_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  // Save history to localStorage
  useEffect(() => {
    localStorage.setItem('nourishmama_history', JSON.stringify(history));
  }, [history]);

  const handleAnalysisComplete = (analysis: AnalysisResult, image: string, suggestion: string) => {
    const newItem: HistoryItem = {
      id: Date.now().toString(),
      timestamp: Date.now(),
      image,
      analysis,
      suggestion,
      trimester
    };
    setHistory(prev => [newItem, ...prev]);
    // Switch to journal to see the result
    setActiveTab('journal');
  };

  const handleDeleteHistoryItem = (id: string) => {
    setHistory(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-100 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-rose-500 rounded-lg flex items-center justify-center">
              <span className="text-white text-lg">🥣</span>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-800">NourishMama</h1>
          </div>
          <div className="flex items-center gap-4">
             <span className="hidden md:inline-flex px-3 py-1 bg-rose-50 text-rose-600 rounded-full text-xs font-bold border border-rose-100">
               Live AI Nutritionist Active
             </span>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-6">
            <header className="mb-2">
              <h2 className="text-3xl font-bold text-slate-900">Nurture with Love</h2>
              <p className="text-slate-500 mt-1 text-sm md:text-base">Empathetic nutritional guidance for your {trimester} trimester.</p>
            </header>

            <TrimesterBanner current={trimester} onChange={setTrimester} />

            {/* Tab Navigation */}
            <div className="flex p-1 bg-slate-200/50 rounded-2xl w-full max-w-2xl mx-auto shadow-sm">
              <button
                onClick={() => setActiveTab('explore')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-all duration-200 font-semibold text-sm ${
                  activeTab === 'explore' 
                    ? 'bg-white text-rose-600 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <span>✨</span>
                Explore
              </button>
              <button
                onClick={() => setActiveTab('analyze')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-all duration-200 font-semibold text-sm ${
                  activeTab === 'analyze' 
                    ? 'bg-white text-rose-600 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <span>📸</span>
                Analyze
              </button>
              <button
                onClick={() => setActiveTab('journal')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-all duration-200 font-semibold text-sm ${
                  activeTab === 'journal' 
                    ? 'bg-white text-rose-600 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <span>📖</span>
                Journal
              </button>
            </div>

            {/* Tab Content */}
            <div className="mt-4 animate-in fade-in duration-500">
              {activeTab === 'explore' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <CravingsAssistant trimester={trimester} />
                  <MealInspiration trimester={trimester} />
                </div>
              )}

              {activeTab === 'analyze' && (
                <div className="max-w-2xl mx-auto">
                  <MealAnalyzer trimester={trimester} onAnalysisComplete={handleAnalysisComplete} />
                  <div className="mt-6 p-4 bg-amber-50 rounded-xl border border-amber-100 flex gap-3">
                    <span className="text-xl">💡</span>
                    <p className="text-sm text-amber-800 leading-relaxed">
                      Taking clear photos of your plate helps me provide the most accurate nutritional assessment for you and your baby.
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'journal' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-slate-800">History & Suggestions</h3>
                    {history.length > 0 && (
                      <button 
                        onClick={() => setHistory([])}
                        className="text-xs text-rose-500 font-semibold hover:underline"
                      >
                        Clear All Logs
                      </button>
                    )}
                  </div>

                  {history.length === 0 ? (
                    <div className="bg-white border border-dashed border-slate-200 rounded-3xl p-16 text-center">
                      <div className="text-5xl mb-6">🗓️</div>
                      <h4 className="text-slate-800 font-bold text-lg">No entries yet</h4>
                      <p className="text-slate-400 mt-2 max-w-sm mx-auto">
                        Once you analyze a meal, your nutritional breakdown and personalized snack suggestions will appear here.
                      </p>
                      <button 
                        onClick={() => setActiveTab('analyze')}
                        className="mt-6 px-6 py-2 bg-rose-500 text-white rounded-full font-bold hover:bg-rose-600 transition-colors"
                      >
                        Log your first meal
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {history.map(item => (
                        <HistoryCard 
                          key={item.id} 
                          item={item} 
                          onDelete={handleDeleteHistoryItem} 
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <SafetyGuide />
            
            <div className="bg-indigo-600 rounded-2xl p-6 text-white shadow-lg shadow-indigo-200">
              <h3 className="text-lg font-bold mb-2">Trimester Focus: {trimester}</h3>
              <p className="text-indigo-100 text-sm leading-relaxed">
                {trimester === '1st' && "Focus on folate-rich foods like spinach and lentils to support early neural development. Small, frequent meals can help with morning sickness."}
                {trimester === '2nd' && "Baby is growing fast! Increase your calcium intake with pasteurized dairy or fortified plant milks to support bone development."}
                {trimester === '3rd' && "Iron and Omega-3s are key now. Ensure your proteins are well-cooked and stay hydrated to maintain energy levels."}
              </p>
              <div className="mt-4 flex justify-end">
                <span className="text-3xl opacity-50">👶</span>
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* Floating Action for Mobile (Only visible on relevant tabs) */}
      {activeTab !== 'analyze' && (
        <div className="fixed bottom-6 right-6 md:hidden z-50">
          <button 
            onClick={() => setActiveTab('analyze')}
            className="bg-rose-500 text-white p-4 rounded-full shadow-2xl flex items-center justify-center border border-rose-400 active:scale-95 transition-transform"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
