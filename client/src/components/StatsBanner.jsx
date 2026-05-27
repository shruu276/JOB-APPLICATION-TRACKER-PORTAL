import React from 'react';
import { Layers, CheckCircle2, TrendingUp, Award } from 'lucide-react';

export default function StatsBanner({ stats }) {
  const { totalApplications = 0, responseRate = 0, conversionRate = 0, funnel = {} } = stats || {};

  const activeInterviews = (funnel.OA || 0) + (funnel.SCREEN || 0) + (funnel.TECH || 0) + (funnel.HM || 0);
  const offersCount = (funnel.OFFER || 0) + (funnel.ACCEPTED || 0);

  const metrics = [
    {
      title: 'Total Applications',
      value: totalApplications,
      subtitle: `${funnel.SAVED || 0} Drafted / Saved`,
      icon: Layers,
      colorClass: 'text-indigo-400',
      bgGlow: 'from-indigo-500/10 to-indigo-500/0',
      borderColor: 'group-hover:border-indigo-500/30'
    },
    {
      title: 'Response Rate',
      value: `${responseRate}%`,
      subtitle: 'Applications proceeding to OA/Interviews',
      icon: TrendingUp,
      colorClass: 'text-emerald-400',
      bgGlow: 'from-emerald-500/10 to-emerald-500/0',
      borderColor: 'group-hover:border-emerald-500/30'
    },
    {
      title: 'Interviews Scheduled',
      value: activeInterviews,
      subtitle: 'Active rounds (OA, Screen, Tech, HM)',
      icon: CheckCircle2,
      colorClass: 'text-brand-400',
      bgGlow: 'from-brand-500/10 to-brand-500/0',
      borderColor: 'group-hover:border-brand-500/30'
    },
    {
      title: 'Offers Secured',
      value: offersCount,
      subtitle: `Conversion Rate: ${conversionRate}%`,
      icon: Award,
      colorClass: 'text-amber-400',
      bgGlow: 'from-amber-500/10 to-amber-500/0',
      borderColor: 'group-hover:border-amber-500/30'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
      {metrics.map((m, idx) => {
        const Icon = m.icon;
        return (
          <div
            key={idx}
            className="group relative glass rounded-2xl p-5 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-slate-700/50 hover:shadow-lg"
          >
            {/* Background Glow */}
            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${m.bgGlow} rounded-bl-full pointer-events-none transition-all duration-300 group-hover:scale-110`} />

            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">{m.title}</p>
                <h3 className="text-3xl font-extrabold text-white tracking-tight">{m.value}</h3>
              </div>
              <div className={`p-2 rounded-xl bg-slate-900 border border-slate-800 ${m.colorClass} group-hover:scale-110 transition-transform`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>

            <p className="text-slate-500 text-xs mt-4 font-medium flex items-center gap-1">
              <span>{m.subtitle}</span>
            </p>
          </div>
        );
      })}
    </div>
  );
}
