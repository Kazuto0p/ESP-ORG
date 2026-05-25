'use client';

import React, { useState, useEffect, startTransition } from 'react';
import { getPlayers, createPlayer, updatePlayer, deletePlayer, PlayerData } from '@/actions/players';

type PlayerWithId = PlayerData & { _id: string };

const emptyForm: PlayerData = {
  alias: '',
  realName: '',
  role: '',
  game: 'VALORANT',
  silhouetteImage: '',
  realImage: ''
};

export default function PlayersAdminPage() {
  const [players, setPlayers] = useState<PlayerWithId[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState<PlayerData>({ ...emptyForm });
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  const [saving, setSaving] = useState(false);

  const fetchRoster = async () => {
    try {
      const roster = await getPlayers();
      setPlayers(roster);
    } catch (err) {
      console.error('Failed to load roster:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoster();
  }, []);

  const handleEdit = (player: PlayerWithId) => {
    setIsEditing(true);
    setEditId(player._id);
    setForm({
      alias: player.alias,
      realName: player.realName,
      role: player.role,
      game: player.game,
      silhouetteImage: player.silhouetteImage,
      realImage: player.realImage
    });
    setMessage(null);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this player from the roster?')) return;

    try {
      const res = await deletePlayer(id);
      if (res.success) {
        setMessage({ type: 'success', text: 'Player removed successfully.' });
        fetchRoster();
      } else {
        setMessage({ type: 'error', text: res.error || 'Failed to delete player.' });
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
          res = await updatePlayer(editId, form);
        } else {
          res = await createPlayer(form);
        }

        if (res.success) {
          setMessage({
            type: 'success',
            text: editId ? 'Player updated successfully!' : 'Player added to the roster successfully!'
          });
          setIsEditing(false);
          setEditId(null);
          setForm({ ...emptyForm });
          fetchRoster();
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
            Roster Control
          </span>
          <h1 className="font-headline-lg text-4xl text-white font-bold uppercase tracking-tight mt-2">
            Manage Players
          </h1>
          <p className="font-body-md text-[#b9cac9] mt-2">
            Add, update, or remove active esports players from the team catalog database.
          </p>
        </div>
        {!isEditing && (
          <button
            onClick={() => { setIsEditing(true); setMessage(null); }}
            className="self-start sm:self-center bg-[#00dddd] text-[#003737] hover:bg-[#00fbfb] font-label-caps tracking-widest px-6 py-2.5 font-bold clip-corner uppercase transition-all duration-200"
          >
            + ADD PLAYER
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
            {editId ? 'Edit Player Record' : 'Add New Roster Entry'}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-xs font-label-caps tracking-widest text-[#b9cac9] uppercase">Alias / GamerTag</label>
              <input
                type="text"
                value={form.alias}
                onChange={e => setForm({...form, alias: e.target.value})}
                placeholder="e.g. XENON"
                className="w-full bg-[#201f1f] border border-[#3a4a49]/40 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#00fbfb]"
                required
              />
            </div>
            
            <div className="space-y-2">
              <label className="block text-xs font-label-caps tracking-widest text-[#b9cac9] uppercase">Real Name</label>
              <input
                type="text"
                value={form.realName}
                onChange={e => setForm({...form, realName: e.target.value})}
                placeholder="e.g. Arjun Varma"
                className="w-full bg-[#201f1f] border border-[#3a4a49]/40 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#00fbfb]"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-label-caps tracking-widest text-[#b9cac9] uppercase">Role</label>
              <input
                type="text"
                value={form.role}
                onChange={e => setForm({...form, role: e.target.value})}
                placeholder="e.g. IGL / ROAMER"
                className="w-full bg-[#201f1f] border border-[#3a4a49]/40 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#00fbfb]"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-label-caps tracking-widest text-[#b9cac9] uppercase">Game Disciplines</label>
              <select
                value={form.game}
                onChange={e => setForm({...form, game: e.target.value})}
                className="w-full bg-[#201f1f] border border-[#3a4a49]/40 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#00fbfb]"
              >
                <option value="VALORANT">VALORANT</option>
                <option value="MOBILE LEGENDS">MOBILE LEGENDS</option>
                <option value="FREE FIRE MAX">FREE FIRE MAX</option>
                <option value="DOTA 2">DOTA 2</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-label-caps tracking-widest text-[#b9cac9] uppercase">Silhouette Image Cover URL</label>
              <input
                type="url"
                value={form.silhouetteImage}
                onChange={e => setForm({...form, silhouetteImage: e.target.value})}
                placeholder="https://..."
                className="w-full bg-[#201f1f] border border-[#3a4a49]/40 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#00fbfb]"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-label-caps tracking-widest text-[#b9cac9] uppercase">Real Photo Image URL</label>
              <input
                type="url"
                value={form.realImage}
                onChange={e => setForm({...form, realImage: e.target.value})}
                placeholder="https://..."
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
              {saving ? 'SAVING DATA...' : 'SAVE PLAYER'}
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

      {/* Players Catalog Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#3a4a49]/30 bg-[#131313]/60 text-xs font-label-caps tracking-wider text-[#b9cac9] uppercase">
                <th className="p-4 md:p-5">Alias</th>
                <th className="p-4 md:p-5">Full Name</th>
                <th className="p-4 md:p-5">Game</th>
                <th className="p-4 md:p-5">Role</th>
                <th className="p-4 md:p-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#3a4a49]/20 text-sm">
              {players.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-[#b9cac9]/50 font-medium">
                    No players found in the database. Add your first player above!
                  </td>
                </tr>
              ) : (
                players.map((player) => (
                  <tr key={player._id} className="hover:bg-[#131313]/30 transition-colors">
                    <td className="p-4 md:p-5 font-bold text-white uppercase tracking-tight">{player.alias}</td>
                    <td className="p-4 md:p-5 text-[#b9cac9]">{player.realName}</td>
                    <td className="p-4 md:p-5">
                      <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-[#00fbfb]/10 text-[#00fbfb] border border-[#00fbfb]/20">
                        {player.game}
                      </span>
                    </td>
                    <td className="p-4 md:p-5 text-[#b9cac9]">{player.role}</td>
                    <td className="p-4 md:p-5 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => handleEdit(player)}
                          className="p-2 text-xs font-label-caps text-[#00fbfb] border border-[#00fbfb]/20 hover:border-[#00fbfb] rounded transition-all hover:bg-[#00fbfb]/5"
                        >
                          edit
                        </button>
                        <button
                          onClick={() => handleDelete(player._id)}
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
