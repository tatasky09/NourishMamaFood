
import React, { useState } from 'react';
import { geminiService } from '../services/gemini';
import { Trimester } from '../types';

interface MealInspirationProps {
  trimester: Trimester;
}

const MealInspiration: React.FC<MealInspirationProps> = ({ trimester }) => {
  const [mealType, setMealType] = useState('Breakfast');
  const [prompt, setPrompt] = useState('');
  const [foodStyle, setFoodStyle] = useState('');
  const [loading, setLoading] = useState(false);
  const [recipeLoading, setRecipeLoading] = useState(false);
  const [image, setImage] = useState<string | null>(null);
  const [recipe, setRecipe] = useState<string | null>(null);

  const styles = ["Italian", "Mexican", "Japanese", "Korean", "Chinese", "Mediterranean", "Indian", "Thai", "French"];
  const mealTypes = ["Breakfast", "Lunch", "Dinner", "Snack"];

  const showStyleSelector = mealType === 'Lunch' || mealType === 'Dinner';

  const handleFeelLucky = () => {
    const randomStyle = styles[Math.floor(Math.random() * styles.length)];
    setFoodStyle(randomStyle);
  };

  const handleGenerate = async () => {
    if (!prompt) return;
    setLoading(true);
    setImage(null);
    setRecipe(null);
    try {
      const selectedStyle = showStyleSelector ? (foodStyle || 'None') : 'None';
      const finalPrompt = `${mealType}: ${prompt}`;
      const imgUrl = await geminiService.generateMealInspiration(finalPrompt, selectedStyle);
      setImage(imgUrl);
    } catch (error) {
      console.error(error);
      alert("Failed to generate inspiration.");
    } finally {
      setLoading(false);
    }
  };

  const handleGetRecipe = async () => {
    setRecipeLoading(true);
    try {
      const mealDesc = `${mealType} ${foodStyle ? foodStyle + ' ' : ''}${prompt}`;
      const recipeText = await geminiService.generateRecipe(mealDesc, trimester);
      setRecipe(recipeText);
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
        <div className="bg-amber-100 p-2 rounded-lg">
          <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        </div>
        <h2 className="text-xl font-semibold text-slate-800">Meal Inspiration</h2>
      </div>

      <div className="space-y-4">
        <div className="flex gap-2 p-1 bg-slate-100 rounded-xl">
          {mealTypes.map(t => (
            <button
              key={t}
              onClick={() => setMealType(t)}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                mealType === t ? 'bg-white text-rose-500 shadow-sm' : 'text-slate-500'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Describe your craving</label>
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder={`e.g., Healthy ${mealType.toLowerCase()}`}
            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-200 focus:outline-none"
          />
        </div>

        {showStyleSelector && (
          <div className="space-y-2 animate-in fade-in slide-in-from-top-2">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Cuisine Style</label>
              <button onClick={handleFeelLucky} className="text-xs text-rose-500 font-bold hover:underline">
                🎲 Feel Lucky
              </button>
            </div>
            <select 
              value={foodStyle}
              onChange={(e) => setFoodStyle(e.target.value)}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-200 outline-none"
            >
              <option value="">No specific style</option>
              {styles.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        )}

        <button
          onClick={handleGenerate}
          disabled={loading || !prompt}
          className="w-full py-3 bg-rose-500 text-white font-bold rounded-xl hover:bg-rose-600 disabled:bg-slate-300 transition-colors"
        >
          {loading ? 'Creating...' : 'Visualize Meal'}
        </button>

        {image && (
          <div className="mt-4 rounded-2xl overflow-hidden border border-slate-100 shadow-lg animate-in fade-in">
            <img src={image} alt="Meal Inspiration" className="w-full h-auto" />
            <div className="p-4 bg-white">
              {!recipe ? (
                <button 
                  onClick={handleGetRecipe}
                  disabled={recipeLoading}
                  className="w-full py-2 bg-emerald-500 text-white font-bold rounded-lg hover:bg-emerald-600 disabled:bg-slate-200 flex items-center justify-center gap-2"
                >
                  {recipeLoading ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : '📜 Get Recipe'}
                </button>
              ) : (
                <div className="bg-slate-50 p-4 rounded-xl text-sm border border-slate-100 overflow-y-auto max-h-64 whitespace-pre-wrap">
                  {recipe}
                  <button onClick={() => setRecipe(null)} className="block mt-4 text-xs text-rose-500 font-bold">Hide</button>
                </div>
              )}
            </div>
          </div>
        )}

        {loading && (
          <div className="mt-4 aspect-square bg-slate-50 rounded-2xl flex flex-col items-center justify-center gap-4 animate-pulse">
            <div className="w-10 h-10 border-4 border-rose-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MealInspiration;
