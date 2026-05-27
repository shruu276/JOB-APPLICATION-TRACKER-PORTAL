import React from 'react';
import { Calendar, Briefcase, MapPin, CheckSquare, MessageSquare, ArrowRight } from 'lucide-react';

export default function AppCard({ application, onClick }) {
  const {
    company,
    roleTitle,
    location,
    source,
    tasks = [],
    notes = [],
    updatedAt
  } = application;

  const pendingTasks = tasks.filter(t => !t.completed).length;
  const lastUpdated = new Date(updatedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric'
  });

  return (
    <div
      onClick={onClick}
      className="glass glass-hover p-4 rounded-xl cursor-pointer select-none group border border-slate-800 hover:border-brand-500/20"
    >
      <div className="flex justify-between items-start mb-2">
        <h4 className="font-bold text-white text-base leading-tight group-hover:text-brand-400 transition-colors">
          {roleTitle}
        </h4>
        <span className="text-xs text-slate-500 font-medium whitespace-nowrap bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
          {lastUpdated}
        </span>
      </div>

      <p className="text-slate-300 text-sm font-semibold flex items-center gap-1.5 mb-3">
        <Briefcase className="w-3.5 h-3.5 text-brand-400" />
        <span>{company}</span>
      </p>

      {/* Badges line */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {location && (
          <span className="flex items-center gap-1 text-[11px] font-medium bg-slate-900 border border-slate-800 text-slate-400 px-2 py-0.5 rounded-full">
            <MapPin className="w-3 h-3 text-slate-500" />
            <span>{location}</span>
          </span>
        )}
        {source && (
          <span className="text-[11px] font-medium bg-slate-900/50 border border-slate-800/80 text-brand-400/80 px-2 py-0.5 rounded-full">
            {source}
          </span>
        )}
      </div>

      {/* Footer stats icons */}
      <div className="flex items-center justify-between border-t border-slate-800/60 pt-3 text-xs text-slate-500">
        <div className="flex items-center gap-3">
          {tasks.length > 0 && (
            <span className={`flex items-center gap-1 font-medium ${pendingTasks > 0 ? 'text-brand-400' : 'text-slate-500'}`}>
              <CheckSquare className="w-3.5 h-3.5" />
              <span>{pendingTasks} remaining</span>
            </span>
          )}
          {notes.length > 0 && (
            <span className="flex items-center gap-1 font-medium text-slate-500">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>{notes.length} notes</span>
            </span>
          )}
        </div>
        <span className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300 flex items-center gap-0.5 text-brand-400 font-semibold">
          <span>Manage</span>
          <ArrowRight className="w-3 h-3" />
        </span>
      </div>
    </div>
  );
}
