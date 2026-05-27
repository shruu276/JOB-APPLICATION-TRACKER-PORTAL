import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Target, LayoutDashboard, BarChart3, LogOut, User, LogIn, UserPlus } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="glass sticky top-0 z-40 w-full px-6 py-4 flex items-center justify-between border-b border-slate-800 backdrop-blur-md">
      {/* Brand logo */}
      <Link to="/" className="flex items-center gap-2 font-bold text-xl tracking-tight text-white hover:opacity-90">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-600 to-brand-400 flex items-center justify-center shadow-lg shadow-brand-500/20">
          <Target className="w-5 h-5 text-white" />
        </div>
        <span>Career<span className="text-brand-400 font-extrabold">Pulse</span></span>
      </Link>

      {/* Navigation Links */}
      {user && (
        <div className="hidden md:flex items-center gap-6">
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `flex items-center gap-1.5 text-sm font-medium transition-colors ${
                isActive ? 'text-brand-400' : 'text-slate-400 hover:text-white'
              }`
            }
          >
            <LayoutDashboard className="w-4 h-4" />
            Dashboard
          </NavLink>
          <NavLink
            to="/reports"
            className={({ isActive }) =>
              `flex items-center gap-1.5 text-sm font-medium transition-colors ${
                isActive ? 'text-brand-400' : 'text-slate-400 hover:text-white'
              }`
            }
          >
            <BarChart3 className="w-4 h-4" />
            Reports & Analytics
          </NavLink>
        </div>
      )}

      {/* User Actions */}
      <div className="flex items-center gap-4">
        {user ? (
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-full text-sm font-medium text-slate-300">
              <User className="w-3.5 h-3.5 text-brand-400" />
              <span>{user.name}</span>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 text-sm font-medium text-slate-400 hover:text-red-400 transition-colors py-1.5 px-3 rounded-lg hover:bg-slate-900 border border-transparent hover:border-slate-800"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-900 px-4 py-2 rounded-xl transition-all border border-transparent hover:border-slate-800"
            >
              <LogIn className="w-4 h-4" />
              <span>Sign In</span>
            </Link>
            <Link
              to="/register"
              className="flex items-center gap-1.5 text-sm font-semibold bg-brand-500 hover:bg-brand-600 text-white px-4 py-2 rounded-xl transition-all shadow-md shadow-brand-500/10 hover:shadow-brand-500/20 active:scale-95"
            >
              <UserPlus className="w-4 h-4" />
              <span>Get Started</span>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
