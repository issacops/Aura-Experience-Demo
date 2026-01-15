
import React, { useState } from 'react';
import { AppTab, PatientProfile } from './types';
import logo from './src/assets/logo_transparent.png';
import { Dashboard } from './components/Dashboard';
import { AIChat } from './components/AIChat';
import { ProgressTracker } from './components/ProgressTracker';
import { TreatmentPlan } from './components/TreatmentPlan';

const MOCK_PROFILE: PatientProfile = {
  id: 'pat_123',
  name: 'Alex Johnson',
  clinic: 'Pearl Dental London',
  treatmentStartDate: '2024-01-10',
  totalAligners: 24,
  currentAligner: 16,
  daysIntoCurrentAligner: 5,
  dailyWearHours: 21.4,
  midlineDiscrepancy: '0.8mm Left',
  overjet: '2.5mm',
  overbite: '2.1mm',
};


const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.DASHBOARD);

  const renderContent = () => {
    switch (activeTab) {
      case AppTab.DASHBOARD: return <Dashboard profile={MOCK_PROFILE} />;
      case AppTab.PROGRESS: return <ProgressTracker />;
      case AppTab.SUPPORT: return <AIChat />;
      case AppTab.PLAN: return <TreatmentPlan profile={MOCK_PROFILE} />;
      default: return <Dashboard profile={MOCK_PROFILE} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col gap-10">
      {/* Editorial Header */}
      <header className="px-6 py-10 md:px-12 md:py-12 flex items-center justify-between max-w-[1600px] mx-auto w-full z-20">
        <div className="flex items-center gap-6 group cursor-pointer">
          <div className="transition-transform duration-700 hover:scale-105">
            <img src={logo} className="h-24 w-auto object-contain" alt="Aura Aligners Logo" />
          </div>
          {/* Text hidden as logo contains branding 
          <div className="hidden sm:block">
            <h1 className="text-3xl font-black tracking-[0.15em] text-gray-900 leading-none uppercase">Aura</h1>
            <p className="editorial-caps text-aura-600 mt-1 opacity-80 !text-[9px] tracking-[0.3em]">Experience</p>
          </div>
          */}
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex flex-col items-end mr-2">
            <span className="editorial-caps text-gray-400 !text-[8px] tracking-[0.2em] mb-1">Pearl Preferred Client</span>
            <span className="text-sm font-black text-gray-900">{MOCK_PROFILE.name}</span>
          </div>
          <div className="relative group">
            <div className="absolute inset-0 bg-aura-400 rounded-[1.8rem] blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-500" />
            <img src="https://picsum.photos/160/160?random=50" className="w-16 h-16 rounded-[1.8rem] border-[1.5px] border-white shadow-2xl relative z-10 object-cover" alt="Profile" />
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="px-6 md:px-12 lg:px-48 pb-40 flex-1 z-10">
        <div className="animate-in fade-in slide-in-from-bottom-6 duration-1000">
          {renderContent()}
        </div>
      </main>

      {/* High-End Bottom Nav (Mobile/Tablet) */}
      <nav className="fixed bottom-10 left-1/2 -translate-x-1/2 lg:hidden bg-[#121212] backdrop-blur-3xl rounded-[3rem] p-3 flex justify-between items-center shadow-[0_25px_60px_-15px_rgba(0,0,0,0.6)] z-50 w-[85%] max-w-sm ring-1 ring-white/10">
        <MobileNavButton active={activeTab === AppTab.DASHBOARD} onClick={() => setActiveTab(AppTab.DASHBOARD)} icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />} />
        <MobileNavButton active={activeTab === AppTab.PROGRESS} onClick={() => setActiveTab(AppTab.PROGRESS)} icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />} />
        <MobileNavButton active={activeTab === AppTab.SUPPORT} onClick={() => setActiveTab(AppTab.SUPPORT)} icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />} />
        <MobileNavButton active={activeTab === AppTab.PLAN} onClick={() => setActiveTab(AppTab.PLAN)} icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />} />
      </nav>

      {/* Floating Sidebar (Desktop) */}
      <aside className="hidden lg:flex fixed left-12 top-1/2 -translate-y-1/2 w-28 flex-col items-center justify-center aura-glass rounded-[4rem] py-12 shadow-2xl z-50 border border-white/40">
        <div className="flex flex-col gap-10">
          <NavButton active={activeTab === AppTab.DASHBOARD} onClick={() => setActiveTab(AppTab.DASHBOARD)} icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />} />
          <NavButton active={activeTab === AppTab.PROGRESS} onClick={() => setActiveTab(AppTab.PROGRESS)} icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />} />
          <NavButton active={activeTab === AppTab.SUPPORT} onClick={() => setActiveTab(AppTab.SUPPORT)} icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />} />
          <NavButton active={activeTab === AppTab.PLAN} onClick={() => setActiveTab(AppTab.PLAN)} icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />} />
        </div>
      </aside>
    </div>
  );
};

const MobileNavButton = ({ active, onClick, icon }: { active: boolean, onClick: () => void, icon: React.ReactNode }) => (
  <button
    onClick={onClick}
    className={`w-14 h-14 rounded-[1.4rem] transition-all duration-700 flex items-center justify-center ${active ? 'bg-aura-500 text-white scale-110 shadow-2xl shadow-aura-500/50' : 'text-gray-500 hover:text-white'}`}
  >
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      {icon}
    </svg>
  </button>
);

const NavButton = ({ active, onClick, icon }: { active: boolean, onClick: () => void, icon: React.ReactNode }) => (
  <button
    onClick={onClick}
    className={`p-6 rounded-[2rem] transition-all duration-700 group relative ${active ? 'bg-aura-500 text-white scale-125 shadow-2xl shadow-aura-200' : 'text-gray-300 hover:text-gray-900 hover:scale-110'}`}
  >
    {active && (
      <div className="absolute inset-0 bg-white/20 rounded-[2rem] animate-pulse" />
    )}
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      {icon}
    </svg>
  </button>
);

export default App;
