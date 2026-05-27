import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from 'recharts';
import { BarChart3, TrendingUp, Calendar, Award, RefreshCw } from 'lucide-react';

const COLORS = ['#475569', '#6366f1', '#a855f7', '#06b6d4', '#0c90eb', '#ec4899', '#f59e0b', '#10b981', '#64748b'];

export default function Reports() {
  const { authFetch } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await authFetch('/api/stats/dashboard');
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (err) {
      console.error('Error fetching stats:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-slate-950">
        <RefreshCw className="w-8 h-8 text-brand-500 animate-spin" />
      </div>
    );
  }

  // Pre-process funnel data for Bar Chart
  const funnelData = stats ? Object.entries(stats.funnel).map(([key, val]) => ({
    stage: key,
    applications: val
  })) : [];

  return (
    <div className="flex-1 bg-slate-950 p-6 relative overflow-y-auto">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-brand-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto space-y-6 z-10 relative">
        
        {/* Header */}
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <BarChart3 className="w-8 h-8 text-brand-500" />
            <span>Reports & Analytics</span>
          </h1>
          <p className="text-slate-400 text-xs font-semibold">Analytical summary of your job hunting conversion metrics</p>
        </div>

        {/* Small metric highlights row */}
        {stats && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="glass p-5 rounded-2xl border border-slate-900 flex items-center gap-4">
              <div className="p-3 bg-brand-500/10 border border-brand-500/20 text-brand-400 rounded-xl">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Response Rate</span>
                <h4 className="text-2xl font-extrabold text-white">{stats.responseRate}%</h4>
              </div>
            </div>

            <div className="glass p-5 rounded-2xl border border-slate-900 flex items-center gap-4">
              <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-xl">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Total Applications</span>
                <h4 className="text-2xl font-extrabold text-white">{stats.totalApplications}</h4>
              </div>
            </div>

            <div className="glass p-5 rounded-2xl border border-slate-900 flex items-center gap-4">
              <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-xl">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Offer Conversions</span>
                <h4 className="text-2xl font-extrabold text-white">{stats.conversionRate}%</h4>
              </div>
            </div>
          </div>
        )}

        {stats && stats.totalApplications === 0 ? (
          <div className="glass p-12 rounded-2xl border border-slate-800 text-center space-y-3">
            <p className="text-slate-400 text-sm font-semibold">No analytical data available.</p>
            <p className="text-xs text-slate-600 max-w-sm mx-auto">
              Add some job applications and transition them to active interview stages in your Dashboard to unlock funnel reports.
            </p>
          </div>
        ) : (
          stats && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Funnel Conversions Card */}
              <div className="glass p-5 rounded-2xl border border-slate-800 flex flex-col h-[350px]">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4">Pipeline Funnel Distribution</h3>
                <div className="flex-1 w-full text-xs">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={funnelData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                      <XAxis dataKey="stage" stroke="#475569" fontSize={10} />
                      <YAxis stroke="#475569" fontSize={10} allowDecimals={false} />
                      <Tooltip
                        contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px' }}
                        itemStyle={{ color: '#fff' }}
                        labelStyle={{ color: '#94a3b8', fontWeight: 'bold' }}
                      />
                      <Bar dataKey="applications" radius={[4, 4, 0, 0]}>
                        {funnelData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Application Velocity Card */}
              <div className="glass p-5 rounded-2xl border border-slate-800 flex flex-col h-[350px]">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4">Weekly Application Velocity</h3>
                <div className="flex-1 w-full text-xs">
                  {stats.velocity && stats.velocity.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={stats.velocity} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                        <XAxis dataKey="week" stroke="#475569" fontSize={10} />
                        <YAxis stroke="#475569" fontSize={10} allowDecimals={false} />
                        <Tooltip
                          contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px' }}
                          itemStyle={{ color: '#fff' }}
                          labelStyle={{ color: '#94a3b8', fontWeight: 'bold' }}
                        />
                        <Line
                          type="monotone"
                          dataKey="count"
                          stroke="#0c90eb"
                          strokeWidth={2}
                          dot={{ fill: '#36a9fc', strokeWidth: 2 }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="h-full flex items-center justify-center text-center">
                      <p className="text-xs text-slate-600">No application submissions recorded in the last 8 weeks.</p>
                    </div>
                  )}
                </div>
              </div>

            </div>
          )
        )}

      </div>
    </div>
  );
}
