"use client";

import React, { useState, useEffect } from "react";
import { useOrg } from "@/context/OrgContext";
import { getPlayers } from "@/actions/players";

interface Player {
  id: string;
  tag: string;
  name: string;
  role: string;
  image: string;
  badge?: string;
  stats: { label: string; value: string }[];
}

interface TeamRoster {
  game: string;
  players: Player[];
  staff: Player[];
}

const rostersData: Record<string, TeamRoster> = {
  "MOBILE LEGENDS": {
    game: "MOBILE LEGENDS",
    players: [
      {
        id: "ml-1",
        tag: "XENON",
        name: "Arjun Varma",
        role: "IGL / ROAMER",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAQjV0M8VZxfLIwob1QNozz5GlyzNejji4RzcO02E47mlPTO6KW_7HZsHfeJtetjVbCj_MgS-zi-kiXR8QkN19FFYJs4c26IF46K5W9Ip-bIgbR8PG5WoFsc4AZBBp4IwVwhXr0j_h7NFKnUE6YHLJz-fOzdt-l7nLBSLoOFchxzfyA-8n45tg6XBGRL4jLdq6ArgBM9NztBPcH-hFgwhExmATnhJ2pn726Z0OEv7jQUmlP9oBVsc258KyHDf1UnzP9CLxW3vpwVBCC",
        badge: "CAPTAIN",
        stats: [
          { label: "Win Rate", value: "76.4%" },
          { label: "KDA Ratio", value: "4.8" },
          { label: "Games", value: "312" },
        ],
      },
      {
        id: "ml-2",
        tag: "VORTEX",
        name: "Leo Richardson",
        role: "JUNGLER",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCtfKWA2_YVIyYX08fAhBi0x2LiP74fAB6XmT2vmUzz19WefhaALTlq_0VbOZbXFtds36Y62IAj_nDEi7JSno3IX-N0JOMRj7cMU3Or0Ty9SWRR0hB1XiJXPjVxqmuFaOVpEJaqyd6LOcgchj7AO3LwER0fqHNtGz6trcwobRcIKQe0T-Nllum_WSNEgbvS1m1RTWOJEuGqhy-sPlV_rE6ibT2JeTWG8_tY6O4Xk3t5vOVo4_3RdfSO-Ie_20uR9TyEmkrL80vJ24I2",
        stats: [
          { label: "Win Rate", value: "72.1%" },
          { label: "KDA Ratio", value: "5.2" },
          { label: "Games", value: "284" },
        ],
      },
      {
        id: "ml-3",
        tag: "PHANTOM",
        name: "Kaito Sato",
        role: "GOLD LANE",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCE9irfOiwvspnaU734fsswX7klDtFLRF6adq-tkgGf_j2NO-3rpMoMpuXj4Gu-61mfKLjUGpMz92UBoftT667QnbaPpF6A1A8XwFjLI7rvikB_1zS8HjN-A0OCpv4bxqvkM0cX0xAg712WcivU0TUf5HK3fDn17HoYO6ghfhgLexR3y_kOiilrMWncrQWhRmRiw3JUj7k1zszd-Fh-hCr9Aky7ub370alElva-aNO8-pQcNqgrdNqsg_rZcbSnMk4rE1knBc8KJ08l",
        stats: [
          { label: "Win Rate", value: "78.9%" },
          { label: "KDA Ratio", value: "6.1" },
          { label: "Games", value: "299" },
        ],
      },
      {
        id: "ml-4",
        tag: "RAZOR",
        name: "Marcus Thorne",
        role: "EXP LANE",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCqK7cuYXFFjvBJlDPJkNpTHzc-oZPgszLDdlNxrGG2jYztPcl-zO7lqxEfB9SRFaJFuMxA53nfr1zSwmgeLnKB_vnpz3sXNh9fK9aUbRh_q9ynlfmv0JMBTBAJUxz9jmhP1kse1bVYRBdzd0YS4NAgAknyJ531orfzQec_qtQ_4EHD374OGiKsgLW-265vaBmVj9CD9Yo4ztrCM2Td9U-YP6vVznZ13ZE6bIgfUy6hgb9Bb7YjL-8V3NrvofJvOwjsG6h-8S2Ydjba",
        stats: [
          { label: "Win Rate", value: "69.5%" },
          { label: "KDA Ratio", value: "3.9" },
          { label: "Games", value: "340" },
        ],
      },
      {
        id: "ml-5",
        tag: "CYPHER",
        name: "David Chen",
        role: "MID LANE",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB_-K82rH27utTilEGHZlGP-Ud3EmH-GI0zQ5oh30EPet-yX68iLHY0I_TPKXgu8hz2z0pyjTU2CuhBxE_1ZpYPAkoKvR8FbLvFOLgL-0aVUUUM3u00OXiomHuST_JSF6aghWlsW-usaqYVwW8cO_aC4fRNHAsutoRbafjSGP3fVSZBfkUxG9sFwTdEyYH-myAA6MZEHJ-SISxH11zsY8WyerFjxRmHh3bi0Y7_kbAntP_Sjfd9hDn3q90XfX5l2g_lrE3JG1ikBzYl",
        stats: [
          { label: "Win Rate", value: "71.0%" },
          { label: "KDA Ratio", value: "4.5" },
          { label: "Games", value: "305" },
        ],
      },
    ],
    staff: [
      {
        id: "ml-s1",
        tag: "MENTOR",
        name: "Samuel Drake",
        role: "HEAD COACH",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBqSfzgxSM6Dbr0rLk-FtiqRbpnTRqCB6L_5WyHo8iFw7OHusrgrzSW0SHXXekoTKojukIbKvaiywGCewf4D_4OK8l-eDvpPZ3wPN1sROJTJntJ6l-VxSnw2i--Gehsg5aiWM3sMHQdMFyXLRN5-t4cRd5U8L46lhTqhVmlCO8dwQHCjD6VC5-QWo6JZ03HNBNgkAhZp4fi_65rd--ljVzyULXQvaOtXhrx7BnX701-l36YHVQdtlW7lghlRyyk4yqzm14vbBObBc0m",
        stats: [{ label: "Experience", value: "8 Years" }],
      },
      {
        id: "ml-s2",
        tag: "DATA",
        name: "Elena Rossi",
        role: "ANALYST",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA3rWtcg3XpucOX9Urz5Q5piAp3HcK21qTzkUvYEVfYQxcpMzCsQgSK-_f3CFnVWqobwe_LbJLwSBf4W7mLP2PtpXwQQjCAeaEqpclOAp9x4YPzoqx-3ixSwEAnJJXvlegLnVpdVnIUSdLUj2Mwgwl5Lelxuwmv-NoSWZxScK1UdkJtuTyvTzksrJ0MUsyGcHSuJ_oSiqNdgfl17k0BSebXMyMxUmHvkeszZSIXcwPZ7dWSNnR3c3tDnU6uYUkFNZNDb3ABbgzUK0qB",
        stats: [{ label: "Database", value: "ML_DATA_v9.2" }],
      },
    ],
  },
  "FREE FIRE MAX": {
    game: "FREE FIRE MAX",
    players: [
      {
        id: "ff-1",
        tag: "STORM",
        name: "Vijay Kumar",
        role: "RUSHER",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAQjV0M8VZxfLIwob1QNozz5GlyzNejji4RzcO02E47mlPTO6KW_7HZsHfeJtetjVbCj_MgS-zi-kiXR8QkN19FFYJs4c26IF46K5W9Ip-bIgbR8PG5WoFsc4AZBBp4IwVwhXr0j_h7NFKnUE6YHLJz-fOzdt-l7nLBSLoOFchxzfyA-8n45tg6XBGRL4jLdq6ArgBM9NztBPcH-hFgwhExmATnhJ2pn726Z0OEv7jQUmlP9oBVsc258KyHDf1UnzP9CLxW3vpwVBCC",
        badge: "CAPTAIN",
        stats: [
          { label: "Headshot %", value: "62.4%" },
          { label: "K/D Ratio", value: "3.9" },
          { label: "Matches", value: "480" },
        ],
      },
      {
        id: "ff-2",
        tag: "EAGLE",
        name: "Rashed Khan",
        role: "SNIPER",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCtfKWA2_YVIyYX08fAhBi0x2LiP74fAB6XmT2vmUzz19WefhaALTlq_0VbOZbXFtds36Y62IAj_nDEi7JSno3IX-N0JOMRj7cMU3Or0Ty9SWRR0hB1XiJXPjVxqmuFaOVpEJaqyd6LOcgchj7AO3LwER0fqHNtGz6trcwobRcIKQe0T-Nllum_WSNEgbvS1m1RTWOJEuGqhy-sPlV_rE6ibT2JeTWG8_tY6O4Xk3t5vOVo4_3RdfSO-Ie_20uR9TyEmkrL80vJ24I2",
        stats: [
          { label: "Accuracy", value: "88.1%" },
          { label: "K/D Ratio", value: "4.1" },
          { label: "Matches", value: "410" },
        ],
      },
    ],
    staff: [],
  },
  "VALORANT": {
    game: "VALORANT",
    players: [
      {
        id: "val-1",
        tag: "BLAZE",
        name: "Alex Mercer",
        role: "DUELIST",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAQjV0M8VZxfLIwob1QNozz5GlyzNejji4RzcO02E47mlPTO6KW_7HZsHfeJtetjVbCj_MgS-zi-kiXR8QkN19FFYJs4c26IF46K5W9Ip-bIgbR8PG5WoFsc4AZBBp4IwVwhXr0j_h7NFKnUE6YHLJz-fOzdt-l7nLBSLoOFchxzfyA-8n45tg6XBGRL4jLdq6ArgBM9NztBPcH-hFgwhExmATnhJ2pn726Z0OEv7jQUmlP9oBVsc258KyHDf1UnzP9CLxW3vpwVBCC",
        badge: "STAR PLAYER",
        stats: [
          { label: "ACS", value: "284" },
          { label: "HS Rate", value: "32.1%" },
          { label: "KAST", value: "78.4%" },
        ],
      },
      {
        id: "val-2",
        tag: "SHADOW",
        name: "Elena Rostova",
        role: "INITIATOR",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCtfKWA2_YVIyYX08fAhBi0x2LiP74fAB6XmT2vmUzz19WefhaALTlq_0VbOZbXFtds36Y62IAj_nDEi7JSno3IX-N0JOMRj7cMU3Or0Ty9SWRR0hB1XiJXPjVxqmuFaOVpEJaqyd6LOcgchj7AO3LwER0fqHNtGz6trcwobRcIKQe0T-Nllum_WSNEgbvS1m1RTWOJEuGqhy-sPlV_rE6ibT2JeTWG8_tY6O4Xk3t5vOVo4_3RdfSO-Ie_20uR9TyEmkrL80vJ24I2",
        stats: [
          { label: "ACS", value: "215" },
          { label: "Assists/Round", value: "0.45" },
          { label: "KAST", value: "81.2%" },
        ],
      },
    ],
    staff: [],
  },
  "DOTA 2": {
    game: "DOTA 2",
    players: [
      {
        id: "d2-1",
        tag: "MIDAS",
        name: "Arthur Pendragon",
        role: "CARRY (POS 1)",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAQjV0M8VZxfLIwob1QNozz5GlyzNejji4RzcO02E47mlPTO6KW_7HZsHfeJtetjVbCj_MgS-zi-kiXR8QkN19FFYJs4c26IF46K5W9Ip-bIgbR8PG5WoFsc4AZBBp4IwVwhXr0j_h7NFKnUE6YHLJz-fOzdt-l7nLBSLoOFchxzfyA-8n45tg6XBGRL4jLdq6ArgBM9NztBPcH-hFgwhExmATnhJ2pn726Z0OEv7jQUmlP9oBVsc258KyHDf1UnzP9CLxW3vpwVBCC",
        badge: "CAPTAIN",
        stats: [
          { label: "GPM", value: "810" },
          { label: "XPM", value: "790" },
          { label: "KDA", value: "6.4" },
        ],
      },
    ],
    staff: [],
  },
};

