import React, { useState, useEffect } from 'react';
import {
  X, Briefcase, MapPin, DollarSign, Globe, Send, ClipboardList,
  Calendar, CheckSquare, Plus, Trash2, UserPlus, Phone, Mail,
  User, Check, BookOpen, Key, Download, RefreshCw, AlertCircle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const STAGES = ['SAVED', 'APPLIED', 'OA', 'SCREEN', 'TECH', 'HM', 'OFFER', 'REJECTED', 'ACCEPTED'];

export default function AppDrawer({ jobId, onClose, onRefresh }) {
  const { authFetch } = useAuth();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('details'); // 'details' | 'tasks' | 'notes'
  
  // Form states
  const [editMode, setEditMode] = useState(false);
  const [company, setCompany] = useState('');
  const [roleTitle, setRoleTitle] = useState('');
  const [location, setLocation] = useState('');
  const [source, setSource] = useState('');
  const [url, setUrl] = useState('');
  const [salary, setSalary] = useState('');
  const [stage, setStage] = useState('');
  const [jdText, setJdText] = useState('');

  // Subdocument inputs
  const [noteContent, setNoteContent] = useState('');
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDue, setTaskDue] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactTitle, setContactTitle] = useState('');

  const [extracting, setExtracting] = useState(false);

  // Fetch job details
  const fetchJobDetails = async () => {
    try {
      setLoading(true);
      const res = await authFetch(`/api/jobs/${jobId}`);
      if (res.ok) {
        const data = await res.json();
        setJob(data);
        // Initialize form
        setCompany(data.company);
        setRoleTitle(data.roleTitle);
        setLocation(data.location || '');
        setSource(data.source || '');
        setUrl(data.url || '');
        setSalary(data.salary || '');
        setStage(data.stage);
        setJdText(data.jdText || '');
      }
    } catch (err) {
      console.error('Error fetching job:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (jobId) {
      fetchJobDetails();
      setEditMode(false);
      setActiveTab('details');
    }
  }, [jobId]);

  const handleUpdateJob = async (e) => {
    if (e) e.preventDefault();
    try {
      const res = await authFetch(`/api/jobs/${jobId}`, {
        method: 'PUT',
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
        const updated = await res.json();
        setJob(updated);
        setEditMode(false);
        onRefresh();
      }
    } catch (err) {
      console.error('Error updating job:', err);
    }
  };

  const handleStageChange = async (newStage) => {
    setStage(newStage);
    try {
      const res = await authFetch(`/api/jobs/${jobId}`, {
        method: 'PUT',
        body: JSON.stringify({ stage: newStage })
      });
      if (res.ok) {
        const updated = await res.json();
        setJob(updated);
        onRefresh();
      }
    } catch (err) {
      console.error('Error updating stage:', err);
    }
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!noteContent.trim()) return;

    try {
      const res = await authFetch(`/api/jobs/${jobId}/notes`, {
        method: 'POST',
        body: JSON.stringify({ content: noteContent })
      });

      if (res.ok) {
        const updated = await res.json();
        setJob(updated);
        setNoteContent('');
      }
    } catch (err) {
      console.error('Error adding note:', err);
    }
  };

  const handleDeleteNote = async (noteId) => {
    try {
      const res = await authFetch(`/api/jobs/${jobId}/notes/${noteId}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        const updated = await res.json();
        setJob(updated);
      }
    } catch (err) {
      console.error('Error deleting note:', err);
    }
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!taskTitle.trim() || !taskDue) return;

    try {
      const res = await authFetch(`/api/jobs/${jobId}/tasks`, {
        method: 'POST',
        body: JSON.stringify({ title: taskTitle, dueAt: taskDue })
      });

      if (res.ok) {
        const updated = await res.json();
        setJob(updated);
        setTaskTitle('');
        setTaskDue('');
      }
    } catch (err) {
      console.error('Error adding task:', err);
    }
  };

  const handleToggleTask = async (taskId) => {
    try {
      const res = await authFetch(`/api/jobs/${jobId}/tasks/${taskId}`, {
        method: 'PATCH'
      });
      if (res.ok) {
        const updated = await res.json();
        setJob(updated);
      }
    } catch (err) {
      console.error('Error toggling task:', err);
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      const res = await authFetch(`/api/jobs/${jobId}/tasks/${taskId}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        const updated = await res.json();
        setJob(updated);
      }
    } catch (err) {
      console.error('Error deleting task:', err);
    }
  };

  const handleExportICS = (taskId) => {
    const token = localStorage.getItem('authToken');
    // Direct link click trigger to trigger download response
    const downloadUrl = `/api/jobs/${jobId}/tasks/${taskId}/ics`;
    
    // Create temporary link and download it
    const link = document.createElement('a');
    link.href = downloadUrl;
    // Embed authorization header inside headers by fetching or just linking with token as query params (or headers redirect if necessary)
    // Wait! Since standard browser link doesn't send Authorization Header, let's fetch it, create Blob URL, and download! This is clean and secure!
    fetch(downloadUrl, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(res => res.blob())
      .then(blob => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `job-reminder-${taskId}.ics`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);
      })
      .catch(err => console.error('Error downloading calendar file:', err));
  };

  const handleAddContact = async (e) => {
    e.preventDefault();
    if (!contactName.trim()) return;

    try {
      const res = await authFetch(`/api/jobs/${jobId}/contacts`, {
        method: 'POST',
        body: JSON.stringify({
          name: contactName,
          email: contactEmail,
          phone: contactPhone,
          title: contactTitle
        })
      });

      if (res.ok) {
        const updated = await res.json();
        setJob(updated);
        setContactName('');
        setContactEmail('');
        setContactPhone('');
        setContactTitle('');
      }
    } catch (err) {
      console.error('Error adding contact:', err);
    }
  };

  const handleDeleteContact = async (contactId) => {
    try {
      const res = await authFetch(`/api/jobs/${jobId}/contacts/${contactId}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        const updated = await res.json();
        setJob(updated);
      }
    } catch (err) {
      console.error('Error deleting contact:', err);
    }
  };

  const handleExtractSkills = async () => {
    setExtracting(true);
    try {
      const res = await authFetch(`/api/jobs/${jobId}/extract-skills`, {
        method: 'POST'
      });
      if (res.ok) {
        const updated = await res.json();
        setJob(updated);
      }
    } catch (err) {
      console.error('Error extracting skills:', err);
    } finally {
      setExtracting(false);
    }
  };

  const handleDeleteApplication = async () => {
    if (!window.confirm('Are you sure you want to delete this job application? This action cannot be undone.')) {
      return;
    }
    try {
      const res = await authFetch(`/api/jobs/${jobId}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        onRefresh();
        onClose();
      }
    } catch (err) {
      console.error('Error deleting job:', err);
    }
  };

  if (!jobId) return null;

  return (
    <div className="fixed inset-y-0 right-0 w-full md:w-[500px] bg-slate-900 border-l border-slate-800 shadow-2xl z-50 flex flex-col h-full transform transition-transform duration-300">
      
      {/* Drawer Header */}
      <div className="p-5 border-b border-slate-800/80 bg-slate-950/60 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Briefcase className="w-5 h-5 text-brand-400" />
          <div>
            <h3 className="font-extrabold text-white text-base tracking-tight truncate max-w-[280px]">
              {job ? job.roleTitle : 'Loading...'}
            </h3>
            <p className="text-slate-400 text-xs font-semibold">{job ? job.company : ''}</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {loading ? (
        <div className="flex-1 flex items-center justify-center bg-slate-950/10">
          <RefreshCw className="w-6 h-6 text-brand-500 animate-spin" />
        </div>
      ) : (
        <>
          {/* Tabs navigation */}
          <div className="flex border-b border-slate-800/50 bg-slate-950/20 text-sm">
            <button
              onClick={() => setActiveTab('details')}
              className={`flex-1 py-3 text-center font-bold tracking-tight border-b-2 transition-colors ${
                activeTab === 'details'
                  ? 'border-brand-500 text-brand-400 bg-brand-500/5'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              Details
            </button>
            <button
              onClick={() => setActiveTab('tasks')}
              className={`flex-1 py-3 text-center font-bold tracking-tight border-b-2 transition-colors ${
                activeTab === 'tasks'
                  ? 'border-brand-500 text-brand-400 bg-brand-500/5'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              Tasks & Contacts
            </button>
            <button
              onClick={() => setActiveTab('notes')}
              className={`flex-1 py-3 text-center font-bold tracking-tight border-b-2 transition-colors ${
                activeTab === 'notes'
                  ? 'border-brand-500 text-brand-400 bg-brand-500/5'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              JD & Notes
            </button>
          </div>

          {/* Scrollable Content Area */}
          <div className="flex-1 overflow-y-auto p-5 space-y-6">
            
            {/* 1. DETAILS TAB */}
            {activeTab === 'details' && (
              <div className="space-y-6">
                
                {/* Stage selector bar */}
                <div className="space-y-2">
                  <label className="text-slate-400 text-xs font-bold uppercase tracking-wider block">Application Status</label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {STAGES.map((s) => (
                      <button
                        key={s}
                        onClick={() => handleStageChange(s)}
                        className={`text-xs py-2 px-1 rounded-lg border font-semibold transition-all ${
                          job.stage === s
                            ? 'bg-brand-500/10 border-brand-500 text-brand-400 shadow-md shadow-brand-500/5'
                            : 'bg-slate-950/40 border-slate-800/80 text-slate-400 hover:text-white hover:border-slate-700'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Edit Form or Information Card */}
                {editMode ? (
                  <form onSubmit={handleUpdateJob} className="space-y-4 bg-slate-950/30 p-4 rounded-xl border border-slate-800">
                    <h4 className="text-xs font-bold uppercase tracking-wide text-brand-400">Edit Details</h4>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-slate-400 text-xs">Role Title</label>
                        <input
                          type="text"
                          required
                          value={roleTitle}
                          onChange={(e) => setRoleTitle(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg text-sm text-white focus:outline-none focus:border-brand-500"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-slate-400 text-xs">Company</label>
                        <input
                          type="text"
                          required
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg text-sm text-white focus:outline-none focus:border-brand-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-slate-400 text-xs">Location</label>
                        <input
                          type="text"
                          placeholder="e.g. SF, Remote"
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg text-sm text-slate-300 focus:outline-none focus:border-brand-500"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-slate-400 text-xs">Salary Note</label>
                        <input
                          type="text"
                          placeholder="e.g. $120k/yr"
                          value={salary}
                          onChange={(e) => setSalary(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg text-sm text-slate-300 focus:outline-none focus:border-brand-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-slate-400 text-xs">Application Source</label>
                        <input
                          type="text"
                          placeholder="e.g. LinkedIn"
                          value={source}
                          onChange={(e) => setSource(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg text-sm text-slate-300 focus:outline-none focus:border-brand-500"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-slate-400 text-xs">Job URL</label>
                        <input
                          type="url"
                          placeholder="https://..."
                          value={url}
                          onChange={(e) => setUrl(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg text-sm text-slate-300 focus:outline-none focus:border-brand-500"
                        />
                      </div>
                    </div>

                    <div className="flex gap-2 justify-end pt-2">
                      <button
                        type="button"
                        onClick={() => setEditMode(false)}
                        className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg text-xs text-slate-400 hover:text-white"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-3 py-1.5 bg-brand-500 hover:bg-brand-600 rounded-lg text-xs text-white font-semibold"
                      >
                        Save Changes
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="space-y-4 bg-slate-950/20 p-4 rounded-xl border border-slate-850">
                    <div className="flex justify-between items-start">
                      <h4 className="text-xs font-bold uppercase tracking-wide text-slate-400">Position Info</h4>
                      <button
                        onClick={() => setEditMode(true)}
                        className="text-xs font-semibold text-brand-400 hover:text-brand-300 hover:underline"
                      >
                        Edit Details
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="space-y-1">
                        <span className="text-xs text-slate-500 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" /> Location
                        </span>
                        <p className="text-slate-200 font-semibold">{job.location || 'N/A'}</p>
                      </div>
                      <div className="space-y-1">
                        <span className="text-xs text-slate-500 flex items-center gap-1">
                          <DollarSign className="w-3.5 h-3.5" /> Salary Note
                        </span>
                        <p className="text-slate-200 font-semibold">{job.salary || 'N/A'}</p>
                      </div>
                      <div className="space-y-1">
                        <span className="text-xs text-slate-500 flex items-center gap-1">
                          <Send className="w-3.5 h-3.5" /> Source
                        </span>
                        <p className="text-slate-200 font-semibold">{job.source || 'N/A'}</p>
                      </div>
                      <div className="space-y-1">
                        <span className="text-xs text-slate-500 flex items-center gap-1">
                          <Globe className="w-3.5 h-3.5" /> Job Listing Link
                        </span>
                        {job.url ? (
                          <a
                            href={job.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-brand-400 font-semibold hover:underline flex items-center gap-0.5 truncate max-w-[180px]"
                          >
                            Visit Website
                          </a>
                        ) : (
                          <p className="text-slate-200 font-semibold">N/A</p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Heuristic Skill extraction display */}
                <div className="space-y-3 bg-slate-950/20 p-4 rounded-xl border border-slate-850">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Key className="w-4 h-4 text-brand-400" />
                      <h4 className="text-sm font-bold text-white tracking-tight">ATS Skills Matcher</h4>
                    </div>
                    {job.jdText ? (
                      <button
                        onClick={handleExtractSkills}
                        disabled={extracting}
                        className="text-xs font-bold text-brand-400 hover:text-brand-300 flex items-center gap-1 border border-brand-500/20 px-2.5 py-1 rounded-lg hover:bg-slate-900 transition-colors"
                      >
                        <RefreshCw className={`w-3 h-3 ${extracting ? 'animate-spin' : ''}`} />
                        <span>Scan JD</span>
                      </button>
                    ) : null}
                  </div>

                  {!job.jdText ? (
                    <div className="p-3 bg-slate-900/60 border border-slate-800 rounded-lg flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-slate-500 mt-0.5 flex-shrink-0" />
                      <p className="text-xs text-slate-500 font-medium">
                        Paste the Job Description in the <b>JD & Notes</b> tab and scan to extract required tech skills automatically.
                      </p>
                    </div>
                  ) : job.skills && job.skills.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {job.skills.map((skill, index) => (
                        <span
                          key={index}
                          className="text-xs font-semibold bg-brand-500/10 border border-brand-500/20 text-brand-400 px-2.5 py-1 rounded-md"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-slate-500 italic">No matching skills detected in JD text. Press Scan JD to parse.</p>
                  )}
                </div>

                {/* Delete Application row */}
                <div className="pt-4 border-t border-slate-800/60">
                  <button
                    onClick={handleDeleteApplication}
                    className="w-full py-2.5 bg-red-950/10 border border-red-950/80 hover:bg-red-950/20 text-red-400 text-xs font-bold uppercase tracking-wider rounded-xl transition-all"
                  >
                    Delete Application
                  </button>
                </div>
              </div>
            )}

            {/* 2. TASKS & CONTACTS TAB */}
            {activeTab === 'tasks' && (
              <div className="space-y-6">
                
                {/* Tasks Section */}
                <div className="space-y-3">
                  <div className="flex items-center gap-1.5">
                    <ClipboardList className="w-4 h-4 text-brand-400" />
                    <h4 className="text-sm font-bold text-white tracking-tight">Action Items & Reminders</h4>
                  </div>

                  {/* Add Task input form */}
                  <form onSubmit={handleAddTask} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g. Schedule OA review"
                      required
                      value={taskTitle}
                      onChange={(e) => setTaskTitle(e.target.value)}
                      className="flex-1 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg text-xs text-slate-200 focus:outline-none focus:border-brand-500"
                    />
                    <input
                      type="datetime-local"
                      required
                      value={taskDue}
                      onChange={(e) => setTaskDue(e.target.value)}
                      className="bg-slate-900 border border-slate-800 px-2 py-1.5 rounded-lg text-xs text-slate-400 focus:outline-none focus:border-brand-500 w-36"
                    />
                    <button
                      type="submit"
                      className="p-2 bg-brand-500 hover:bg-brand-600 rounded-lg text-white font-bold"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </form>

                  {/* Tasks List */}
                  <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                    {job.tasks && job.tasks.length > 0 ? (
                      job.tasks.map((task) => {
                        const isOverdue = new Date(task.dueAt) < new Date() && !task.completed;
                        return (
                          <div
                            key={task._id}
                            className={`p-3 rounded-lg border flex items-center justify-between ${
                              task.completed
                                ? 'bg-slate-950/20 border-slate-900/60 opacity-60'
                                : isOverdue
                                ? 'bg-red-950/5 border-red-950/60'
                                : 'bg-slate-950/30 border-slate-800'
                            }`}
                          >
                            <div className="flex items-center gap-2.5 truncate mr-2">
                              <button
                                onClick={() => handleToggleTask(task._id)}
                                className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                                  task.completed
                                    ? 'bg-brand-500 border-brand-500 text-white'
                                    : 'border-slate-700 hover:border-brand-400'
                                }`}
                              >
                                {task.completed && <Check className="w-3.5 h-3.5" />}
                              </button>
                              <div className="truncate">
                                <p className={`text-xs font-semibold text-slate-200 truncate ${task.completed ? 'line-through' : ''}`}>
                                  {task.title}
                                </p>
                                <span className={`text-[10px] font-medium flex items-center gap-1 ${isOverdue ? 'text-red-400' : 'text-slate-500'}`}>
                                  <Calendar className="w-3 h-3" />
                                  <span>
                                    {new Date(task.dueAt).toLocaleString('en-US', {
                                      month: 'short',
                                      day: 'numeric',
                                      hour: 'numeric',
                                      minute: '2-digit'
                                    })}
                                  </span>
                                </span>
                              </div>
                            </div>

                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() => handleExportICS(task._id)}
                                title="Download Calendar Invite (.ics)"
                                className="p-1 rounded bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-brand-400 transition-colors"
                              >
                                <Download className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteTask(task._id)}
                                className="p-1 rounded bg-slate-900 border border-slate-800 hover:border-red-950/80 text-slate-500 hover:text-red-400 transition-colors"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      <p className="text-xs text-slate-500 italic text-center py-4 bg-slate-950/10 rounded-lg">No reminders scheduled yet.</p>
                    )}
                  </div>
                </div>

                {/* Contacts Section */}
                <div className="space-y-3 pt-4 border-t border-slate-800/40">
                  <div className="flex items-center gap-1.5">
                    <UserPlus className="w-4 h-4 text-brand-400" />
                    <h4 className="text-sm font-bold text-white tracking-tight">Key Contacts</h4>
                  </div>

                  {/* Add Contact form */}
                  <form onSubmit={handleAddContact} className="space-y-2.5 bg-slate-950/20 p-3 rounded-lg border border-slate-800/80">
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Contact Name"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        className="bg-slate-900 border border-slate-800 px-2.5 py-1.5 rounded-lg text-xs text-white focus:outline-none focus:border-brand-500"
                      />
                      <input
                        type="text"
                        placeholder="Title (e.g. Recruiter)"
                        value={contactTitle}
                        onChange={(e) => setContactTitle(e.target.value)}
                        className="bg-slate-900 border border-slate-800 px-2.5 py-1.5 rounded-lg text-xs text-white focus:outline-none focus:border-brand-500"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="email"
                        placeholder="Email Address"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        className="bg-slate-900 border border-slate-800 px-2.5 py-1.5 rounded-lg text-xs text-white focus:outline-none focus:border-brand-500"
                      />
                      <input
                        type="tel"
                        placeholder="Phone Number"
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        className="bg-slate-900 border border-slate-800 px-2.5 py-1.5 rounded-lg text-xs text-white focus:outline-none focus:border-brand-500"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-brand-400 hover:text-brand-300 text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add New Contact
                    </button>
                  </form>

                  {/* Contacts List */}
                  <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                    {job.contacts && job.contacts.length > 0 ? (
                      job.contacts.map((contact) => (
                        <div
                          key={contact._id}
                          className="p-3 bg-slate-950/30 border border-slate-850 rounded-lg flex items-start justify-between"
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-1.5">
                              <User className="w-3.5 h-3.5 text-brand-400" />
                              <p className="text-xs font-bold text-white">{contact.name}</p>
                              {contact.title && (
                                <span className="text-[10px] font-semibold bg-slate-900 text-slate-400 border border-slate-800 px-1.5 py-0.5 rounded">
                                  {contact.title}
                                </span>
                              )}
                            </div>
                            <div className="text-[10px] text-slate-500 space-y-0.5 pl-5">
                              {contact.email && (
                                <p className="flex items-center gap-1 hover:text-slate-300">
                                  <Mail className="w-3 h-3" />
                                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                                </p>
                              )}
                              {contact.phone && (
                                <p className="flex items-center gap-1 hover:text-slate-300">
                                  <Phone className="w-3 h-3" />
                                  <a href={`tel:${contact.phone}`}>{contact.phone}</a>
                                </p>
                              )}
                            </div>
                          </div>

                          <button
                            onClick={() => handleDeleteContact(contact._id)}
                            className="p-1 rounded bg-slate-900 border border-slate-800 hover:border-red-950/80 text-slate-500 hover:text-red-400 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-slate-500 italic text-center py-4 bg-slate-950/10 rounded-lg">No contacts tracked.</p>
                    )}
                  </div>
                </div>

              </div>
            )}

            {/* 3. JD & NOTES TAB */}
            {activeTab === 'notes' && (
              <div className="space-y-6">
                
                {/* JD Textarea Form */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4 text-brand-400" />
                      <h4 className="text-sm font-bold text-white tracking-tight">Job Description (JD)</h4>
                    </div>
                    <button
                      onClick={handleUpdateJob}
                      className="text-xs font-semibold text-brand-400 hover:underline"
                    >
                      Save JD Text
                    </button>
                  </div>
                  <textarea
                    rows={6}
                    placeholder="Copy/paste the job description here..."
                    value={jdText}
                    onChange={(e) => setJdText(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 p-3 rounded-xl text-xs text-slate-300 focus:outline-none focus:border-brand-500 leading-relaxed"
                  />
                </div>

                {/* Notes Section */}
                <div className="space-y-3 pt-4 border-t border-slate-800/40">
                  <h4 className="text-sm font-bold text-white tracking-tight">Application Notes</h4>
                  
                  {/* Add Note Input Form */}
                  <form onSubmit={handleAddNote} className="space-y-2">
                    <textarea
                      rows={2}
                      placeholder="Add interview reflections, feedback, or prep details..."
                      required
                      value={noteContent}
                      onChange={(e) => setNoteContent(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 p-2.5 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-brand-500 leading-relaxed"
                    />
                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="px-3 py-1.5 bg-slate-900 hover:bg-slate-850 border border-slate-850 text-brand-400 hover:text-brand-300 text-xs font-bold rounded-lg transition-colors flex items-center gap-1"
                      >
                        <Plus className="w-3.5 h-3.5" /> Save Note
                      </button>
                    </div>
                  </form>

                  {/* Notes List */}
                  <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
                    {job.notes && job.notes.length > 0 ? (
                      job.notes.map((note) => (
                        <div
                          key={note._id}
                          className="p-3 bg-slate-950/40 border border-slate-850 rounded-xl relative group-note"
                        >
                          <p className="text-xs text-slate-300 whitespace-pre-wrap leading-relaxed pr-6">{note.content}</p>
                          <div className="flex justify-between items-center mt-2.5 text-[9px] text-slate-500 font-semibold border-t border-slate-900/60 pt-2">
                            <span>
                              {new Date(note.createdAt).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                hour: 'numeric',
                                minute: '2-digit'
                              })}
                            </span>
                            <button
                              onClick={() => handleDeleteNote(note._id)}
                              className="text-slate-500 hover:text-red-400 font-semibold uppercase tracking-wider"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-slate-500 italic text-center py-4 bg-slate-950/10 rounded-lg">No notes added.</p>
                    )}
                  </div>
                </div>

              </div>
            )}

          </div>
        </>
      )}
    </div>
  );
}
