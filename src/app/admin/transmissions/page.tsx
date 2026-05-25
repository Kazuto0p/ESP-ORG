'use client';

import React, { useState, useEffect, startTransition } from 'react';
import { getTransmissions, createTransmission, updateTransmission, deleteTransmission, TransmissionData } from '@/actions/transmissions';

type TransmissionWithId = TransmissionData & { _id: string };

const emptyForm: TransmissionData = {
  title: '',
  category: 'TOURNAMENT',
  date: '',
  content: '',
  image: '',
  readMoreUrl: ''
};

export default function TransmissionsAdminPage() {
  const [transmissions, setTransmissions] = useState<TransmissionWithId[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState<TransmissionData>({ ...emptyForm });
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  const [saving, setSaving] = useState(false);

  // Helper to get today's formatted date (e.g. "OCTOBER 14, 2024")
  const getTodayFormattedDate = () => {
    const months = [
      "JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE",
      "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"
    ];
    const today = new Date();
    const day = String(today.getDate()).padStart(2, '0');
    const month = months[today.getMonth()];
    const year = today.getFullYear();
    return `${month} ${day}, ${year}`;
  };

  const fetchTransmissions = async () => {
    try {
      const list = await getTransmissions();
      setTransmissions(list);
    } catch (err) {
      console.error('Failed to load transmissions:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransmissions();
  }, []);

  const handleStartAdd = () => {
    setIsEditing(true);
    setEditId(null);
    setForm({
      ...emptyForm,
      date: getTodayFormattedDate() // Auto-fill with today's date
    });
    setMessage(null);
  };

  const handleEdit = (item: TransmissionWithId) => {
    setIsEditing(true);
    setEditId(item._id);
    setForm({
      title: item.title,
      category: item.category,
      date: item.date,
      content: item.content,
      image: item.image,
      readMoreUrl: item.readMoreUrl || ''
    });
    setMessage(null);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this transmission/news post?')) return;

    try {
      const res = await deleteTransmission(id);
      if (res.success) {
        setMessage({ type: 'success', text: 'Transmission removed successfully.' });
        fetchTransmissions();
      } else {
        setMessage({ type: 'error', text: res.error || 'Failed to delete transmission.' });
      }
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'An error occurred during deletion.' });
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditId(null);
    setForm({ ...emptyForm });
    setMessage(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    startTransition(async () => {
      try {
        let res;
        if (editId) {
          res = await updateTransmission(editId, form);
        } else {
          res = await createTransmission(form);
        }

        if (res.success) {
          setMessage({
            type: 'success',
            text: editId ? 'Transmission updated successfully!' : 'Transmission added successfully!'
          });
          setIsEditing(false);
          setEditId(null);
          setForm({ ...emptyForm });
          fetchTransmissions();
        } else {
          setMessage({ type: 'error', text: res.error || 'Operation failed.' });
        }
      } catch (err: any) {
        setMessage({ type: 'error', text: err.message || 'An error occurred.' });
      } finally {
        setSaving(false);
      }
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[300px]">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#00fbfb]"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="font-label-caps text-label-caps text-[#00fbfb] tracking-widest uppercase">
            News & Media Control
          </span>
          <h1 className="font-headline-lg text-4xl text-white font-bold uppercase tracking-tight mt-2">
            Manage Transmissions
          </h1>
          <p className="font-body-md text-[#b9cac9] mt-2">
            Add, update, or remove active news broadcasts, tournament updates, and articles.
          </p>
        </div>
        {!isEditing && (
          <button
            onClick={handleStartAdd}
            className="self-start sm:self-center bg-[#00dddd] text-[#003737] hover:bg-[#00fbfb] font-label-caps tracking-widest px-6 py-2.5 font-bold clip-corner uppercase transition-all duration-200"
          >
            + ADD TRANSMISSION
          </button>
        )}
      </div>

      {message && (
        <div className={`p-4 rounded-lg text-sm border font-medium ${
          message.type === 'success' 
            ? 'bg-green-950/40 text-green-400 border-green-800/40' 
            : 'bg-red-950/40 text-red-400 border-red-800/40'
        }`}>
          {message.text}
        </div>
      )}

      {/* Editor / Add Form */}
      {isEditing && (
        <form onSubmit={handleSubmit} className="glass-card p-6 md:p-8 space-y-6">
          <h2 className="font-headline-md text-xl text-white font-bold uppercase border-b border-[#3a4a49]/30 pb-3">
            {editId ? 'Edit Transmission Broadcast' : 'Deploy New Transmission'}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-xs font-label-caps tracking-widest text-[#b9cac9] uppercase">Transmission Title</label>
              <input
                type="text"
                value={form.title}
                onChange={e => setForm({...form, title: e.target.value})}
                placeholder="e.g. Major Victory in Tokyo"
                className="w-full bg-[#201f1f] border border-[#3a4a49]/40 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#00fbfb]"
                required
              />
            </div>
            
            <div className="space-y-2">
              <label className="block text-xs font-label-caps tracking-widest text-[#b9cac9] uppercase">Display Date</label>
              <input
                type="text"
                value={form.date}
                onChange={e => setForm({...form, date: e.target.value})}
                placeholder="e.g. MAY 25, 2026"
                className="w-full bg-[#201f1f] border border-[#3a4a49]/40 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#00fbfb]"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-label-caps tracking-widest text-[#b9cac9] uppercase">Category Type</label>
              <select
                value={form.category}
                onChange={e => setForm({...form, category: e.target.value})}
                className="w-full bg-[#201f1f] border border-[#3a4a49]/40 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#00fbfb]"
              >
                <option value="TOURNAMENT">TOURNAMENT</option>
                <option value="ROSTER">ROSTER</option>
                <option value="VLOG">VLOG</option>
                <option value="ANNOUNCEMENT">ANNOUNCEMENT</option>
                <option value="COMMUNITY">COMMUNITY</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-label-caps tracking-widest text-[#b9cac9] uppercase">Image Cover URL</label>
              <input
                type="url"
                value={form.image}
                onChange={e => setForm({...form, image: e.target.value})}
                placeholder="https://..."
                className="w-full bg-[#201f1f] border border-[#3a4a49]/40 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#00fbfb]"
                required
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="block text-xs font-label-caps tracking-widest text-[#b9cac9] uppercase">Read More Redirect URL (Optional)</label>
              <input
                type="text"
                value={form.readMoreUrl}
                onChange={e => setForm({...form, readMoreUrl: e.target.value})}
                placeholder="e.g. /shop or https://..."
                className="w-full bg-[#201f1f] border border-[#3a4a49]/40 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#00fbfb]"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="block text-xs font-label-caps tracking-widest text-[#b9cac9] uppercase">Content / Article Summary</label>
              <textarea
                value={form.content}
                onChange={e => setForm({...form, content: e.target.value})}
                placeholder="Enter summary or content text here..."
                rows={4}
                className="w-full bg-[#201f1f] border border-[#3a4a49]/40 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#00fbfb]"
                required
              />
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              disabled={saving}
              className="flex-grow bg-[#00dddd] text-[#003737] hover:bg-[#00fbfb] font-label-caps tracking-widest py-3 font-bold clip-corner uppercase transition-all disabled:opacity-50"
            >
              {saving ? 'DEPLOING BROADCAST...' : 'DEPLOY TRANSMISSION'}
            </button>
            <button
              type="button"
              onClick={handleCancel}
              className="px-6 border border-[#3a4a49]/50 text-[#b9cac9] hover:text-white hover:bg-white/5 font-label-caps tracking-widest py-3 font-bold clip-corner uppercase transition-all"
            >
              CANCEL
            </button>
          </div>
        </form>
      )}

      {/* Transmissions Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#3a4a49]/30 bg-[#131313]/60 text-xs font-label-caps tracking-wider text-[#b9cac9] uppercase">
                <th className="p-4 md:p-5">Title</th>
                <th className="p-4 md:p-5">Category</th>
                <th className="p-4 md:p-5">Date</th>
                <th className="p-4 md:p-5">Content Preview</th>
                <th className="p-4 md:p-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#3a4a49]/20 text-sm">
              {transmissions.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-[#b9cac9]/50 font-medium">
                    No news transmissions found in the database. Deploy your first broadcast above!
                  </td>
                </tr>
              ) : (
                transmissions.map((t) => (
                  <tr key={t._id} className="hover:bg-[#131313]/30 transition-colors">
                    <td className="p-4 md:p-5 font-bold text-white uppercase tracking-tight">{t.title}</td>
                    <td className="p-4 md:p-5">
                      <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-[#00fbfb]/10 text-[#00fbfb] border border-[#00fbfb]/20">
                        {t.category}
                      </span>
                    </td>
                    <td className="p-4 md:p-5 text-[#b9cac9] whitespace-nowrap">{t.date}</td>
                    <td className="p-4 md:p-5 text-[#b9cac9] max-w-[200px] truncate">{t.content}</td>
                    <td className="p-4 md:p-5 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => handleEdit(t)}
                          className="p-2 text-xs font-label-caps text-[#00fbfb] border border-[#00fbfb]/20 hover:border-[#00fbfb] rounded transition-all hover:bg-[#00fbfb]/5"
                        >
                          edit
                        </button>
                        <button
                          onClick={() => handleDelete(t._id)}
                          className="p-2 text-xs font-label-caps text-red-400 border border-red-500/20 hover:border-red-500 rounded transition-all hover:bg-red-500/5"
                        >
                          delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
