import { useEffect, useState } from 'react';
import axios from 'axios';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Brain, Moon, Phone, PersonStanding, Share2, SlidersHorizontal, Eye, MessageCircle, Users } from 'lucide-react';

const obsIcons = { moon: Moon, phone: Phone, walk: PersonStanding };

function RadialGauge({ value, label, color = '#2563eb' }) {
  const r = 36, circ = 2 * Math.PI * r;
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-24 h-24">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r={r} fill="none" stroke="#e2e8f0" strokeWidth="10" />
          <circle cx="50" cy="50" r={r} fill="none" stroke={color} strokeWidth="10"
            strokeDasharray={`${circ * value / 100} ${circ}`} strokeLinecap="round"
            className="transition-all duration-1000" />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xl font-bold font-display" style={{ color }}>{value}%</span>
        </div>
      </div>
      <p className="text-slate-700 font-semibold text-xs text-center mt-2 leading-tight">{label}</p>
    </div>
  );
}

export default function AIInsights() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('7 Days');

  useEffect(() => {
    axios.get('/api/insights')
      .then(r => setData(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  const d = data || {};
  const riskHistory = d.riskHistory || [];
  const comm = d.communicationHealth || {};
  const obs = d.proactiveObservations || [];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 font-display">AI Insights Engine</h1>
          <p className="text-slate-500 text-sm mt-0.5">
            High-fidelity behavioral monitoring and predictive safety analysis · Last update: {d.lastUpdated}
          </p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition shadow-sm">
            <Share2 className="w-4 h-4" /> Share Insight Report
          </button>
          <button className="flex items-center gap-2 btn-primary text-sm">
            <SlidersHorizontal className="w-4 h-4" /> Update AI Sensitivity
          </button>
        </div>
      </div>

      {/* Risk Chart + Proactive Observations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 card animate-slide-up">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-600">● LIVE ANALYSIS</p>
              <h2 className="font-bold text-slate-900 font-display text-lg mt-0.5">Risk Probability Over Time</h2>
            </div>
            <div className="flex gap-1">
              {['7 Days', '30 Days'].map(r => (
                <button key={r} onClick={() => setTimeRange(r)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${timeRange === r ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
                  {r}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={riskHistory} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: '#0f172a', border: 'none', borderRadius: 12, color: '#fff', fontSize: 12 }}
                cursor={{ stroke: '#2563eb', strokeDasharray: '4 4' }}
              />
              <Line type="monotone" dataKey="value" stroke="#2563eb" strokeWidth={2.5} dot={false}
                activeDot={{ r: 5, fill: '#2563eb' }} />
            </LineChart>
          </ResponsiveContainer>
          <div className="flex justify-center">
            <div className="bg-slate-900 text-white text-xs px-4 py-2 rounded-xl font-semibold">
              Current: {d.riskScore}% — {d.riskLabel}
            </div>
          </div>
        </div>

        {/* Proactive Observations */}
        <div className="card bg-slate-900 animate-slide-up delay-100">
          <h2 className="font-bold text-white font-display text-sm mb-4">Proactive Observations</h2>
          <div className="space-y-3">
            {obs.map(item => {
              const Icon = obsIcons[item.icon] || Eye;
              return (
                <div key={item.id} className="bg-white/10 rounded-2xl p-3.5">
                  <div className="flex items-start gap-2.5">
                    <div className="w-7 h-7 bg-white/20 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-3.5 h-3.5 text-white" />
                    </div>
                    <div>
                      <p className="text-white font-semibold text-xs">{item.title}</p>
                      <p className="text-white/50 text-xs mt-1 leading-relaxed">{item.detail}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <button className="w-full mt-4 text-blue-400 text-xs font-semibold hover:text-blue-300 transition">
            VIEW ALL OBSERVATIONS →
          </button>
        </div>
      </div>

      {/* Communication Health */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 animate-slide-up delay-200">
        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <MessageCircle className="w-4 h-4 text-slate-600" />
            <h2 className="font-bold text-slate-900 text-sm font-display">Communication Health</h2>
          </div>
          <div className="space-y-3">
            <div>
              <p className="text-xs text-slate-400 font-semibold uppercase tracking-widest mb-2">Sentiment Analysis</p>
              <div className="space-y-2">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-600 font-medium">Calm</span>
                    <span className="text-blue-600 font-bold">{comm.sentimentCalm}%</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full transition-all duration-700" style={{ width: `${comm.sentimentCalm}%` }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-600 font-medium">Panic/Urgency</span>
                    <span className="text-red-600 font-bold">{comm.sentimentPanic}%</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-red-500 rounded-full transition-all duration-700" style={{ width: `${comm.sentimentPanic}%` }} />
                  </div>
                </div>
              </div>
            </div>
            <div className="border-t border-slate-100 pt-3">
              <p className="text-xs text-slate-400 font-semibold uppercase tracking-widest mb-2">Social Circle</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-emerald-600 font-bold text-lg">{comm.socialCircle}</p>
                  <p className="text-slate-400 text-xs">Daily contact freq: {comm.dailyContactFrequency}</p>
                </div>
                <div className="flex -space-x-2">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 border-2 border-white" />
                  ))}
                  <div className="w-7 h-7 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center text-slate-500 text-xs font-bold">+5</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card flex flex-col items-center justify-center">
          <RadialGauge value={comm.routineConsistency || 90} label="Routine Consistency" color="#2563eb" />
          <p className="text-slate-400 text-xs text-center mt-3">Excellent adherence to daily medication and meal patterns.</p>
        </div>

        <div className="card flex flex-col items-center justify-center">
          <RadialGauge value={comm.digitalEngagement || 60} label="Digital Engagement" color="#0d9488" />
          <p className="text-slate-400 text-xs text-center mt-3">Stable interaction with communication and health monitoring apps.</p>
        </div>
      </div>

      {/* Predictive Guardrail Banner */}
      <div className="card bg-blue-50 border border-blue-100 animate-slide-up delay-300">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 bg-blue-100 rounded-xl flex items-center justify-center shrink-0">
            <Brain className="w-4 h-4 text-blue-600" />
          </div>
          <div>
            <p className="font-bold text-slate-900 text-sm">Predictive Guardrail Active</p>
            <p className="text-slate-500 text-xs mt-1 leading-relaxed">
              The AI is currently operating in 'High Precision' mode. Any significant deviations from established baselines will trigger an immediate notification to all designated guardians.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
