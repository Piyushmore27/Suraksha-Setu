import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Shield, LayoutDashboard, Activity, Brain, Users,
  Settings, LogOut, Bell, Search, Siren, ChevronRight, Wifi
} from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { to: '/overview',  icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/activity',  icon: Activity,        label: 'Activity Feed' },
  { to: '/insights',  icon: Brain,           label: 'AI Insights' },
  { to: '/contacts',  icon: Users,           label: 'Trusted Contacts' },
  { to: '/settings',  icon: Settings,        label: 'Settings' },
];

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [emergencyActive, setEmergencyActive] = useState(false);
  const [showEmergencyModal, setShowEmergencyModal] = useState(false);

  const handleLogout = () => { logout(); navigate('/login'); };

  const triggerEmergency = () => {
    setEmergencyActive(true);
    setShowEmergencyModal(true);
    setTimeout(() => setEmergencyActive(false), 5000);
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-100 flex flex-col shrink-0 shadow-sm">
        {/* Brand */}
        <div className="px-5 py-5 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center shadow-md shadow-blue-200">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-bold text-slate-900 text-sm font-display leading-tight">Suraksha Setu</p>
              <p className="text-xs text-blue-600 font-medium">Guardian Platform</p>
            </div>
          </div>
        </div>

        {/* User card */}
        <div className="px-4 py-4 border-b border-slate-100">
          <div className="bg-slate-50 rounded-2xl p-3 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shrink-0">
              {user?.name?.[0] || 'U'}
            </div>
            <div className="min-w-0">
              <p className="text-slate-900 font-semibold text-xs truncate">{user?.name}</p>
              <div className="flex items-center gap-1 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs text-slate-500 capitalize">{user?.role}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Status */}
        <div className="px-4 py-3 border-b border-slate-100">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">SYSTEM STATUS</span>
            <div className="flex items-center gap-1.5">
              <Wifi className="w-3 h-3 text-emerald-500" />
              <span className="text-xs font-semibold text-emerald-600">Active</span>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink key={to} to={to}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? 'active' : ''}`
              }>
              <Icon className="w-4 h-4 shrink-0" />
              <span className="flex-1">{label}</span>
              <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition" />
            </NavLink>
          ))}
        </nav>

        {/* Emergency + Logout */}
        <div className="px-3 py-4 border-t border-slate-100 space-y-2">
          <button onClick={triggerEmergency}
            className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm transition-all duration-200 ${
              emergencyActive
                ? 'bg-red-600 text-white animate-pulse'
                : 'bg-red-50 text-red-600 hover:bg-red-600 hover:text-white border border-red-200'
            }`}>
            <Siren className="w-4 h-4" />
            Emergency SOS
          </button>
          <button onClick={handleLogout}
            className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition text-sm font-medium">
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="bg-white border-b border-slate-100 px-6 py-3.5 flex items-center justify-between shrink-0 shadow-sm">
          <div className="relative w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              placeholder="Search safety logs…"
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition"
            />
          </div>
          <div className="flex items-center gap-3">
            <button className="relative w-9 h-9 flex items-center justify-center rounded-xl hover:bg-slate-100 transition">
              <Bell className="w-4.5 h-4.5 text-slate-500" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </button>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm cursor-pointer">
              {user?.name?.[0] || 'U'}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>

      {/* Emergency Modal */}
      {showEmergencyModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center animate-fade-in"
          onClick={() => setShowEmergencyModal(false)}>
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full mx-4 shadow-2xl animate-slide-up" onClick={e => e.stopPropagation()}>
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Siren className="w-8 h-8 text-red-600 animate-pulse" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 font-display">Emergency SOS</h2>
              <p className="text-slate-500 mt-2 text-sm">Alert sent to all trusted contacts. Help is on the way.</p>
              <div className="mt-4 bg-red-50 rounded-2xl p-4 text-left space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                  <span className="text-xs text-slate-600">Ananya Sharma notified</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                  <span className="text-xs text-slate-600">Dr. Vikram Mehra alerted</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                  <span className="text-xs text-slate-600">Location shared with guardians</span>
                </div>
              </div>
              <button onClick={() => setShowEmergencyModal(false)}
                className="mt-5 w-full btn-primary">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
