import React, { useState } from 'react';
import { X, Briefcase, Plus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const STAGES = [
  { key: 'SAVED', label: 'Saved' },
  { key: 'APPLIED', label: 'Applied' },
  { key: 'OA', label: 'OA / Test' },
  { key: 'SCREEN', label: 'Screening' },
  { key: 'TECH', label: 'Tech Round' },
  { key: 'HM', label: 'HM Interview' },
  { key: 'OFFER', label: 'Offer' }
];

export default function AddAppModal({ isOpen, onClose, onRefresh }) {
  const { authFetch } = useAuth();
  
  // Form states
  const [company, setCompany] = useState('');
  const [roleTitle, setRoleTitle] = useState('');
  const [location, setLocation] = useState('');
  const [source, setSource] = useState('LinkedIn');
  const [url, setUrl] = useState('');
  const [salary, setSalary] = useState('');
  const [stage, setStage] = useState('SAVED');
  const [jdText, setJdText] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!company || !roleTitle) {
      setError('Company and Role Title are required');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await authFetch('/api/jobs', {
        method: 'POST',
        body: JSON.stringify({
          company,
          roleTitle,
          location,
          source,
          url,
          salary,
          stage,
          jdText
        })
      });

      if (res.ok) {
        // Reset form
        setCompany('');
        setRoleTitle('');
        setLocation('');
        setSource('LinkedIn');
        setUrl('');
        setSalary('');
        setStage('SAVED');
        setJdText('');
        onRefresh();
        onClose();
      } else {
        const data = await res.json();
        setError(data.message || 'Failed to create application');
      }
    } catch (err) {
      setError('Network error, please try again');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="p-5 border-b border-slate-800/80 bg-slate-950/60 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Plus className="w-5 h-5 text-brand-400" />
            <h3 className="font-extrabold text-white text-base tracking-tight">Add Job Application</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body / Form */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 space-y-4">
          {error && (
            <div className="p-3 bg-red-950/20 border border-red-900/40 rounded-xl text-xs text-red-400 font-medium">
              {error}
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-slate-400 text-xs font-bold uppercase tracking-wide">Role Title *</label>
              <input
                type="text"
                required
                placeholder="e.g. Software Engineer"
                value={roleTitle}
                onChange={(e) => setRoleTitle(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 px-3 py-2 rounded-xl text-sm text-white focus:outline-none focus:border-brand-500"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-slate-400 text-xs font-bold uppercase tracking-wide">Company *</label>
              <input
                type="text"
                required
                placeholder="e.g. Google"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 px-3 py-2 rounded-xl text-sm text-white focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-slate-400 text-xs font-bold uppercase tracking-wide">Location</label>
              <input
                type="text"
                placeholder="e.g. New York, Remote"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 px-3 py-2 rounded-xl text-sm text-slate-300 focus:outline-none focus:border-brand-500"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-slate-400 text-xs font-bold uppercase tracking-wide">Salary Note</label>
              <input
                type="text"
                placeholder="e.g. $130,000/yr"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 px-3 py-2 rounded-xl text-sm text-slate-300 focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-slate-400 text-xs font-bold uppercase tracking-wide">Source</label>
              <input
                type="text"
                placeholder="e.g. LinkedIn, Referral"
                value={source}
                onChange={(e) => setSource(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 px-3 py-2 rounded-xl text-sm text-slate-300 focus:outline-none focus:border-brand-500"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-slate-400 text-xs font-bold uppercase tracking-wide">Job Post URL</label>
              <input
                type="url"
                placeholder="https://company.com/careers"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 px-3 py-2 rounded-xl text-sm text-slate-300 focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-slate-400 text-xs font-bold uppercase tracking-wide">Initial Stage</label>
            <select
              value={stage}
              onChange={(e) => setStage(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 px-3 py-2 rounded-xl text-sm text-slate-300 focus:outline-none focus:border-brand-500 appearance-none cursor-pointer"
            >
              {STAGES.map(s => (
                <option key={s.key} value={s.key} className="bg-slate-900">{s.label}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-slate-400 text-xs font-bold uppercase tracking-wide">Job Description (JD)</label>
            <textarea
              rows={4}
              placeholder="Paste Job Description text here to extract skill matching keywords later..."
              value={jdText}
              onChange={(e) => setJdText(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 p-3 rounded-xl text-xs text-slate-300 focus:outline-none focus:border-brand-500 leading-relaxed"
            />
          </div>

          {/* Modal Actions */}
          <div className="flex gap-2 justify-end pt-3 border-t border-slate-800/60">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="px-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-brand-500 hover:bg-brand-600 rounded-xl text-sm text-white font-semibold flex items-center gap-1 shadow-md shadow-brand-500/10 hover:shadow-brand-500/20 active:scale-95 transition-all"
            >
              <span>{loading ? 'Creating...' : 'Create Application'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
