import { useEffect, useState } from 'react';
import axios from 'axios';
import { Users, Phone, MessageSquare, Bell, Pencil, Trash2, Plus, CheckCircle, Clock, Shield, UserPlus, Lock } from 'lucide-react';

const roleColors = {
  'PRIMARY GUARDIAN': 'bg-blue-100 text-blue-700',
  'MEDICAL SUPPORT': 'bg-teal-100 text-teal-700',
  'SECONDARY': 'bg-pink-100 text-pink-700',
};

function ContactCard({ contact, onDelete }) {
  const roleColor = roleColors[contact.role] || 'bg-slate-100 text-slate-600';
  return (
    <div className="card hover:shadow-md transition-shadow duration-200 flex flex-col">
      <div className="flex items-start justify-between mb-3">
        <span className={`status-badge ${roleColor} text-xs`}>{contact.role}</span>
        <div className="flex gap-1">
          <button className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-slate-100 transition text-slate-400 hover:text-slate-600">
            <Pencil className="w-3.5 h-3.5" />
          </button>
          <button onClick={() => onDelete(contact.id)}
            className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-red-50 transition text-slate-400 hover:text-red-500">
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-3 mb-3">
        <div className="relative">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-md">
            {contact.name[0]}
          </div>
          {contact.verified && (
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center border-2 border-white">
              <CheckCircle className="w-3 h-3 text-white" />
            </div>
          )}
          {!contact.verified && (
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-orange-400 rounded-full flex items-center justify-center border-2 border-white">
              <Clock className="w-3 h-3 text-white" />
            </div>
          )}
        </div>
        <div>
          <p className="font-bold text-slate-900 text-base">{contact.name}</p>
          <p className="text-slate-500 text-xs">{contact.relation} · {contact.detail}</p>
          <div className="flex items-center gap-1 mt-1">
            <span className={`w-1.5 h-1.5 rounded-full ${contact.verified ? 'bg-emerald-500' : 'bg-orange-400'}`} />
            <span className={`text-xs font-semibold ${contact.verified ? 'text-emerald-600' : 'text-orange-500'}`}>
              {contact.status}
            </span>
          </div>
        </div>
      </div>

      {contact.verified ? (
        <div className="flex gap-2 mt-auto">
          <button className="flex-1 flex items-center justify-center gap-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl py-2 text-slate-700 font-semibold text-xs transition">
            <Phone className="w-3.5 h-3.5" /> Call
          </button>
          {contact.role === 'PRIMARY GUARDIAN' ? (
            <button className="flex-1 flex items-center justify-center gap-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl py-2 text-slate-700 font-semibold text-xs transition">
              <MessageSquare className="w-3.5 h-3.5" /> Message
            </button>
          ) : (
            <button className="flex-1 flex items-center justify-center gap-1.5 bg-red-50 hover:bg-red-100 border border-red-200 rounded-xl py-2 text-red-600 font-semibold text-xs transition">
              <Bell className="w-3.5 h-3.5" /> Alert
            </button>
          )}
        </div>
      ) : (
        <button className="mt-auto w-full btn-primary text-xs py-2.5">
          <UserPlus className="w-3.5 h-3.5 inline mr-1.5" />
          Send Invite Again
        </button>
      )}

      <div className="mt-3 pt-3 border-t border-slate-50 flex justify-between text-xs text-slate-400">
        {contact.lastActive && <span>Last active: {contact.lastActive}</span>}
        {contact.available && <span>Available: {contact.available}</span>}
        {!contact.lastActive && !contact.available && contact.verified === false && (
          <span>Invited 2 days ago</span>
        )}
      </div>
    </div>
  );
}

