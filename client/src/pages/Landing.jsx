import React from 'react';
import { Link } from 'react-router-dom';
import { Target, CheckCircle2, Star, Calendar, Sparkles, Layout, BarChart3, ArrowRight } from 'lucide-react';

export default function Landing() {
  return (
    <div className="relative flex-1 bg-slate-950 overflow-hidden flex flex-col justify-center">
      {/* Background Decorative Glow Circles */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-brand-500/10 blur-[120px] pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[350px] h-[350px] rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none animate-pulse-glow" />

      {/* Hero Container */}
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-24 text-center space-y-8 z-10">
        
        {/* Course Project Badge */}
        <div className="inline-flex items-center gap-1.5 bg-slate-900 border border-slate-800 text-brand-400 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider animate-bounce">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Full Stack Course Project Showcase</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-none max-w-4xl mx-auto">
          Ditch the Spreadsheet. <br />
          Track Jobs with <span className="bg-gradient-to-r from-brand-400 to-indigo-400 bg-clip-text text-transparent">CareerPulse.</span>
        </h1>

        {/* Hero Subtitle */}
        <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          An industry-grade career dashboard mapping job applications, interview timelines, reminders, and contacts—plus heuristic resume keyword matcher tools.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link
            to="/register"
            className="w-full sm:w-auto px-8 py-3.5 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl shadow-lg shadow-brand-500/20 hover:shadow-brand-500/30 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <span>Start Tracking Free</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/login"
            className="w-full sm:w-auto px-8 py-3.5 bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 font-bold rounded-xl transition-all flex items-center justify-center"
          >
            Sign In to Account
          </Link>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-16 text-left">
          
          <div className="glass p-6 rounded-2xl border border-slate-800 hover:border-slate-700/80 transition-all">
            <div className="p-3 bg-brand-500/10 border border-brand-500/20 text-brand-400 rounded-xl w-fit mb-4">
              <Layout className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-base mb-2">Visual Kanban Pipeline</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Track applications dynamically through key recruitment phases: Saved, Applied, OA, screening, technical tests, HM calls, and offers.
            </p>
          </div>

          <div className="glass p-6 rounded-2xl border border-slate-800 hover:border-slate-700/80 transition-all">
            <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-xl w-fit mb-4">
              <Calendar className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-base mb-2">Timeline Tasks & ICS Export</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Log OA tests, coding challenges, and mock updates. Generate calendar-compatible `.ics` invites to synch reminders directly into your mail app.
            </p>
          </div>

          <div className="glass p-6 rounded-2xl border border-slate-800 hover:border-slate-700/80 transition-all">
            <div className="p-3 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-xl w-fit mb-4">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-base mb-2">Resume Keyword Scanning</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Leverage local NLP regex skill matchers. Paste job description summaries to scan, highlight, and track core technical skill gaps.
            </p>
          </div>

        </div>

      </div>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-900 bg-slate-950/80 py-6 text-center text-xs text-slate-600 font-medium z-10">
        <p>&copy; 2026 CareerPulse Job Application Tracker. Made for portfolios and academic review.</p>
      </footer>
    </div>
  );
}
