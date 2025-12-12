
import React from 'react';

const SafetyGuide: React.FC = () => {
  const categories = [
    { title: "Avoid Entirely", items: ["Raw Sprouts", "Raw Eggs", "Rare Meats", "Unpasteurized Dairy", "High-Mercury Fish (Shark, Swordfish)"] },
    { title: "Limit Consumption", items: ["Caffeine (Max 200mg/day)", "Prepared Salads", "Deli Meats (must be heated)"] },
    { title: "Safe & Encouraged", items: ["Leafy Greens", "Pasteurized Dairy", "Cooked Salmon", "Lentils & Beans"] }
  ];

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mt-6 sticky top-6">
      <h2 className="text-xl font-semibold mb-6 text-slate-800 flex items-center gap-2">
        <svg className="w-5 h-5 text-rose-500" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M2.166 15.849A2 2 0 013.537 12.53L10 5.03l6.463 7.5a2 2 0 01-1.371 3.319H3.537a2 2 0 01-1.371-.151zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
        </svg>
        Safe Pregnancy Eating
      </h2>
      <div className="space-y-6">
        {categories.map((cat) => (
          <div key={cat.title}>
            <h3 className={`text-sm font-bold uppercase tracking-wider mb-2 ${
              cat.title.includes('Avoid') ? 'text-rose-600' : 
              cat.title.includes('Limit') ? 'text-amber-600' : 'text-emerald-600'
            }`}>
              {cat.title}
            </h3>
            <ul className="space-y-1">
              {cat.items.map(item => (
                <li key={item} className="text-sm text-slate-500 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SafetyGuide;
