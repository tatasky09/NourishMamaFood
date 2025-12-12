
import React, { useState } from 'react';
import { geminiService } from '../services/gemini';
import { Trimester } from '../types';

interface CravingsAssistantProps {
  trimester: Trimester;
}

const CravingsAssistant: React.FC<CravingsAssistantProps> = ({ trimester }) => {
  const [craving, setCraving] = useState('');
  const [loading, setLoading] = useState(false);
  const [recipeLoading, setRecipeLoading] = useState(false);
  const [result, setResult] = useState<{ alternative: string, why: string, image?: string, recipe?: string } | null>(null);

  const handleSwap = async () => {
    if (!craving) return;
    setLoading(true);
    setResult(null);
    try {
      const data = await geminiService.getHealthierAlternative(craving, trimester);
      const imageUrl = await geminiService.generateAlternativeImage(data.imagePrompt);
      setResult({
        alternative: data.alternative,
        why: data.why,
        image: imageUrl
      });
    } catch (error) {
      console.error(error);
      alert("Something went wrong finding a swap.");
    } finally {
      setLoading(false);
    }
  };

  const handleGetRecipe = async () => {
    if (!result || result.recipe) return;
    setRecipeLoading(true);
    try {
      const recipeText = await geminiService.generateRecipe(result.alternative, trimester);
      setResult(prev => prev ? { ...prev, recipe: recipeText } : null);
    } catch (error) {
      console.error(error);
      alert("Failed to fetch recipe.");
    } finally {
      setRecipeLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-full">
      <div className="flex items-center gap-2 mb-4">
        <div className="bg-rose-100 p-2 rounded-lg">
          <svg className="w-5 h-5 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </div>
        <h2 className="text-xl font-semibold text-slate-800">Craving Swap</h2>
      </div>

      <p className="text-sm text-slate-500 mb-4 italic">Healthy swaps that satisfy your taste buds.</p>

      <div className="space-y-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={craving}
            onChange={(e) => setCraving(e.target.value)}
            placeholder="e.g., Greasy fries"
            className="flex-1 p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-200 outline-none"
          />
          <button
            onClick={handleSwap}
            disabled={loading || !craving}
            className="px-4 bg-slate-900 text-white font-medium rounded-xl hover:bg-slate-800 disabled:bg-slate-300"
          >
            {loading ? '...' : 'Swap'}
          </button>
        </div>

        {loading && (
          <div className="mt-4 aspect-square bg-slate-50 rounded-2xl flex flex-col items-center justify-center gap-2 animate-pulse">
            <div className="w-8 h-8 border-4 border-rose-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-xs text-slate-400 font-medium tracking-tight">Finding a better match...</p>
          </div>
        )}

        {result && (
          <div className="mt-4 overflow-hidden rounded-2xl border border-slate-100 shadow-lg animate-in fade-in slide-in-from-bottom-2">
            {result.image && <img src={result.image} alt={result.alternative} className="w-full h-48 object-cover" />}
            <div className="p-4 bg-white">
              <h4 className="font-bold text-slate-800 leading-tight">{result.alternative}</h4>
              <p className="text-xs text-slate-500 mt-1 mb-4 leading-relaxed">{result.why}</p>
              
              {!result.recipe ? (
                <button 
                  onClick={handleGetRecipe}
                  disabled={recipeLoading}
                  className="w-full py-2 bg-rose-50 text-rose-600 text-xs font-bold rounded-lg border border-rose-100 hover:bg-rose-100 transition-colors"
                >
                  {recipeLoading ? 'Fetching...' : 'View Recipe'}
                </button>
              ) : (
                <div className="bg-slate-50 p-3 rounded-lg text-xs text-slate-700 border border-slate-100 whitespace-pre-wrap max-h-48 overflow-y-auto font-sans">
                  {result.recipe}
                  <button onClick={() => setResult(prev => prev ? { ...prev, recipe: undefined } : null)} className="block mt-2 font-bold text-rose-500">Hide</button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CravingsAssistant;
