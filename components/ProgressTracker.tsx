
import React from 'react';
import { Card } from './ui/Card';

export const ProgressTracker: React.FC = () => {
  const photos = [
    { id: '1', date: 'Jan 10, 2024', label: 'Day 1', img: 'https://picsum.photos/400/400?random=11' },
    { id: '2', date: 'Feb 15, 2024', label: 'Month 1', img: 'https://picsum.photos/400/400?random=12' },
    { id: '3', date: 'Mar 20, 2024', label: 'Month 2', img: 'https://picsum.photos/400/400?random=13' },
  ];

  return (
    <div className="space-y-6 pb-24 lg:pb-0">
      <Card title="My Smile Journey" subtitle="Visual progress tracking">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="aspect-square bg-gray-50 border-2 border-dashed border-gray-200 rounded-[2rem] flex flex-col items-center justify-center text-gray-400 group hover:border-aura-500 hover:text-aura-500 cursor-pointer transition-colors">
            <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <p className="font-bold">Take Progress Photo</p>
            <p className="text-xs">Next photo due in 3 days</p>
          </div>

          {photos.map(p => (
            <div key={p.id} className="relative aspect-square rounded-[2rem] overflow-hidden shadow-sm group">
              <img src={p.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={p.label} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6">
                <span className="text-aura-500 text-xs font-bold uppercase tracking-widest">{p.label}</span>
                <span className="text-white font-medium">{p.date}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Before & After Compare" subtitle="Slide to see the change">
        <div className="relative aspect-[16/9] w-full bg-gray-200 rounded-[2rem] overflow-hidden flex items-center justify-center">
          <img src="https://picsum.photos/1200/675?random=20" className="w-full h-full object-cover" alt="Compare" />
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-white shadow-lg cursor-ew-resize">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-xl flex items-center justify-center border border-gray-100">
              <svg className="w-6 h-6 text-aura-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h8m-8 5h8m-8 5h8" />
              </svg>
            </div>
          </div>
          <div className="absolute top-4 left-4 bg-black/40 backdrop-blur-md text-white text-[10px] px-3 py-1 rounded-full uppercase font-bold">Start</div>
          <div className="absolute top-4 right-4 bg-aura-500 text-white text-[10px] px-3 py-1 rounded-full uppercase font-bold">Today</div>
        </div>
      </Card>
    </div>
  );
};
