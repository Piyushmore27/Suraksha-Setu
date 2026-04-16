import { useEffect, useState } from 'react';
import axios from 'axios';
import { Settings as SettingsIcon, Brain, MapPin, Bell, MessageSquare, Mail, Smartphone, Save, CheckCircle } from 'lucide-react';

function Toggle({ enabled, onToggle }) {
  return (
    <button onClick={onToggle}
      className={`relative inline-flex w-11 h-6 rounded-full transition-colors duration-300 focus:outline-none ${enabled ? 'bg-blue-600' : 'bg-slate-200'}`}>
      <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-300 ${enabled ? 'translate-x-5' : 'translate-x-0'}`} />
    </button>
  );
}

function SensitivitySlider({ value, onChange }) {
  const levels = ['CONSERVATIVE', 'BALANCED', 'AGGRESSIVE', 'OPTIMIZED'];
  const currentIdx = levels.indexOf(value);
  const pct = ((currentIdx === -1 ? 3 : currentIdx) / (levels.length - 1)) * 100;

  return (
    <div>
      <input type="range" min="0" max="3" value={currentIdx === -1 ? 3 : currentIdx}
        onChange={e => onChange(levels[+e.target.value])}
        className="w-full h-2 rounded-full appearance-none bg-slate-200 accent-blue-600 cursor-pointer" />
      <div className="flex justify-between mt-2">
        {levels.map(l => (
          <span key={l} className={`text-xs font-semibold ${value === l ? 'text-blue-600' : 'text-slate-400'}`}>{l}</span>
        ))}
      </div>
    </div>
  );
}

export default function Settings() {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    axios.get('/api/settings')
      .then(r => setSettings(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const update = (key, val) => {
    setSettings(p => ({ ...p, [key]: val }));
    setSaved(false);
  };

  const save = async () => {
    setSaving(true);
    try {
      await axios.patch('/api/settings', settings);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } finally { setSaving(false); }
  };

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  const s = settings || {};

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 font-display">Settings</h1>
          <div className="flex items-center gap-2 mt-1">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-xs font-semibold text-emerald-600 uppercase tracking-wider">Device Sync: {s.deviceSyncStatus}</span>
          </div>
        </div>
        <button onClick={save} disabled={saving}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 ${
            saved ? 'bg-emerald-600 text-white' : 'btn-primary'
          } disabled:opacity-60`}>
          {saved ? <CheckCircle className="w-4 h-4" /> : <Save className="w-4 h-4" />}
          {saving ? 'Saving…' : saved ? 'Saved!' : 'Save Changes'}
        </button>
      </div>

      {/* AI Sensitivity */}
      <div className="card animate-slide-up">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
              <Brain className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h2 className="font-bold text-slate-900 font-display">AI Sensitivity</h2>
              <p className="text-slate-400 text-xs">Adjust how aggressively the AI flags suspicious calls and unusual behavior patterns.</p>
            </div>
          </div>
          <span className="status-badge bg-blue-100 text-blue-700">{s.aiSensitivity}</span>
        </div>
        <SensitivitySlider value={s.aiSensitivity} onChange={v => update('aiSensitivity', v)} />
      </div>

      {/* Geofence Radius */}
      <div className="card animate-slide-up delay-100">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center">
            <MapPin className="w-5 h-5 text-teal-600" />
          </div>
          <div>
            <h2 className="font-bold text-slate-900 font-display">Geofence Radius</h2>
            <p className="text-slate-400 text-xs">Define the safe zone boundary around the senior's primary location.</p>
          </div>
        </div>
        <div className="bg-slate-50 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold text-slate-700">Safe Zone Distance</span>
            <span className="text-2xl font-bold text-blue-600 font-display">{s.geofenceRadius}<span className="text-base ml-1 font-medium text-slate-400">m</span></span>
          </div>
          <input type="range" min="100" max="2000" step="100" value={s.geofenceRadius}
            onChange={e => update('geofenceRadius', +e.target.value)}
            className="w-full h-2 rounded-full appearance-none bg-slate-200 accent-blue-600 cursor-pointer mb-4" />
          {/* Mini map visualization */}
          <div className="relative bg-gradient-to-br from-teal-50 to-blue-50 rounded-2xl h-32 overflow-hidden border border-slate-100">
            <div className="absolute inset-0 opacity-10"
              style={{ backgroundImage: 'linear-gradient(rgba(59,130,246,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.4) 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="rounded-full border-4 border-blue-400/40 bg-blue-400/10 flex items-center justify-center transition-all duration-500"
                style={{ width: `${Math.max(40, (s.geofenceRadius / 2000) * 80 + 40)}px`, height: `${Math.max(40, (s.geofenceRadius / 2000) * 80 + 40)}px` }}>
                <div className="w-4 h-4 rounded-full bg-blue-600 shadow-lg shadow-blue-400/50" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Alert Channels */}
      <div className="card animate-slide-up delay-200">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center">
            <Bell className="w-5 h-5 text-red-500" />
          </div>
          <div>
            <h2 className="font-bold text-slate-900 font-display">Alert Channels</h2>
            <p className="text-slate-400 text-xs">Choose how guardians receive notifications.</p>
          </div>
        </div>
        <div className="space-y-3">
          {[
            { key: 'smsAlerts', icon: MessageSquare, label: 'SMS Alerts', desc: 'Real-time text notifications' },
            { key: 'pushNotifications', icon: Smartphone, label: 'Push Notifications', desc: 'Instant app push alerts' },
            { key: 'emailAlerts', icon: Mail, label: 'Email Alerts', desc: 'Detailed email summaries' },
          ].map(({ key, icon: Icon, label, desc }) => (
            <div key={key} className="flex items-center justify-between bg-slate-50 rounded-2xl px-4 py-3.5">
              <div className="flex items-center gap-3">
                <Icon className="w-4 h-4 text-slate-500" />
                <div>
                  <p className="text-sm font-semibold text-slate-800">{label}</p>
                  <p className="text-xs text-slate-400">{desc}</p>
                </div>
              </div>
              <Toggle enabled={!!s[key]} onToggle={() => update(key, !s[key])} />
            </div>
          ))}
        </div>
      </div>

      {/* Safe Word */}
      <div className="card animate-slide-up delay-300">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center">
            <SettingsIcon className="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <h2 className="font-bold text-slate-900 font-display">Shared Safe Word</h2>
            <p className="text-slate-400 text-xs">Used during manual voice verification or emergency requests.</p>
          </div>
        </div>
        <input
          value={s.safeWord || ''}
          onChange={e => update('safeWord', e.target.value)}
          placeholder="Enter safe word or phrase"
          className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 tracking-widest uppercase focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition"
        />
        <p className="text-slate-400 text-xs mt-2 italic">This word should be used by the contact when calling to verify their identity during manual overrides or emergency requests.</p>
      </div>

      <div className="flex gap-3 pb-6">
        <button onClick={() => {}} className="btn-secondary text-sm flex-1">Cancel</button>
        <button onClick={save} disabled={saving}
          className={`text-sm flex-1 flex items-center justify-center gap-2 font-semibold py-2.5 rounded-xl transition-all duration-200 ${
            saved ? 'bg-emerald-600 text-white' : 'btn-primary'
          } disabled:opacity-60`}>
          {saving ? 'Saving…' : saved ? '✓ Saved!' : 'Save Changes'}
        </button>
      </div>
    </div>
  );
}
