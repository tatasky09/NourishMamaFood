
import React from 'react';
import { HistoryItem } from '../types';

interface HistoryCardProps {
  item: HistoryItem;
  onDelete: (id: string) => void;
}

const HistoryCard: React.FC<HistoryCardProps> = ({ item, onDelete }) => {
  const { id, analysis, suggestion, image, timestamp, trimester } = item;

  if (!analysis) return null;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden mb-8 group relative transition-all hover:shadow-md">
      {/* Delete Button */}
      <button 
        onClick={() => onDelete(id)}
        className="absolute top-4 right-4 z-10 p-2 bg-white/80 backdrop-blur-sm text-slate-400 hover:text-rose-500 rounded-full opacity-0 group-hover:opacity-100 transition-all shadow-sm"
        title="Delete log"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>

      <div className="flex flex-col md:flex-row">
        {image && (
          <div className="md:w-1/3 h-64 md:h-auto relative">
            <img src={image} alt="Meal" className="w-full h-full object-cover" />
            <div className="absolute top-4 left-4">
               <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-bold text-slate-800 shadow-sm">
                 {trimester} Trimester
               </span>
            </div>
          </div>
        )}
        <div className="flex-1 p-6">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-xl font-bold text-slate-800">Meal Analysis</h3>
            <span className="text-xs text-slate-400 mt-1">
              {new Date(timestamp).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
            </span>
          </div>

          <div className="overflow-x-auto mb-6">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="py-2 text-sm font-semibold text-slate-600">Metric</th>
                  <th className="py-2 text-sm font-semibold text-slate-600">Value</th>
                  <th className="py-2 text-sm font-semibold text-slate-600">Comment</th>
                </tr>
              </thead>
              <tbody>
                {analysis.items.map((m, idx) => (
                  <tr key={idx} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50">
                    <td className="py-3 text-sm text-slate-800 font-medium">{m.metric}</td>
                    <td className="py-3 text-sm text-slate-600">{m.value}</td>
                    <td className="py-3 text-sm text-slate-500">{m.comment}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className={`p-4 rounded-xl flex gap-3 mb-6 ${
            analysis.safetyStatus === 'Safe' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
            analysis.safetyStatus === 'Unsafe' ? 'bg-rose-50 text-rose-700 border border-rose-100' :
            'bg-amber-50 text-amber-700 border border-amber-100'
          }`}>
            <div className="mt-0.5 text-lg">
              {analysis.safetyStatus === 'Safe' ? '✅' : analysis.safetyStatus === 'Unsafe' ? '🚨' : '⚠️'}
            </div>
            <div>
              <p className="font-bold text-sm">Safety Status: {analysis.safetyStatus}</p>
              <p className="text-sm opacity-90">{analysis.overallAssessment}</p>
            </div>
          </div>

          {suggestion && (
            <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg">💡</span>
                <p className="font-bold text-indigo-900 text-sm">Personalized Suggestion</p>
              </div>
              <p className="text-indigo-800 text-sm leading-relaxed">{suggestion}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HistoryCard;
