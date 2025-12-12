
import React from 'react';
import { Trimester } from '../types';

interface TrimesterBannerProps {
  current: Trimester;
  onChange: (t: Trimester) => void;
}

const TrimesterBanner: React.FC<TrimesterBannerProps> = ({ current, onChange }) => {
  const options: { id: Trimester; label: string; desc: string }[] = [
    { id: '1st', label: '1st Trimester', desc: 'Weeks 1-12' },
    { id: '2nd', label: '2nd Trimester', desc: 'Weeks 13-26' },
    { id: '3rd', label: '3rd Trimester', desc: 'Weeks 27-40' },
  ];

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
      <h2 className="text-xl font-semibold mb-4 text-slate-800">Your Journey</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {options.map((opt) => (
          <button
            key={opt.id}
            onClick={() => onChange(opt.id)}
            className={`flex flex-col p-4 rounded-xl border transition-all ${
              current === opt.id
                ? 'bg-rose-50 border-rose-200 ring-2 ring-rose-100'
                : 'bg-white border-slate-200 hover:border-rose-200 hover:bg-rose-50/30'
            }`}
          >
            <span className={`font-bold ${current === opt.id ? 'text-rose-600' : 'text-slate-600'}`}>
              {opt.label}
            </span>
            <span className="text-sm text-slate-400">{opt.desc}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default TrimesterBanner;
