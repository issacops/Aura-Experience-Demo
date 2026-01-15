
import React, { useState } from 'react';

interface ChecklistItem {
  id: string;
  label: string;
  sublabel: string;
  completed: boolean;
}

export const DailyChecklist: React.FC = () => {
  const [items, setItems] = useState<ChecklistItem[]>([
    { id: '1', label: 'Wear Time', sublabel: 'Aim for 22 hours today', completed: false },
    { id: '2', label: 'Sanitize Trays', sublabel: 'Clean with lukewarm mild soap', completed: true },
    { id: '3', label: 'Oral Hygiene', sublabel: 'Brush & floss after every meal', completed: false },
    { id: '4', label: 'Tray Seating', sublabel: 'Use chewies for 5 mins', completed: false },
  ]);

  const toggleItem = (id: string) => {
    setItems(prev => prev.map(item =>
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const completedCount = items.filter(i => i.completed).length;
  const progress = (completedCount / items.length) * 100;

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <p className="editorial-caps text-gray-400 !text-[8px] mb-1">Daily Discipline</p>
          <h4 className="text-2xl font-black text-gray-900 tracking-tighter">Your Routine</h4>
        </div>
        <div className="text-right">
          <span className="text-xs font-black text-aura-500">{Math.round(progress)}%</span>
        </div>
      </div>

      <div className="h-1 w-full bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-aura-500 transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(172,165,209,0.5)]"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            onClick={() => toggleItem(item.id)}
            className={`group flex items-center gap-5 p-5 rounded-[1.8rem] border transition-all duration-500 cursor-pointer ${item.completed
                ? 'bg-aura-50/30 border-aura-100 opacity-60'
                : 'bg-white/50 border-white hover:border-aura-200 hover:aura-depth-1'
              }`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500 ${item.completed ? 'bg-aura-500 text-white rotate-[360deg]' : 'bg-gray-100 text-gray-300'
              }`}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div className="flex-1">
              <h5 className={`text-sm font-black transition-all ${item.completed ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
                {item.label}
              </h5>
              <p className="text-[10px] text-gray-400 font-medium italic mt-0.5">{item.sublabel}</p>
            </div>
            {!item.completed && (
              <div className="w-2 h-2 rounded-full bg-aura-500/20 group-hover:bg-aura-500 transition-colors" />
            )}
          </div>
        ))}
      </div>

      <p className="text-[9px] text-center text-gray-400 editorial-caps mt-6 opacity-50">
        Consistency is the soul of success.
      </p>
    </div>
  );
};