export default function RostersPage() {
  const { orgName } = useOrg();
  const [activeCategory, setActiveCategory] = useState<string>("MOBILE LEGENDS");
  const [dbPlayers, setDbPlayers] = useState<any[]>([]);

  useEffect(() => {
    async function loadDbPlayers() {
      try {
        const roster = await getPlayers();
        setDbPlayers(roster);
      } catch (err) {
        console.error("Failed to load db players on rosters:", err);
      }
    }
    loadDbPlayers();
  }, []);

  const activeRoster = rostersData[activeCategory] || rostersData["MOBILE LEGENDS"];

  // Filter and map database players matching activeCategory
  const gameDbPlayers = dbPlayers
    .filter((p) => p.game === activeCategory)
    .map((p) => ({
      id: p._id,
      tag: p.alias.toUpperCase(),
      name: p.realName,
      role: p.role.toUpperCase(),
      image: p.realImage || p.silhouetteImage,
      badge: "PRO PLAYER",
      stats: [
        { label: "Win Rate", value: "75.0%" },
        { label: "KDA Ratio", value: "4.5" },
        { label: "Matches", value: "150" }
      ]
    }));

  const allPlayers = [...activeRoster.players, ...gameDbPlayers];

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#e5e2e1] py-12 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto font-body-md">
      
      {/* Page Header */}
      <header className="mb-16 border-b border-[#3a4a49]/30 pb-10">
        <div>
          <span className="font-label-caps text-label-caps text-[#00fbfb] tracking-widest uppercase">
            CHAMPIONS GALLERY
          </span>
          <h1 className="font-display-lg text-headline-lg-mobile md:text-display-lg text-white font-bold uppercase tracking-tight mt-2">
            Active Rosters
          </h1>
          <p className="font-body-lg text-[#b9cac9] max-w-2xl mt-4 leading-relaxed">
            Meet the elite athletes rewriting competitive history under the {orgName.toUpperCase()} banner.
          </p>
        </div>
      </header>

      {/* Game Filters */}
      <div className="flex flex-wrap gap-4 mb-16">
        {Object.keys(rostersData).map((catName) => (
          <button
            key={catName}
            onClick={() => setActiveCategory(catName)}
            className={`px-8 py-3 font-label-caps text-label-caps tracking-widest border transition-all active:scale-95 duration-200 clip-corner font-bold ${
              activeCategory === catName
                ? "bg-[#00fbfb] text-black border-[#00fbfb] shadow-[0_0_15px_rgba(0,251,251,0.3)]"
                : "border-[#3a4a49]/40 text-[#b9cac9] hover:text-white hover:border-[#00fbfb]/50 bg-[#131313]/40"
            }`}
          >
            {catName}
          </button>
        ))}
      </div>

      {/* Roster Listing Grid */}
      <div className="space-y-24">
        
        {/* Main squad grid */}
        <div>
          <div className="flex items-end justify-between mb-8 border-b border-[#3a4a49]/30 pb-4">
            <h2 className="font-headline-md text-headline-md text-white font-bold uppercase tracking-tight">
              MAIN SQUAD <span className="text-[#00fbfb]">/ ROSTER</span>
            </h2>
            <span className="font-label-caps text-[11px] text-[#b9cac9]/50 tracking-wider">
              ACTIVE ROSTER [{allPlayers.length} Players]
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-gutter">
            {allPlayers.map((player) => (
              <div
                key={player.id}
                className="glass-card p-4 group relative overflow-hidden bg-[#131313]/60 border border-[#3a4a49]/30 hover:border-[#00fbfb]/50 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[3/4] mb-6 overflow-hidden bg-[#201f1f]/50">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10"></div>
                    <img
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-105 group-hover:scale-110"
                      alt={player.tag}
                      src={player.image}
                    />
                    {player.badge && (
                      <div className="absolute top-4 right-4 z-20 font-label-caps text-[10px] bg-[#00fbfb]/10 text-[#00fbfb] px-2.5 py-1 border border-[#00fbfb]/30 backdrop-blur-md font-bold rounded-sm">
                        {player.badge}
                      </div>
                    )}
                  </div>

                  <div className="space-y-1">
                    <p className="font-label-caps text-[11px] text-[#00fbfb] tracking-wider font-bold">
                      {player.role}
                    </p>
                    <h3 className="font-headline-md text-2xl text-white font-extrabold uppercase tracking-tighter">
                      {player.tag}
                    </h3>
                    <p className="font-body-md text-[#b9cac9] text-[14px]">{player.name}</p>
                  </div>
                </div>

                {/* Player stats inside cards to make it premium */}
                <div className="mt-6 pt-4 border-t border-[#3a4a49]/20 flex items-center justify-between text-center">
                  {player.stats.map((stat, i) => (
                    <div key={i} className="flex-1">
                      <p className="text-[#b9cac9]/50 font-label-caps text-[9px] tracking-wider uppercase">
                        {stat.label}
                      </p>
                      <p className="text-white font-mono text-[14px] font-bold mt-0.5">
                        {stat.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Coaching staff grid */}
        {activeRoster.staff.length > 0 && (
          <div>
            <div className="flex items-end justify-between mb-8 border-b border-[#3a4a49]/30 pb-4">
              <h2 className="font-headline-md text-headline-md text-white font-bold uppercase tracking-tight">
                COACHING & OPS <span className="text-[#00fbfb]">/ STAFF</span>
              </h2>
              <span className="font-label-caps text-[11px] text-[#b9cac9]/50 tracking-wider">
                STAFF [{activeRoster.staff.length} Active]
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-gutter">
              {activeRoster.staff.map((staffMem) => (
                <div
                  key={staffMem.id}
                  className="glass-card p-4 group relative overflow-hidden bg-[#131313]/60 border border-[#3a4a49]/30 hover:border-[#00fbfb]/50 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[3/4] mb-6 overflow-hidden bg-[#201f1f]/50">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10"></div>
                      <img
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-105 group-hover:scale-110"
                        alt={staffMem.tag}
                        src={staffMem.image}
                      />
                    </div>

                    <div className="space-y-1">
                      <p className="font-label-caps text-[11px] text-[#00fbfb] tracking-wider font-bold">
                        {staffMem.role}
                      </p>
                      <h3 className="font-headline-md text-2xl text-white font-extrabold uppercase tracking-tighter">
                        {staffMem.tag}
                      </h3>
                      <p className="font-body-md text-[#b9cac9] text-[14px]">{staffMem.name}</p>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#3a4a49]/20 flex items-center justify-between text-center">
                    {staffMem.stats.map((stat, i) => (
                      <div key={i} className="flex-grow text-center">
                        <p className="text-[#b9cac9]/50 font-label-caps text-[9px] tracking-wider uppercase">
                          {stat.label}
                        </p>
                        <p className="text-[#00fbfb] font-mono text-[14px] font-bold mt-0.5">
                          {stat.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
