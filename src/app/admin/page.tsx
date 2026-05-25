import React from 'react';
import Link from 'next/link';
import { getOrgName } from '@/actions/config';
import { getPlayers } from '@/actions/players';
import { getTransmissions } from '@/actions/transmissions';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardOverview() {
  const orgName = await getOrgName();
  const players = await getPlayers();
  const transmissions = await getTransmissions();

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div>
        <span className="font-label-caps text-label-caps text-[#00fbfb] tracking-widest uppercase">
          Management Console
        </span>
        <h1 className="font-headline-lg text-4xl md:text-5xl text-white font-bold uppercase tracking-tight mt-2">
          Admin Dashboard
        </h1>
        <p className="font-body-md text-[#b9cac9] max-w-xl mt-2">
          Control your organization's dynamic parameters, manage competitive rosters, and oversee global settings.
        </p>
      </div>

      {/* Grid Status Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Org Name Card */}
        <div className="glass-card p-6 flex flex-col justify-between min-h-[160px]">
          <div>
            <span className="material-symbols-outlined text-[#00fbfb] text-3xl mb-4" data-icon="shield">shield</span>
            <h3 className="font-headline-md text-lg text-white font-bold uppercase">Org Identity</h3>
            <p className="text-xl font-black text-white mt-2 tracking-tight">{orgName}</p>
          </div>
          <Link 
            href="/admin/config" 
            className="text-xs text-[#00fbfb] font-label-caps tracking-widest mt-4 hover:underline flex items-center gap-1"
          >
            EDIT CONFIG <span className="material-symbols-outlined text-[12px]" data-icon="chevron_right">chevron_right</span>
          </Link>
        </div>

        {/* Players Card */}
        <div className="glass-card p-6 flex flex-col justify-between min-h-[160px]">
          <div>
            <span className="material-symbols-outlined text-[#c0c0c0] text-3xl mb-4" data-icon="groups">groups</span>
            <h3 className="font-headline-md text-lg text-white font-bold uppercase">Active Roster</h3>
            <p className="text-4xl font-black text-[#c0c0c0] mt-2">{players.length}</p>
          </div>
          <Link 
            href="/admin/players" 
            className="text-xs text-[#00fbfb] font-label-caps tracking-widest mt-4 hover:underline flex items-center gap-1"
          >
            MANAGE ROSTER <span className="material-symbols-outlined text-[12px]" data-icon="chevron_right">chevron_right</span>
          </Link>
        </div>

        {/* Transmissions Card */}
        <div className="glass-card p-6 flex flex-col justify-between min-h-[160px]">
          <div>
            <span className="material-symbols-outlined text-[#00fbfb] text-3xl mb-4" data-icon="feed">feed</span>
            <h3 className="font-headline-md text-lg text-white font-bold uppercase">News Feeds</h3>
            <p className="text-4xl font-black text-[#00fbfb] mt-2">{transmissions.length}</p>
          </div>
          <Link 
            href="/admin/transmissions" 
            className="text-xs text-[#00fbfb] font-label-caps tracking-widest mt-4 hover:underline flex items-center gap-1"
          >
            MANAGE NEWS <span className="material-symbols-outlined text-[12px]" data-icon="chevron_right">chevron_right</span>
          </Link>
        </div>

        {/* Database Status Card */}
        <div className="glass-card p-6 flex flex-col justify-between min-h-[160px]">
          <div>
            <span className="material-symbols-outlined text-green-500 text-3xl mb-4" data-icon="database">database</span>
            <h3 className="font-headline-md text-lg text-white font-bold uppercase">MongoDB Status</h3>
            <p className="text-sm font-semibold text-green-400 mt-3 flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
              CONNECTED
            </p>
          </div>
          <div className="text-[10px] text-[#b9cac9]/50 font-label-caps tracking-wider mt-4">
            Atlas Cluster0 (Active)
          </div>
        </div>
      </div>

      {/* Fast actions section */}
      <div className="glass-card p-8">
        <h2 className="font-headline-md text-2xl text-white font-bold uppercase tracking-tight mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link 
            href="/admin/players" 
            className="flex items-center justify-between p-4 rounded-lg bg-[#201f1f]/50 hover:bg-[#2a2a2a] border border-[#3a4a49]/30 transition-all group"
          >
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[#00fbfb]" data-icon="person_add">person_add</span>
              <span className="text-white font-semibold">Add New Player</span>
            </div>
            <span className="material-symbols-outlined text-[#b9cac9] group-hover:text-[#00fbfb] transition-colors" data-icon="arrow_forward">arrow_forward</span>
          </Link>

          <Link 
            href="/admin/transmissions" 
            className="flex items-center justify-between p-4 rounded-lg bg-[#201f1f]/50 hover:bg-[#2a2a2a] border border-[#3a4a49]/30 transition-all group"
          >
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[#00fbfb]" data-icon="post_add">post_add</span>
              <span className="text-white font-semibold">Publish News</span>
            </div>
            <span className="material-symbols-outlined text-[#b9cac9] group-hover:text-[#00fbfb] transition-colors" data-icon="arrow_forward">arrow_forward</span>
          </Link>

          <Link 
            href="/admin/config" 
            className="flex items-center justify-between p-4 rounded-lg bg-[#201f1f]/50 hover:bg-[#2a2a2a] border border-[#3a4a49]/30 transition-all group"
          >
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[#00fbfb]" data-icon="edit">edit</span>
              <span className="text-white font-semibold">Update Branding</span>
            </div>
            <span className="material-symbols-outlined text-[#b9cac9] group-hover:text-[#00fbfb] transition-colors" data-icon="arrow_forward">arrow_forward</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
