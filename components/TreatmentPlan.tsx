
import React from 'react';
import { Card } from './ui/Card';
import { PatientProfile } from '../types';

interface TreatmentPlanProps {
  profile: PatientProfile;
}

const AuraLogoIcon = ({ className = "w-12 h-12" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M0 20C25 10 75 30 100 20V32C75 42 25 22 0 32V20Z" fill="currentColor" />
    <path d="M0 37C25 27 75 47 100 37V49C75 59 25 39 0 49V37Z" fill="currentColor" />
    <path d="M0 54C25 44 75 64 100 54V66C75 76 25 56 0 66V54Z" fill="currentColor" />
    <path d="M0 71C25 61 75 81 100 71V83C75 93 25 73 0 83V71Z" fill="currentColor" />
  </svg>
);

export const TreatmentPlan: React.FC<TreatmentPlanProps> = ({ profile }) => {
  const alignerWearDays = 14;
  const startDate = new Date(profile.treatmentStartDate);
  const estEndDate = new Date(startDate.getTime() + (profile.totalAligners * alignerWearDays * 24 * 60 * 60 * 1000));

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  return (
    <div className="space-y-12 pb-32 lg:pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card title="Active Protocol" subtitle="Phase 2 of 3" className="lg:col-span-2 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            {[
              { label: 'Start Date', val: formatDate(startDate), icon: '📅', color: 'bg-blue-50 text-blue-600' },
              { label: 'Total Trays', val: `${profile.totalAligners} Trays`, icon: '🦷', color: 'bg-purple-50 text-purple-600' },
              { label: 'Next Refresh', val: 'July 14, 2024', icon: '🔄', color: 'bg-emerald-50 text-emerald-600' },
              { label: 'Current Progress', val: `Tray ${profile.currentAligner}`, icon: '📍', color: 'bg-aura-50 text-aura-600' }
            ].map((stat, i) => (
              <div key={i} className="flex items-center gap-4 p-5 bg-white/40 rounded-[1.5rem] border border-white shadow-sm hover:shadow-md transition-all">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow-inner ${stat.color}`}>
                  {stat.icon}
                </div>
                <div>
                  <p className="editorial-caps text-gray-400 !text-[8px] tracking-widest">{stat.label}</p>
                  <p className="text-base font-black text-gray-800">{stat.val}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 p-8 bg-gray-900 rounded-[2rem] text-white flex justify-between items-center shadow-2xl shadow-gray-200 group overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-aura-500/10 to-transparent pointer-events-none" />
            <div className="relative z-10">
              <p className="editorial-caps text-gray-400 !text-[8px] mb-2">Final Reveal Estimate</p>
              <h4 className="text-3xl font-black">{formatDate(estEndDate)}</h4>
            </div>
            <div className="w-16 h-16 bg-aura-500 rounded-2xl flex items-center justify-center shadow-xl shadow-aura-500/30 group-hover:scale-110 transition-transform relative z-10">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
        </Card>

        <Card title="Aura Partner" subtitle="Clinic Info" className="lg:col-span-1">
          <div className="space-y-8 h-full flex flex-col justify-between">
            <div className="flex items-center gap-5">
              <div className="w-20 h-20 bg-gray-900 rounded-[1.8rem] flex items-center justify-center shadow-2xl transform rotate-3">
                <AuraLogoIcon className="w-12 h-12 text-white" />
              </div>
              <div>
                <h4 className="font-black text-xl text-gray-900 leading-tight">{profile.clinic}</h4>
                <div className="mt-2 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500" />
                  <p className="editorial-caps text-emerald-600 !text-[8px]">Certified Clinic</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <button className="w-full bg-gray-900 text-white py-5 rounded-[1.5rem] font-black text-xs uppercase tracking-widest shadow-xl hover:bg-black active:scale-95 transition-all">
                Message Specialist
              </button>
              <button className="w-full bg-white border border-gray-100 text-gray-400 py-5 rounded-[1.5rem] font-black text-xs uppercase tracking-widest hover:text-gray-900 hover:border-gray-200 transition-all">
                Download PDF Plan
              </button>
            </div>
          </div>
        </Card>
      </div>

      <Card title="Timeline Milestones" subtitle="Treatment Progression">
        <div className="grid grid-cols-1 gap-6">
          {[
            { step: 'Tray 18', action: 'Studio Check-in', date: 'In 12 Days', duration: 14, status: 'active', color: 'border-aura-500 bg-aura-50/20' },
            { step: 'Tray 20', action: 'Mid-Point Review', date: 'Aug 12', duration: 28, status: 'pending', color: 'border-white bg-white/30' },
            { step: 'Tray 24', action: 'Final Refinement', date: 'Sept 24', duration: 42, status: 'pending', color: 'border-white bg-white/30 opacity-60' },
          ].map((m, idx) => (
            <div key={idx} className={`flex flex-col md:flex-row items-start md:items-center justify-between p-8 border-2 rounded-[2.2rem] transition-all aura-depth-1 gap-6 ${m.color}`}>
              <div className="flex items-center gap-8">
                <div className={`w-4 h-4 rounded-full flex-shrink-0 ${m.status === 'active' ? 'bg-aura-500 shadow-[0_0_15px_rgba(172,165,209,0.8)]' : 'bg-gray-200'}`} />
                <div>
                  <h5 className="text-xl font-black text-gray-900">{m.step}</h5>
                  <p className="editorial-caps text-gray-400 !text-[8px] mt-1">{m.action}</p>
                </div>
              </div>

              {/* Planned Duration Indicator */}
              <div className="flex-1 max-w-xs w-full px-0 md:px-8">
                <div className="flex justify-between items-center mb-2">
                  <span className="editorial-caps text-[7px] text-gray-400">Step Duration</span>
                  <span className="text-[10px] font-black text-gray-900">{m.duration} Days</span>
                </div>
                <div className="h-1.5 w-full bg-gray-100/50 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-1000 ${m.status === 'active' ? 'bg-aura-500 shadow-[0_0_8px_rgba(172,165,209,0.4)]' : 'bg-gray-300'}`}
                    style={{ width: `${Math.min((m.duration / 60) * 100, 100)}%` }}
                  />
                </div>
              </div>

              <div className="text-right flex-shrink-0">
                <p className="text-sm font-black text-gray-800">{m.date}</p>
                <p className="editorial-caps text-gray-300 !text-[8px] mt-1">Status: {m.status}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Alignment Profile" subtitle="Clinical Measurements">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { label: 'Midline Discrepancy', val: profile.midlineDiscrepancy || '0.0mm', desc: 'Symmetry to facial midline', icon: '↔️' },
            { label: 'Overjet', val: profile.overjet || '2.0mm', desc: 'Horizontal gap between teeth', icon: '↗️' },
            { label: 'Overbite', val: profile.overbite || '2.0mm', desc: 'Vertical overlap of incisors', icon: '⬇️' }
          ].map((item, idx) => (
            <div key={idx} className="bg-white/40 backdrop-blur-sm p-8 rounded-[2.2rem] border border-white shadow-sm flex flex-col items-center text-center group hover:bg-white hover:aura-depth-2 transition-all duration-500">
              <div className="text-3xl mb-4 grayscale group-hover:grayscale-0 transition-all">{item.icon}</div>
              <p className="editorial-caps text-gray-400 !text-[8px] mb-2">{item.label}</p>
              <h4 className="text-4xl font-black text-gray-900 mb-2">{item.val}</h4>
              <p className="text-[10px] text-gray-400 font-medium italic">{item.desc}</p>
              <div className="w-8 h-[2px] bg-gray-100 mt-6 group-hover:bg-aura-500 group-hover:w-16 transition-all duration-500 rounded-full" />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
