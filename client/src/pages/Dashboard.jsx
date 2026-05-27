import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import StatsBanner from '../components/StatsBanner';
import KanbanBoard from '../components/KanbanBoard';
import AppDrawer from '../components/AppDrawer';
import AddAppModal from '../components/AddAppModal';
import { Plus, Search, Filter, RefreshCw, XCircle } from 'lucide-react';

export default function Dashboard() {
  const { authFetch } = useAuth();
  
  // Dashboard lists and summaries
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState(null);
  
  // Loading and filtering states
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedStage, setSelectedStage] = useState('');

  // Modals & overlay states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState(null);

  // Fetch all applications and metrics
  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // 1. Get job applications list with query filters
      let jobsUrl = `/api/jobs?search=${encodeURIComponent(search)}`;
      if (selectedStage) {
        jobsUrl += `&stage=${selectedStage}`;
      }
      const jobsRes = await authFetch(jobsUrl);
      const jobsData = await jobsRes.json();
      
      if (jobsRes.ok) {
        setApplications(jobsData);
      }

      // 2. Get metrics stats
      const statsRes = await authFetch('/api/stats/dashboard');
      const statsData = await statsRes.json();
      if (statsRes.ok) {
        setStats(statsData);
      }

    } catch (err) {
      console.error('Error fetching dashboard statistics:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [search, selectedStage]);

  const handleCardClick = (app) => {
    setSelectedJobId(app._id);
  };

  const handleCloseDrawer = () => {
    setSelectedJobId(null);
  };

  const handleRefresh = () => {
    fetchDashboardData();
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-slate-950 p-6 relative">
      
      {/* Background radial accent glow */}
      <div className="absolute top-0 right-0 w-[400px] h-[300px] bg-brand-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Main Page scroll wrapper */}
      <div className="max-w-[1600px] w-full mx-auto flex-1 flex flex-col gap-6 min-h-0">
        
        {/* Row 1: Header and Add button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-extrabold text-white tracking-tight">Job Search Board</h1>
            <p className="text-slate-400 text-xs font-semibold">Track recruitment phases, interview reminders, and contact details</p>
          </div>
          
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center justify-center gap-1.5 px-4 py-2.5 bg-brand-500 hover:bg-brand-600 text-white text-sm font-bold rounded-xl shadow-lg shadow-brand-500/10 hover:shadow-brand-500/20 active:scale-95 transition-all w-full sm:w-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Add Job Application</span>
          </button>
        </div>

        {/* Row 2: Metrics stats */}
        {stats && <StatsBanner stats={stats} />}

        {/* Row 3: Filter Tools and query search */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-900/40 p-3 rounded-2xl border border-slate-900">
          
          {/* Search text box */}
          <div className="relative w-full sm:max-w-xs">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 pointer-events-none">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Search role, company name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800/80 pl-9 pr-3 py-2 rounded-xl text-xs text-white focus:outline-none focus:border-brand-500 placeholder-slate-600"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-500 hover:text-slate-300"
              >
                <XCircle className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Quick status dropdown */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Filter className="w-3.5 h-3.5 text-slate-500" />
            <select
              value={selectedStage}
              onChange={(e) => setSelectedStage(e.target.value)}
              className="bg-slate-950 border border-slate-800/80 px-3 py-2 rounded-xl text-xs text-slate-400 focus:outline-none focus:border-brand-500 appearance-none pr-8 relative cursor-pointer font-semibold"
            >
              <option value="">All Workflow Columns</option>
              <option value="SAVED">Saved</option>
              <option value="APPLIED">Applied</option>
              <option value="OA">OA / Test</option>
              <option value="SCREEN">Screening</option>
              <option value="TECH">Tech Round</option>
              <option value="HM">HM Interview</option>
              <option value="OFFER">Offer</option>
              <option value="ACCEPTED">Accepted</option>
              <option value="REJECTED">Rejected</option>
            </select>
          </div>

        </div>

        {/* Row 4: Core Kanban board column mapping */}
        {loading && applications.length === 0 ? (
          <div className="flex-1 flex items-center justify-center min-h-[400px]">
            <RefreshCw className="w-8 h-8 text-brand-500 animate-spin" />
          </div>
        ) : (
          <div className="flex-1 min-h-0 flex overflow-hidden">
            <KanbanBoard
              applications={applications}
              onCardClick={handleCardClick}
            />
          </div>
        )}

      </div>

      {/* Slide-out details drawer */}
      {selectedJobId && (
        <div className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-[2px]" onClick={handleCloseDrawer}>
          <div onClick={(e) => e.stopPropagation()}>
            <AppDrawer
              jobId={selectedJobId}
              onClose={handleCloseDrawer}
              onRefresh={handleRefresh}
            />
          </div>
        </div>
      )}

      {/* Add App overlays modal */}
      <AddAppModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onRefresh={handleRefresh}
      />

    </div>
  );
}