function AddContactModal({ onClose, onAdd }) {
  const [form, setForm] = useState({ name: '', relation: '', detail: '', phone: '', email: '', role: 'SECONDARY' });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async () => {
    if (!form.name || !form.phone) return;
    setSaving(true);
    try {
      await onAdd(form);
      onClose();
    } finally { setSaving(false); }
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center px-4 animate-fade-in"
      onClick={onClose}>
      <div className="bg-white rounded-3xl p-7 max-w-lg w-full shadow-2xl animate-slide-up" onClick={e => e.stopPropagation()}>
        <h2 className="text-xl font-bold text-slate-900 font-display mb-1">Add Trusted Contact</h2>
        <p className="text-slate-400 text-sm mb-5">Grant access and set security protocols for a new guardian.</p>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="text-xs font-semibold text-slate-500 block mb-1.5">Full Name *</label>
            <input value={form.name} onChange={e => setForm(p => ({...p, name: e.target.value}))}
              placeholder="e.g. Johnathan Miller"
              className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition" />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-500 block mb-1.5">Relationship</label>
            <select value={form.relation} onChange={e => setForm(p => ({...p, relation: e.target.value}))}
              className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition bg-white">
              <option value="">Select relationship</option>
              {['Son', 'Daughter', 'Spouse', 'Family Doctor', 'Neighbor', 'Friend', 'Caregiver'].map(r => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-500 block mb-1.5">Phone Number *</label>
            <input value={form.phone} onChange={e => setForm(p => ({...p, phone: e.target.value}))}
              placeholder="+1 (555) 000-0000"
              className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition" />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-500 block mb-1.5">Email Address</label>
            <input value={form.email} onChange={e => setForm(p => ({...p, email: e.target.value}))}
              placeholder="email@example.com"
              className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition" />
          </div>
        </div>

        <div className="mb-4">
          <label className="text-xs font-semibold text-slate-500 block mb-1.5">Role</label>
          <select value={form.role} onChange={e => setForm(p => ({...p, role: e.target.value}))}
            className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition bg-white">
            <option value="SECONDARY">Secondary</option>
            <option value="PRIMARY GUARDIAN">Primary Guardian</option>
            <option value="MEDICAL SUPPORT">Medical Support</option>
          </select>
        </div>

        <div className="flex gap-3 mt-5">
          <button onClick={onClose} className="flex-1 btn-secondary text-sm">Cancel</button>
          <button onClick={handleSubmit} disabled={saving}
            className="flex-1 btn-primary text-sm disabled:opacity-60">
            {saving ? 'Sending…' : 'Send Invitation →'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function TrustedContacts() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  const fetchContacts = async () => {
    try {
      const res = await axios.get('/api/contacts');
      setContacts(res.data);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchContacts(); }, []);

  const handleAdd = async (form) => {
    const res = await axios.post('/api/contacts', form);
    setContacts(p => [...p, res.data]);
  };

  const handleDelete = async (id) => {
    await axios.delete(`/api/contacts/${id}`);
    setContacts(p => p.filter(c => c.id !== id));
  };

  const activeCount = contacts.filter(c => c.verified).length;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 font-display">Circle of Trust</h1>
          <p className="text-slate-500 text-sm mt-0.5">Manage the dedicated network authorized to receive alerts and respond to emergencies.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2 text-sm">
          <Plus className="w-4 h-4" /> Add Contact
        </button>
      </div>

      {/* Safe word + active count */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2 card flex items-center gap-4 bg-blue-50 border border-blue-100">
          <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
            <Lock className="w-5 h-5 text-blue-600" />
          </div>
          <div className="flex-1">
            <p className="text-xs font-bold text-blue-500 uppercase tracking-widest">Shared Safe Word</p>
            <p className="text-2xl font-bold text-blue-800 font-display tracking-wider">GOLDEN ORCHARD</p>
          </div>
          <button className="text-blue-500 hover:text-blue-700 transition">
            <Pencil className="w-4 h-4" />
          </button>
        </div>
        <div className="card flex flex-col items-center justify-center">
          <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-2">
            <Shield className="w-6 h-6 text-blue-600" />
          </div>
          <p className="text-4xl font-bold text-slate-900 font-display">{String(activeCount).padStart(2, '0')}</p>
          <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mt-0.5">Active Guardians</p>
        </div>
      </div>

      {/* Contact cards */}
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {contacts.map(contact => (
            <ContactCard key={contact.id} contact={contact} onDelete={handleDelete} />
          ))}
          {/* Add new placeholder */}
          <button onClick={() => setShowModal(true)}
            className="card border-2 border-dashed border-slate-200 hover:border-blue-300 flex flex-col items-center justify-center gap-3 min-h-[220px] bg-slate-50/50 hover:bg-blue-50/50 transition-all duration-200 group">
            <div className="w-12 h-12 rounded-2xl bg-slate-100 group-hover:bg-blue-100 flex items-center justify-center transition">
              <UserPlus className="w-6 h-6 text-slate-400 group-hover:text-blue-500 transition" />
            </div>
            <p className="font-bold text-slate-600 text-sm">Add New Member</p>
            <p className="text-slate-400 text-xs">Expand your Trusted Network</p>
          </button>
        </div>
      )}

      {/* Security protocol banner */}
      <div className="bg-blue-600 rounded-2xl p-5 animate-slide-up">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-white font-bold text-base">Security Protocol Active</p>
            <p className="text-blue-200 text-sm mt-1">
              Your network is configured for 2-step verification. In case of an emergency, primary and medical guardians will receive simultaneous high-priority alerts.
            </p>
            <div className="flex gap-2 mt-3">
              <span className="status-badge bg-white/20 text-white text-xs flex items-center gap-1">
                <CheckCircle className="w-3 h-3" /> GPS SHARED
              </span>
              <span className="status-badge bg-white/20 text-white text-xs flex items-center gap-1">
                <CheckCircle className="w-3 h-3" /> HEALTH DATA AUTH
              </span>
            </div>
          </div>
          <div className="shrink-0 text-right">
            <p className="text-4xl font-bold text-white font-display">{String(activeCount).padStart(2, '0')}</p>
            <p className="text-blue-300 text-xs font-semibold">ACTIVE</p>
          </div>
        </div>
      </div>

      {showModal && <AddContactModal onClose={() => setShowModal(false)} onAdd={handleAdd} />}
    </div>
  );
}
