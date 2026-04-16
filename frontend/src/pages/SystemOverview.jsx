import { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Shield, MapPin, Battery, Wifi, Activity, Phone, Pill, PersonStanding,
  ShieldCheck, AlertTriangle, Navigation, Eye, PhoneCall, Video, Siren, RefreshCw
} from 'lucide-react';

function StatCard({ label, value, sub, color = 'blue', icon: Icon, delay = '' }) {
  return (
    <div className={`card animate-slide-up ${delay}`}>
      <div className="flex items-start justify-between mb-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center bg-${color}-50`}>
          <Icon className={`w-5 h-5 text-${color}-600`} />
        </div>
      </div>
      <p className={`text-3xl font-bold text-${color}-600 font-display`}>{value}</p>
      <p className="text-slate-700 font-semibold text-sm mt-0.5">{label}</p>
      {sub && <p className="text-slate-400 text-xs mt-0.5">{sub}</p>}
    </div>
  );
}

function ActivityItem({ item }) {
  const icons = { call: Phone, meds: Pill, motion: Activity };
  const Icon = icons[item.type] || Activity;
  return (
    <div className="flex items-start gap-3 py-3 border-b border-slate-50 last:border-0">
      <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center shrink-0 mt-0.5">
        <Icon className="w-4 h-4 text-blue-600" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-slate-800 font-semibold text-sm">{item.title}</p>
        <p className="text-slate-400 text-xs mt-0.5">{item.detail}</p>
      </div>
      <span className="text-slate-400 text-xs shrink-0">{item.time}</span>
    </div>
  );
}

export default function SystemOverview() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lastRefresh, setLastRefresh] = useState(new Date());

  const fetchData = async () => {
    try {
      const res = await axios.get('/api/overview');
      setData(res.data);
      setLastRefresh(new Date());
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  const d = data || {};

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 font-display">System Overview</h1>
          <p className="text-slate-500 text-sm mt-0.5">
            Protecting {d.seniorId === 'user-1' ? 'Dr. Eleanor Vance' : 'Senior User'} &nbsp;·&nbsp; Last synced {d.lastSynced}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-4 py-2 shadow-sm">
            <Battery className="w-4 h-4 text-emerald-600" />
            <span className="text-sm font-semibold text-slate-700">{d.battery}%</span>
          </div>
          <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-4 py-2 shadow-sm">
            <Wifi className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-semibold text-slate-700">{d.signal}</span>
          </div>
          <button onClick={fetchData}
            className="w-9 h-9 flex items-center justify-center bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition shadow-sm">
            <RefreshCw className="w-4 h-4 text-slate-500" />
          </button>
        </div>
      </div>

      {/* Safety Index + AI Threats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Safety Index */}
        <div className="card flex flex-col items-center justify-center py-8 animate-slide-up">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Safety Index</p>
          <div className="relative w-36 h-36">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="40" fill="none" stroke="#e2e8f0" strokeWidth="10" />
              <circle cx="50" cy="50" r="40" fill="none" stroke="#2563eb" strokeWidth="10"
                strokeDasharray={`${2 * Math.PI * 40 * (d.safetyIndex || 94) / 100} ${2 * Math.PI * 40}`}
                strokeLinecap="round" className="transition-all duration-1000" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold text-blue-600 font-display">{d.safetyIndex}%</span>
              <span className="text-xs font-semibold text-emerald-600 mt-0.5">{d.safetyStatus}</span>
            </div>
          </div>
          <p className="text-slate-400 text-xs text-center mt-4 max-w-[160px]">
            All vital signs and movement patterns are within normal historical ranges.
          </p>
        </div>

        {/* AI Threat Intelligence */}
        <div className="lg:col-span-2 card animate-slide-up delay-100">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-50 rounded-xl flex items-center justify-center">
                <Shield className="w-4 h-4 text-blue-600" />
              </div>
              <h2 className="font-bold text-slate-900 text-sm font-display">AI Threat Intelligence</h2>
            </div>
            <span className="status-badge bg-emerald-100 text-emerald-700">ACTIVE MONITORING</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-50 rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span className="font-semibold text-slate-800 text-sm">Comms Guard</span>
              </div>
              <p className="text-slate-500 text-xs leading-relaxed">{d.aiThreats?.commsGuard}</p>
            </div>
            <div className="bg-amber-50 rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                <span className="font-semibold text-slate-800 text-sm">Routine Check</span>
              </div>
              <p className="text-slate-500 text-xs leading-relaxed">{d.aiThreats?.routineCheck}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Live Geofence + Activity Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Geofence */}
        <div className="card animate-slide-up delay-200">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Navigation className="w-4 h-4 text-slate-600" />
              <h2 className="font-bold text-slate-900 text-sm font-display">Live Geofence</h2>
            </div>
            <span className="status-badge bg-emerald-100 text-emerald-700 flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse inline-block" />
              {d.locationStatus}
            </span>
          </div>
          {/* Map placeholder */}
          <div className="relative bg-gradient-to-br from-teal-50 to-blue-50 rounded-2xl h-52 overflow-hidden border border-slate-100">
            <div className="absolute inset-0 opacity-20"
              style={{ backgroundImage: 'linear-gradient(rgba(59,130,246,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.3) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
            {/* Roads */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 200" preserveAspectRatio="none">
              <line x1="0" y1="100" x2="400" y2="100" stroke="#fb923c" strokeWidth="8" opacity="0.5" />
              <line x1="200" y1="0" x2="200" y2="200" stroke="#94a3b8" strokeWidth="5" opacity="0.4" />
              <line x1="0" y1="60" x2="400" y2="60" stroke="#94a3b8" strokeWidth="3" opacity="0.3" />
              <line x1="120" y1="0" x2="120" y2="200" stroke="#94a3b8" strokeWidth="3" opacity="0.3" />
            </svg>
            {/* Safe zone circle */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 rounded-full border-4 border-blue-400/40 bg-blue-400/10 flex items-center justify-center">
                <div className="w-10 h-10 rounded-full border-4 border-blue-500/60 bg-blue-500/20 flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-400/50">
                    <div className="w-4 h-4 rounded-full bg-white border-2 border-blue-200" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p className="text-slate-500 text-xs text-center mt-3">{d.location} · {d.locationStatus?.toLowerCase()}</p>
        </div>

        {/* Activity Feed */}
        <div className="card animate-slide-up delay-300">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-slate-600" />
              <h2 className="font-bold text-slate-900 text-sm font-display">Live Activity Feed</h2>
            </div>
            <a href="/activity" className="text-xs text-blue-600 font-semibold hover:underline">View History</a>
          </div>
          <div>
            {(d.activityFeed || []).map(item => (
              <ActivityItem key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-slide-up delay-400">
        {[
          { label: 'Emergency Intervention', icon: Siren, color: 'red', bg: 'bg-red-600 hover:bg-red-700' },
          { label: 'Direct Line — Call Senior', icon: PhoneCall, color: 'blue', bg: 'bg-blue-600 hover:bg-blue-700' },
          { label: 'Visual Presence Video Check-in', icon: Video, color: 'slate', bg: 'bg-slate-700 hover:bg-slate-800' },
          { label: 'Crisis Mode — EMERGENCY SOS', icon: Siren, color: 'red', bg: 'bg-red-700 hover:bg-red-800' },
        ].map(({ label, icon: Icon, bg }) => (
          <button key={label}
            className={`${bg} text-white rounded-2xl py-4 px-4 flex flex-col items-center gap-2 transition-all duration-200 active:scale-95 shadow-sm`}>
            <Icon className="w-5 h-5" />
            <span className="text-xs font-semibold text-center leading-tight">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
