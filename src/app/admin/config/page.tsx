'use client';

import React, { useState, useEffect, startTransition } from 'react';
import { getOrgName, updateOrgName } from '@/actions/config';

export default function ConfigAdminPage() {
  const [orgName, setOrgName] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  useEffect(() => {
    async function loadConfig() {
      try {
        const name = await getOrgName();
        setOrgName(name);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadConfig();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    startTransition(async () => {
      try {
        const res = await updateOrgName(orgName);
        if (res.success) {
          setMessage({ type: 'success', text: 'Organization name updated successfully!' });
        } else {
          setMessage({ type: 'error', text: res.error || 'Failed to update organization name' });
        }
      } catch (err: any) {
        setMessage({ type: 'error', text: err.message || 'An unexpected error occurred' });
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
    <div className="space-y-8 max-w-xl animate-fadeIn">
      <div>
        <span className="font-label-caps text-label-caps text-[#00fbfb] tracking-widest uppercase">
          Dynamic Branding
        </span>
        <h1 className="font-headline-lg text-4xl text-white font-bold uppercase tracking-tight mt-2">
          Global Config
        </h1>
        <p className="font-body-md text-[#b9cac9] mt-2">
          Change your Esports Organization name globally. The updated name instantly propagates to the headers, footers, page titles, and search engine metadata.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="glass-card p-6 md:p-8 space-y-6">
        <div className="space-y-2">
          <label htmlFor="orgName" className="block text-sm font-label-caps tracking-widest text-[#b9cac9] uppercase">
            Organization Name
          </label>
          <input
            id="orgName"
            type="text"
            value={orgName}
            onChange={(e) => setOrgName(e.target.value)}
            placeholder="e.g. NEXUS ELITE"
            className="w-full bg-[#201f1f] border border-[#3a4a49]/40 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#00fbfb] transition-all"
            required
          />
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

        <button
          type="submit"
          disabled={saving}
          className="w-full bg-[#00dddd] text-[#003737] hover:bg-[#00fbfb] active:scale-95 duration-200 transition-all font-label-caps tracking-widest py-3 font-bold clip-corner uppercase disabled:opacity-50"
        >
          {saving ? 'SAVING DATA...' : 'SAVE CHANGES'}
        </button>
      </form>
    </div>
  );
}
