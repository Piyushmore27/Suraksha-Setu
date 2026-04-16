import { useEffect, useState } from 'react';
import axios from 'axios';
import { Activity, AlertTriangle, CheckCircle, ShieldX, Phone, MessageSquare, RefreshCw } from 'lucide-react';

const severityConfig = {
  high: { bg: 'bg-red-50', border: 'border-red-200', dot: 'bg-red-500', badge: 'bg-red-100 text-red-700' },
  medium: { bg: 'bg-amber-50', border: 'border-amber-200', dot: 'bg-amber-500', badge: 'bg-amber-100 text-amber-700' },
  low: { bg: 'bg-emerald-50', border: 'border-emerald-200', dot: 'bg-emerald-500', badge: 'bg-emerald-100 text-emerald-700' },
};

const statusConfig = {
  ALERT: { icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-100' },
  SAFE: { icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-100' },
  BLOCKED: { icon: ShieldX, color: 'text-amber-600', bg: 'bg-amber-100' },
  'GUARDIAN INTERVENED': { icon: Activity, color: 'text-blue-600', bg: 'bg-blue-100' },
};

export default function ActivityFeed() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  const fetchActivities = async () => {
    try {
      const res = await axios.get('/api/activity');
      setActivities(res.data);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchActivities(); }, []);

  const filtered = filter === 'all' ? activities
    : activities.filter(a => a.severity === filter);

  const counts = {
    all: activities.length,
    high: activities.filter(a => a.severity === 'high').length,
    medium: activities.filter(a => a.severity === 'medium').length,
    low: activities.filter(a => a.severity === 'low').length,
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 font-display">Activity Feed</h1>
          <p className="text-slate-500 text-sm mt-0.5">Real-time monitoring of calls, messages & system events</p>
        </div>
        <button onClick={fetchActivities}
          className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition shadow-sm">
          <RefreshCw className="w-4 h-4" />
          Refresh
        </button>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 flex-wrap">
        {[
          { key: 'all', label: 'All Events' },
          { key: 'high', label: 'High Risk' },
          { key: 'medium', label: 'Medium' },
          { key: 'low', label: 'Safe' },
        ].map(({ key, label }) => (
          <button key={key} onClick={() => setFilter(key)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
              filter === key
                ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}>
            {label}
            <span className={`ml-2 text-xs px-1.5 py-0.5 rounded-full ${filter === key ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'}`}>
              {counts[key]}
            </span>
          </button>
        ))}
      </div>

      {/* High risk alert banner */}
      {activities.some(a => a.severity === 'high' && (a.status === 'ALERT')) && (
        <div className="bg-red-600 rounded-2xl p-5 flex items-center justify-between animate-slide-up">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-white font-bold">High Risk Detected — 82%</p>
              <p className="text-red-200 text-sm">Suspected Impersonation Scam: Outbound call to unidentified international number.</p>
            </div>
          </div>
          <div className="flex gap-2 shrink-0">
            <button className="bg-white text-red-600 font-bold px-4 py-2 rounded-xl text-sm hover:bg-red-50 transition">
              Intervene Now
            </button>
            <button className="border-2 border-white/40 text-white font-bold px-4 py-2 rounded-xl text-sm hover:bg-white/10 transition">
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* Two column: AI Risk + Activity Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* AI Risk Analysis */}
        <div className="card animate-slide-up">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-blue-50 rounded-xl flex items-center justify-center">
              <Activity className="w-4 h-4 text-blue-600" />
            </div>
            <h2 className="font-bold text-slate-900 text-sm font-display">AI Risk Analysis</h2>
          </div>
          {/* Risk ring */}
          <div className="flex justify-center my-4">
            <div className="relative w-32 h-32">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="38" fill="none" stroke="#fee2e2" strokeWidth="12" />
                <circle cx="50" cy="50" r="38" fill="none" stroke="#dc2626" strokeWidth="12"
                  strokeDasharray={`${2 * Math.PI * 38 * 0.82} ${2 * Math.PI * 38}`}
                  strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold text-red-600 font-display">82%</span>
                <span className="text-xs font-semibold text-red-500">HIGH RISK</span>
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between bg-red-50 rounded-xl px-4 py-2.5">
              <span className="text-sm font-medium text-slate-700">Financial Threat</span>
              <span className="status-badge bg-red-100 text-red-700">CRITICAL</span>
            </div>
            <div className="flex items-center justify-between bg-slate-50 rounded-xl px-4 py-2.5">
              <span className="text-sm font-medium text-slate-700">Urgency Level</span>
              <span className="status-badge bg-emerald-100 text-emerald-700">LOW</span>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="lg:col-span-2 card animate-slide-up delay-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-slate-900 text-sm font-display">Real-time Activity</h2>
            <span className="status-badge bg-emerald-100 text-emerald-700 flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse inline-block" />
              LIVE
            </span>
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <div className="w-6 h-6 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <div className="space-y-0">
              {filtered.map((item, idx) => {
                const sev = severityConfig[item.severity] || severityConfig.low;
                const stat = statusConfig[item.status] || statusConfig.SAFE;
                const StatusIcon = stat.icon;
                return (
                  <div key={item.id} className={`relative flex gap-4 pb-5 ${idx !== filtered.length - 1 ? 'border-b border-slate-50' : ''}`}>
                    {/* Timeline dot */}
                    <div className="flex flex-col items-center">
                      <div className={`w-3 h-3 rounded-full ${sev.dot} mt-1 shrink-0 shadow-sm`} />
                      {idx !== filtered.length - 1 && <div className="w-0.5 flex-1 bg-slate-100 mt-1" />}
                    </div>
                    <div className="flex-1 min-w-0 pt-0.5">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className={`status-badge ${sev.badge} text-xs`}>{item.type}</span>
                        <span className="text-slate-400 text-xs">{item.time}</span>
                      </div>
                      <div className={`${sev.bg} border ${sev.border} rounded-2xl p-3.5`}>
                        <p className="text-slate-800 font-semibold text-sm">{item.title}</p>
                        <p className="text-slate-500 text-xs mt-1 leading-relaxed">{item.detail}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
              {filtered.length === 0 && (
                <div className="text-center py-12 text-slate-400">
                  <Activity className="w-8 h-8 mx-auto mb-2 opacity-40" />
                  <p className="text-sm">No activity events found</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
