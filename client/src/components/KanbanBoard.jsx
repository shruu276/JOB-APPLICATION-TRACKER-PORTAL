import React from 'react';
import AppCard from './AppCard';
import { Kanban, FileText, Send, Sparkles, UserCheck, Code, User, Award, Skull, CheckCircle } from 'lucide-react';

const STAGES = [
  { key: 'SAVED', label: 'Saved', color: 'border-slate-800 bg-slate-900/30', icon: FileText, textColor: 'text-slate-400' },
  { key: 'APPLIED', label: 'Applied', color: 'border-indigo-800/40 bg-indigo-950/5', icon: Send, textColor: 'text-indigo-400' },
  { key: 'OA', label: 'OA / Test', color: 'border-purple-800/40 bg-purple-950/5', icon: Sparkles, textColor: 'text-purple-400' },
  { key: 'SCREEN', label: 'Screening', color: 'border-cyan-800/40 bg-cyan-950/5', icon: UserCheck, textColor: 'text-cyan-400' },
  { key: 'TECH', label: 'Tech Round', color: 'border-brand-800/40 bg-brand-950/5', icon: Code, textColor: 'text-brand-400' },
  { key: 'HM', label: 'HM Interview', color: 'border-pink-800/40 bg-pink-950/5', icon: User, textColor: 'text-pink-400' },
  { key: 'OFFER', label: 'Offer', color: 'border-amber-800/40 bg-amber-950/5', icon: Award, textColor: 'text-amber-400 animate-pulse' },
  { key: 'ACCEPTED', label: 'Accepted', color: 'border-emerald-800/40 bg-emerald-950/5', icon: CheckCircle, textColor: 'text-emerald-400' },
  { key: 'REJECTED', label: 'Rejected', color: 'border-rose-950/50 bg-rose-950/5', icon: Skull, textColor: 'text-slate-500' }
];

export default function KanbanBoard({ applications, onCardClick }) {
  // Group applications by stage
  const grouped = STAGES.reduce((acc, stage) => {
    acc[stage.key] = [];
    return acc;
  }, {});

  applications.forEach((app) => {
    if (grouped[app.stage]) {
      grouped[app.stage].push(app);
    }
  });

  return (
    <div className="flex-1 flex overflow-x-auto gap-4 pb-6 pt-2 select-none w-full px-2 snap-x">
      {STAGES.map((stage) => {
        const stageApps = grouped[stage.key] || [];
        const StageIcon = stage.icon;

        return (
          <div
            key={stage.key}
            className={`flex-shrink-0 w-80 rounded-2xl border ${stage.color} flex flex-col h-[calc(100vh-270px)] min-h-[500px] snap-center overflow-hidden`}
          >
            {/* Column Header */}
            <div className="p-4 flex items-center justify-between border-b border-slate-900 bg-slate-950/50 backdrop-blur-sm">
              <div className="flex items-center gap-2">
                <div className={`p-1.5 rounded-lg bg-slate-900 border border-slate-800/60 ${stage.textColor}`}>
                  <StageIcon className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-white text-sm tracking-tight">{stage.label}</h3>
              </div>
              <span className="text-xs font-semibold px-2 py-0.5 bg-slate-900 border border-slate-800 rounded-full text-slate-400">
                {stageApps.length}
              </span>
            </div>

            {/* Cards List container */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3 bg-slate-950/20">
              {stageApps.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-4 border border-dashed border-slate-900/60 rounded-xl">
                  <p className="text-xs text-slate-600 font-medium">No applications</p>
                </div>
              ) : (
                stageApps.map((app) => (
                  <AppCard
                    key={app._id}
                    application={app}
                    onClick={() => onCardClick(app)}
                  />
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
