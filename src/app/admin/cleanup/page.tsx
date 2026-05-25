'use client';

import React, { useState, useEffect, startTransition } from 'react';
import { getDBSummary, clearCollection, resetDatabase, DBSummary } from '@/actions/maintenance';

export default function DBCleanupPage() {
  const [summary, setSummary] = useState<DBSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [actioning, setActioning] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const fetchSummary = async () => {
    try {
      const data = await getDBSummary();
      setSummary(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSummary();
  }, []);

  const handleClear = async (collection: 'users' | 'players' | 'config', label: string) => {
    const warning = `WARNING: Are you sure you want to delete all entries from the ${label} collection? This operation is permanent and cannot be undone!`;
    if (!confirm(warning)) return;

    setActioning(collection);
    setMessage(null);

    startTransition(async () => {
      try {
        const res = await clearCollection(collection);
        if (res.success) {
          setMessage({ type: 'success', text: `Successfully cleared all records from the ${label} database.` });
          await fetchSummary();
        } else {
          setMessage({ type: 'error', text: res.error || `Failed to clear ${label} collection.` });
        }
      } catch (err: any) {
        setMessage({ type: 'error', text: err.message || 'An unexpected error occurred.' });
      } finally {
        setActioning(null);
      }
    });
  };

  const handleReset = async () => {
    const warning = `💥 DANGER: You are about to perform a FULL database factory reset. This will:
1. Delete all Roster Player records.
2. Clear and reset Global Config branding to 'NEXUS ELITE'.

Do you absolutely want to proceed?`;
    if (!confirm(warning)) return;

    setActioning('reset');
    setMessage(null);

    startTransition(async () => {
      try {
        const res = await resetDatabase();
        if (res.success) {
          setMessage({ type: 'success', text: 'Database successfully reset to pristine factory settings! All roster data cleared and branding reset.' });
          await fetchSummary();
        } else {
          setMessage({ type: 'error', text: res.error || 'Failed to reset database.' });
        }
      } catch (err: any) {
        setMessage({ type: 'error', text: err.message || 'An unexpected error occurred.' });
      } finally {
        setActioning(null);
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
      <div>
        <span className="font-label-caps text-label-caps text-red-500 tracking-widest uppercase">
          Database Console
        </span>
        <h1 className="font-headline-lg text-4xl text-white font-bold uppercase tracking-tight mt-2">
          DB Maintenance & Cleanup
        </h1>
        <p className="font-body-md text-[#b9cac9] max-w-2xl mt-2">
          Oversee Mongoose database metrics, clear old cached data records, purge unused collection tables, or execute a factory database wipe.
        </p>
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

      {/* Grid of Database Collections */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Users Card */}
        <div className="glass-card p-6 flex flex-col justify-between min-h-[220px]">
          <div>
            <span className="material-symbols-outlined text-[#00fbfb] text-3xl mb-3" data-icon="manage_accounts">manage_accounts</span>
            <h3 className="font-headline-md text-lg text-white font-bold uppercase">Users Collection</h3>
            <p className="font-body-sm text-[#b9cac9]/60 text-xs mt-1">Stored user accounts, roles, and salted credentials.</p>
            <p className="text-4xl font-black text-white mt-4">{summary?.usersCount ?? 0} <span className="text-xs text-[#b9cac9]/50 font-normal">Docs</span></p>
          </div>
          <button
            onClick={() => handleClear('users', 'Users')}
            disabled={actioning !== null || (summary?.usersCount ?? 0) === 0}
            className="w-full mt-6 border border-red-900/50 hover:border-red-600/60 hover:bg-red-950/15 text-red-400 font-label-caps text-xs py-2 rounded font-bold tracking-widest transition-all uppercase disabled:opacity-30 disabled:pointer-events-none"
          >
            {actioning === 'users' ? 'Clearing...' : 'Clear Users'}
          </button>
        </div>

        {/* Players Card */}
        <div className="glass-card p-6 flex flex-col justify-between min-h-[220px]">
          <div>
            <span className="material-symbols-outlined text-[#00fbfb] text-3xl mb-3" data-icon="groups">groups</span>
            <h3 className="font-headline-md text-lg text-white font-bold uppercase">Players Roster</h3>
            <p className="font-body-sm text-[#b9cac9]/60 text-xs mt-1">Esports players, aliases, games, and statistic profiles.</p>
            <p className="text-4xl font-black text-white mt-4">{summary?.playersCount ?? 0} <span className="text-xs text-[#b9cac9]/50 font-normal">Docs</span></p>
          </div>
          <button
            onClick={() => handleClear('players', 'Players')}
            disabled={actioning !== null || (summary?.playersCount ?? 0) === 0}
            className="w-full mt-6 border border-red-900/50 hover:border-red-600/60 hover:bg-red-950/15 text-red-400 font-label-caps text-xs py-2 rounded font-bold tracking-widest transition-all uppercase disabled:opacity-30 disabled:pointer-events-none"
          >
            {actioning === 'players' ? 'Clearing...' : 'Clear Roster'}
          </button>
        </div>

        {/* Global Config Card */}
        <div className="glass-card p-6 flex flex-col justify-between min-h-[220px]">
          <div>
            <span className="material-symbols-outlined text-[#00fbfb] text-3xl mb-3" data-icon="shield">shield</span>
            <h3 className="font-headline-md text-lg text-white font-bold uppercase">Branding Config</h3>
            <p className="font-body-sm text-[#b9cac9]/60 text-xs mt-1">Branding values (Organization Name configuration).</p>
            <p className="text-4xl font-black text-white mt-4">{summary?.configCount ?? 0} <span className="text-xs text-[#b9cac9]/50 font-normal">Docs</span></p>
          </div>
          <button
            onClick={() => handleClear('config', 'Branding Config')}
            disabled={actioning !== null || (summary?.configCount ?? 0) === 0}
            className="w-full mt-6 border border-red-900/50 hover:border-red-600/60 hover:bg-red-950/15 text-red-400 font-label-caps text-xs py-2 rounded font-bold tracking-widest transition-all uppercase disabled:opacity-30 disabled:pointer-events-none"
          >
            {actioning === 'config' ? 'Clearing...' : 'Clear Config'}
          </button>
        </div>

      </div>

      {/* Dangerous Reset Box */}
      <div className="glass-card p-8 border border-red-500/20 bg-red-950/5 rounded-lg space-y-6">
        <div>
          <h2 className="font-headline-md text-2xl text-red-500 font-bold uppercase tracking-tight flex items-center gap-2">
            <span className="material-symbols-outlined text-2xl" data-icon="warning">warning</span>
            Factory Reset Sandbox
          </h2>
          <p className="font-body-md text-[#b9cac9] mt-2">
            Warning: This action clears all customized esport athletes from the database and rolls the organization name back to the system factory default (<strong className="text-white">NEXUS ELITE</strong>). Use this only if you want to wipe test data completely and start configuring fresh from scratch.
          </p>
        </div>

        <button
          onClick={handleReset}
          disabled={actioning !== null}
          className="bg-red-600 hover:bg-red-500 text-white font-label-caps tracking-widest py-3 px-8 font-bold clip-corner uppercase transition-all duration-200 shadow-[0_0_15px_rgba(239,68,68,0.2)] hover:shadow-[0_0_20px_rgba(239,68,68,0.4)] disabled:opacity-50"
        >
          {actioning === 'reset' ? 'RESETTING SYSTEM...' : 'FACTORY RESET DATABASE'}
        </button>
      </div>
    </div>
  );
}
