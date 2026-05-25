"use client";

import React, { useState } from "react";
import { useOrg } from "@/context/OrgContext";

interface Match {
  id: string;
  date: string;
  month: string;
  opponent: string;
  opponentLogo: string;
  time?: string;
  status: "UPCOMING" | "LIVE" | "VICTORY" | "DEFEAT";
  score?: string;
  game: string;
}

export default function MatchesPage() {
  const { orgName } = useOrg();
  const [activeFilter, setActiveFilter] = useState<"ALL" | "UPCOMING" | "RESULTS">("ALL");

  const upcomingMatches: Match[] = [
    {
      id: "up-1",
      date: "24",
      month: "NOV",
      opponent: "VOID WALKERS",
      opponentLogo: "https://lh3.googleusercontent.com/aida-public/AB6AXuAaGtTbx87ZkGu7qK7F4PpVNoVVWtdlAEB7NZ810iRClzyaRHx8w3O_Xym_jiWWJNMdsI2mlBJdaQvSTRAQ06GeRf8apHXukhZn80cj_6oKpHAEYMKjriMDM6bhw-m3mR4XMRyMRKf-dp6pU6uAfHlFTfkaS2SlBdHdZh1Yafm3nj6BBm23QNnj71QkJWW_HY_vL7jLcT8mfhpiXLJ6zdbnxWAztn2Xi-vX9YIDgEot6sQ4DzoaFTnLnCQRx6pYYrUQMN6bXmF_pRQW",
      time: "18:00 UTC",
      status: "UPCOMING",
      game: "Valorant Masters",
    },
    {
      id: "up-2",
      date: "02",
      month: "DEC",
      opponent: "CYBER LEGION",
      opponentLogo: "https://lh3.googleusercontent.com/aida-public/AB6AXuCVrz-eSU0rAHgscHNSxaWE-f7xH6MY6x29yB9ym_Lg_PAmBi3YV93kSGnuAkTwPETnHYBOogAznqD_aoquN-Bljqhw-lHcVKxxfSKQ4t_GPqlRuRj3GSloV5PgV3WiZ9IZOOsr7XBagUu-85b972wYiDfL1DZfg8PGEuvCH49Md1foTciAwCS1D_Y7aRw2IS9FIJL5fzlhbww2_TYCgE-3kGhV8TPs2j4C0sHmqmCq7j5-6fZaeF1Y4CV5oqrSvt5loJVo6_GJUehB",
      time: "20:30 UTC",
      status: "UPCOMING",
      game: "League of Legends",
    },
  ];

  const recentResults: Match[] = [
    {
      id: "res-1",
      date: "28",
      month: "OCT",
      opponent: "E-TITANS",
      opponentLogo: "https://lh3.googleusercontent.com/aida-public/AB6AXuD9X3kiKVvWolEn39tDh34Nwj4uavoNoh-PspSwu1aDWeRZOjBPItDnzEwWmoJVIOBkYi97sisJEVTG5aFdjgtuGiSbItB2j0EboLKqhyP2eHSh7tSVFfRZOlyrJmTkbrfpjkwYCC2VGXQwc6vn_JTqSeQXhOCNao-ceYqD_8pxzxLZLL3xhX2kMUz2QfZkFQ7jIpYCOA0mOMhBsZz4avErl6JZmepwp-4AADO1fprPq9nn3rQZdlM1dPr4h0M-pGrgvKv8-Q5qGIpe",
      score: "3 - 1",
      status: "VICTORY",
      game: "Tokyo Masters Finals",
    },
    {
      id: "res-2",
      date: "22",
      month: "OCT",
      opponent: "GLITCH ESPORTS",
      opponentLogo: "https://lh3.googleusercontent.com/aida-public/AB6AXuBMkNo1uX_oH8BVw-DAlPLPtSzGu8Y8fbW4Wv5EDJ0IUKXWaVX3exrU-yoiFVx47iy6phJpZe5_XdZCc1YfyegWPGjTEvhpnCfMBIdhI3O7pyNVcWirLHIkFZXGk9U0wAcqXmzGTjDFtSpU5fTp3RPBC-rhPEYLwI7yy7AmuG6Z9W7HhMPG9IJWuxRoIZ_tHF3RDo5R0RAA3GTbjbrkC2FM1MSUI5mX77ee3Pf1z7VvCW9iPc2rcM19RG6MVCUzZm5Ubg0qqxq-Cj67",
      score: "2 - 3",
      status: "DEFEAT",
      game: "LoL Semifinals",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#e5e2e1] py-12 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto font-body-md">
      
      {/* Header Area */}
      <div className="relative mb-16 border-b border-[#3a4a49]/30 pb-10">
        <div>
          <span className="font-label-caps text-label-caps text-[#00fbfb] tracking-widest uppercase">
            War Room Live
          </span>
          <h1 className="font-display-lg text-headline-lg-mobile md:text-display-lg text-white font-bold uppercase italic tracking-tighter mt-2">
            BATTLE LOG & SCHEDULE
          </h1>
          <p className="font-body-lg text-[#b9cac9] max-w-2xl mt-4 leading-relaxed">
            Track the dominance of {orgName.toUpperCase()}. Upcoming warfare schedules and past victory records are synchronized in real-time.
          </p>
        </div>

        {/* HUD Details */}
        <div className="absolute top-0 right-0 text-right text-[#00fbfb]/30 font-label-caps text-[10px] tracking-widest hidden md:block select-none">
          <p>LATENCY: 12MS</p>
          <p>STATUS: OPTIMIZED</p>
          <p>REGION: GLOBAL_HUB</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-4 mb-12 border-b border-[#3a4a49]/20 pb-4">
        {(["ALL", "UPCOMING", "RESULTS"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveFilter(tab)}
            className={`px-6 py-2 font-label-caps text-label-caps tracking-widest border transition-all active:scale-95 duration-200 ${
              activeFilter === tab
                ? "bg-[#00fbfb] text-black border-[#00fbfb] font-bold"
                : "border-[#3a4a49]/40 text-[#b9cac9] hover:text-white hover:border-[#b9cac9]"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* UPCOMING MATCHES TIMELINE */}
        {(activeFilter === "ALL" || activeFilter === "UPCOMING") && (
          <section className={`${activeFilter === "UPCOMING" ? "lg:col-span-12" : "lg:col-span-7"}`}>
            <div className="flex items-center gap-4 mb-10">
              <span className="material-symbols-outlined text-[#00fbfb]" data-icon="event_upcoming">
                event_upcoming
              </span>
              <h2 className="font-headline-md text-headline-md uppercase text-white font-bold">
                Upcoming Matches
              </h2>
            </div>

            <div className="relative pl-8 border-l border-[#3a4a49]/40 ml-4 space-y-12">
              {upcomingMatches.map((match) => (
                <div key={match.id} className="relative">
                  {/* Timeline Point */}
                  <div className="absolute -left-[43px] top-1.5 w-6 h-6 bg-[#0A0A0A] border-2 border-[#00fbfb] rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(0,251,251,0.4)]">
                    <div className="w-2 h-2 bg-[#00fbfb] rounded-full animate-pulse"></div>
                  </div>

                  {/* Card Container */}
                  <div className="glass-panel p-6 border border-[#3a4a49]/20 hover:border-[#00fbfb]/50 transition-all duration-300 relative group clip-corner bg-[#131313]/60">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div className="flex items-center gap-6">
                        <div className="text-center min-w-[50px]">
                          <p className="font-label-caps text-[11px] text-[#b9cac9]/50 tracking-wider">
                            {match.month}
                          </p>
                          <p className="font-stat-value text-3xl font-extrabold text-white">
                            {match.date}
                          </p>
                        </div>
                        <div className="h-10 w-[1px] bg-[#3a4a49]/40"></div>
                        <div>
                          <p className="font-label-caps text-[11px] text-[#00fbfb] tracking-wider mb-1">
                            {match.game}
                          </p>
                          <h3 className="font-headline-md text-xl text-white font-bold uppercase tracking-tight">
                            {orgName.split(" ")[0].toUpperCase()} <span className="text-[#b9cac9]/40 font-normal">VS</span> {match.opponent}
                          </h3>
                        </div>
                      </div>

                      <div className="flex items-center justify-between md:justify-end gap-6 border-t border-[#3a4a49]/10 md:border-none pt-4 md:pt-0">
                        <div className="text-left md:text-right">
                          <p className="font-label-caps text-[12px] text-white font-mono tracking-wider">
                            {match.time}
                          </p>
                          <p className="font-label-caps text-[10px] text-[#b9cac9]/50 tracking-widest mt-1">
                            LIVE TRANSMISSION
                          </p>
                        </div>
                        <button className="bg-[#00fbfb]/10 hover:bg-[#00fbfb] text-[#00fbfb] hover:text-black border border-[#00fbfb]/30 font-label-caps text-[11px] px-5 py-2 font-bold tracking-widest transition-all active:scale-95 duration-200 clip-corner">
                          REMIND ME
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* RECENT RESULTS */}
        {(activeFilter === "ALL" || activeFilter === "RESULTS") && (
          <section className={`${activeFilter === "RESULTS" ? "lg:col-span-12" : "lg:col-span-5"}`}>
            <div className="flex items-center gap-4 mb-10">
              <span className="material-symbols-outlined text-[#00fbfb]" data-icon="military_tech">
                military_tech
              </span>
              <h2 className="font-headline-md text-headline-md uppercase text-white font-bold">
                Recent Results
              </h2>
            </div>

            <div className="space-y-6">
              {recentResults.map((match) => {
                const isVictory = match.status === "VICTORY";
                return (
                  <div
                    key={match.id}
                    className={`p-6 border bg-[#131313]/60 relative overflow-hidden clip-corner transition-all duration-300 ${
                      isVictory
                        ? "border-[#00fbfb]/30 hover:border-[#00fbfb]/70"
                        : "border-red-500/20 hover:border-red-500/50"
                    }`}
                  >
                    {/* Status Badge */}
                    <div className="flex justify-between items-center mb-4">
                      <span className="font-label-caps text-[10px] text-[#b9cac9]/50 tracking-widest uppercase">
                        {match.month} {match.date}, 2024 &bull; {match.game}
                      </span>
                      <span
                        className={`font-label-caps text-[10px] font-bold px-2 py-0.5 tracking-wider rounded-sm ${
                          isVictory
                            ? "bg-[#00fbfb]/10 text-[#00fbfb] border border-[#00fbfb]/30"
                            : "bg-red-500/10 text-red-400 border border-red-500/30"
                        }`}
                      >
                        {match.status}
                      </span>
                    </div>

                    {/* Battle Scoreboard */}
                    <div className="flex items-center justify-between gap-4 py-2">
                      <div className="flex items-center gap-3">
                        <span className="font-headline-md text-lg text-white font-bold uppercase">
                          {orgName.split(" ")[0].toUpperCase()}
                        </span>
                      </div>

                      <div className="bg-black/40 border border-[#3a4a49]/30 rounded-md px-6 py-2 min-w-[100px] text-center">
                        <span className="font-mono text-2xl font-bold tracking-widest text-white">
                          {match.score}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="font-headline-md text-lg text-[#b9cac9] font-bold uppercase">
                          {match.opponent}
                        </span>
                      </div>
                    </div>

                    {/* Match Action */}
                    <div className="mt-4 pt-4 border-t border-[#3a4a49]/10 flex justify-end">
                      <button className="text-[#00fbfb] hover:text-[#00dddd] font-label-caps text-[11px] font-bold tracking-widest flex items-center gap-1.5 transition-colors group">
                        WATCH REPLAY
                        <span className="material-symbols-outlined text-[14px] transition-transform group-hover:translate-x-0.5">
                          arrow_right_alt
                        </span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

      </div>
    </div>
  );
}
