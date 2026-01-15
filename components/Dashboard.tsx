
import React from 'react';
import { Card } from './ui/Card';
import { SegmentedGauge } from './ui/SegmentedGauge';
import { DailyChecklist } from './ui/DailyChecklist';
import { PatientProfile } from '../types';

interface DashboardProps {
  profile: PatientProfile;
}

export const Dashboard: React.FC<DashboardProps> = ({ profile }) => {
  const treatmentProgress = Math.round((profile.currentAligner / profile.totalAligners) * 100);
  const firstName = profile.name.split(' ')[0];

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Bonjour';
    if (hour < 17) return 'Good Day';
    return 'Evening';
  };

  return (
    <div className="space-y-12 pb-32 lg:pb-16 max-w-7xl mx-auto">
      {/* Editorial Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-4">
        <div className="space-y-2">
          <p className="editorial-caps text-aura-600 mb-4 flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-aura-500 animate-pulse" />
            Aura Aligners
          </p>
          <h2 className="text-6xl md:text-8xl font-black text-gray-900 tracking-tighter leading-[0.9]">
            {getGreeting()},<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-aura-500 to-aura-300">
              {firstName}.
            </span>
          </h2>
        </div>
        <div className="hidden lg:block text-right">
          <p className="text-gray-400 font-medium text-sm max-w-[200px] italic">
            "Your commitment today reflects in the brilliance of your smile tomorrow."
          </p>
          <div className="mt-4 flex justify-end">
            <div className="h-px w-24 bg-gray-200" />
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Hero Progress Card */}
        <Card title="The Journey" subtitle={`Phase ${profile.currentAligner} active`} className="lg:col-span-5 !p-12 overflow-visible">
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-aura-500/10 blur-[80px] rounded-full" />

          <div className="mt-4">
            <SegmentedGauge percentage={treatmentProgress} label="Overall Completion" />
          </div>

          <div className="grid grid-cols-2 gap-8 mt-12 pt-12 border-t border-gray-100">
            <div className="space-y-1">
              <p className="editorial-caps text-gray-400">Total Days</p>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black text-gray-900">184</span>
                <span className="text-xs font-bold text-aura-600">+12%</span>
              </div>
            </div>
            <div className="space-y-1 text-right">
              <p className="editorial-caps text-gray-400">Next Stage</p>
              <div className="flex items-baseline justify-end gap-2">
                <span className="text-4xl font-black text-gray-900">17</span>
                <span className="text-xs font-bold text-gray-400">TRAY</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Secondary Grid */}
        <div className="lg:col-span-7 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Daily Checklist - Now prominent */}
            <Card className="md:row-span-2 !bg-white/80 overflow-visible">
              <DailyChecklist />
            </Card>

            {/* Compliance Metric */}
            <Card className="flex flex-col justify-between group !bg-white/80 min-h-[220px]">
              <div className="flex justify-between items-start">
                <div>
                  <p className="editorial-caps text-gray-400">Wear Velocity</p>
                  <h2 className="text-5xl font-black text-gray-900 mt-2">21.4<span className="text-xl ml-1 text-gray-300 tracking-normal">h</span></h2>
                </div>
                <div className="bg-aura-500 text-white p-3 rounded-2xl shadow-lg shadow-aura-200 text-[10px] font-black uppercase tracking-tighter">
                  TOP 5%
                </div>
              </div>

              <div className="flex gap-2 h-16 items-end mt-6">
                {[40, 70, 50, 90, 65, 55, 80].map((h, i) => (
                  <div key={i} className="flex-1 bg-gray-50 rounded-full relative overflow-hidden group/bar">
                    <div
                      className={`absolute bottom-0 left-0 right-0 rounded-full transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${i === 3 ? 'bg-aura-500 shadow-[0_0_20px_rgba(172,165,209,0.4)]' : 'bg-gray-200'}`}
                      style={{ height: `${h}%` }}
                    />
                  </div>
                ))}
              </div>
            </Card>

            {/* Hygiene Index */}
            <Card variant="dark" className="relative group overflow-hidden min-h-[220px]">
              <div className="absolute top-0 right-0 p-6">
                <div className="w-1.5 h-1.5 rounded-full bg-aura-500 shadow-[0_0_15px_#aca5d1]" />
              </div>

              <div className="space-y-4">
                <p className="editorial-caps text-gray-500">Hygiene Index</p>
                <h2 className="text-5xl font-black text-white">88<span className="text-xl text-aura-500 font-light ml-1">%</span></h2>

                <div className="pt-4 flex items-center gap-4">
                  <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-aura-500 w-[88%] rounded-full shadow-[0_0_20px_rgba(172,165,209,0.6)]" />
                  </div>
                  <span className="text-[10px] font-black tracking-widest text-white/40 uppercase">GOOD</span>
                </div>
              </div>

              <div className="mt-8 flex -space-x-3">
                {[1, 2, 3].map(i => (
                  <img key={i} src={`https://picsum.photos/40/40?random=${i + 10}`} className="w-8 h-8 rounded-full border-2 border-[#121212] object-cover" alt="Supporter" />
                ))}
                <div className="w-8 h-8 rounded-full bg-aura-500 border-2 border-[#121212] flex items-center justify-center text-[8px] font-black text-white">+8</div>
              </div>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Interaction Card */}
            <Card variant="accent" className="!p-0 group">
              <div className="p-10 relative z-10 flex flex-col h-full justify-between min-h-[280px]">
                <div>
                  <p className="editorial-caps text-white/50">Next Event</p>
                  <h3 className="text-4xl font-black text-white mt-4 leading-none">Studio Scan<br />at Pearl.</h3>
                </div>
                <div className="mt-8 flex items-center gap-4">
                  <button className="flex-1 bg-white text-gray-900 py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-2xl shadow-aura-900/40 premium-hover">
                    Check In
                  </button>
                </div>
              </div>
              <div className="absolute top-0 right-0 bottom-0 left-1/2 overflow-hidden opacity-40 grayscale group-hover:grayscale-0 transition-all duration-700">
                <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" alt="Clinic" />
              </div>
            </Card>

            {/* Minimal Data Card */}
            <Card title="Analytics" variant="glass" className="!bg-white/20">
              <div className="space-y-6">
                {[
                  { label: 'Morning', val: 98, color: '#aca5d1' },
                  { label: 'Evening', val: 72, color: '#333' }
                ].map((item, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="editorial-caps text-gray-400">{item.label}</span>
                      <span className="text-xs font-black">{item.val}%</span>
                    </div>
                    <div className="h-1 bg-gray-100 rounded-full">
                      <div className="h-full rounded-full" style={{ width: `${item.val}%`, backgroundColor: item.color }} />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};
