"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { useOrg } from "@/context/OrgContext";

export default function Home() {
  const { orgName } = useOrg();
  const heroRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    // Parallax scroll fallback listener for browsers without CSS scroll-timeline support
    const handleScroll = () => {
      if (!heroRef.current || !layerRef.current) return;
      const scrollY = window.scrollY;
      const heroHeight = heroRef.current.offsetHeight;
      if (scrollY <= heroHeight) {
        const speed = 0.4;
        layerRef.current.style.transform = `translateY(${scrollY * speed}px)`;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-[#0A0A0A] text-[#e5e2e1] overflow-hidden font-body-md">
      
      {/* Cinematic Hero Section */}
      <header
        ref={heroRef}
        className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0A0A0A]/60 to-[#0A0A0A] z-10"></div>
          <div className="absolute inset-0 streak-animation opacity-40 z-10"></div>
          <img
            ref={layerRef}
            alt="Arena Background"
            className="w-full h-full object-cover grayscale brightness-35 scale-105 transition-transform duration-300 ease-out"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMkNo1uX_oH8BVw-DAlPLPtSzGu8Y8fbW4Wv5EDJ0IUKXWaVX3exrU-yoiFVx47iy6phJpZe5_XdZCc1YfyegWPGjTEvhpnCfMBIdhI3O7pyNVcWirLHIkFZXGk9U0wAcqXmzGTjDFtSpU5fTp3RPBC-rhPEYLwI7yy7AmuG6Z9W7HhMPG9IJWuxRoIZ_tHF3RDo5R0RAA3GTbjbrkC2FM1MSUI5mX77ee3Pf1z7VvCW9iPc2rcM19RG6MVCUzZm5Ubg0qqxq-Cj67"
          />
        </div>

        <div className="relative z-20 text-center px-margin-mobile md:px-margin-desktop max-w-4xl mx-auto">
          <div className="flex justify-center mb-6">
            <span className="font-label-caps text-label-caps text-[#00fbfb] px-4 py-1.5 border border-[#00fbfb]/30 bg-[#00fbfb]/10 tracking-widest uppercase rounded-sm">
              ESTABLISHED 2024
            </span>
          </div>
          <h1 className="font-display-lg text-headline-lg-mobile md:text-display-lg leading-none mb-8 tracking-tighter text-white font-bold">
            THE FUTURE OF <br />
            <span className="text-[#00fbfb] neon-glow-cyan italic font-extrabold tracking-normal">
              DOMINANCE
            </span>
          </h1>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button className="group relative px-10 py-4 font-label-caps text-label-caps bg-[#00fbfb] text-black font-bold tracking-widest overflow-hidden transition-all hover:bg-[#00dddd] active:scale-95 duration-300 rounded-sm">
              <span className="relative z-10 flex items-center gap-2">
                WATCH LIVE
                <span className="material-symbols-outlined text-black text-[20px] transition-transform group-hover:translate-x-1" data-icon="play_arrow">
                  play_arrow
                </span>
              </span>
            </button>
            <button className="px-10 py-4 font-label-caps text-label-caps border border-[#3a4a49] hover:border-[#00fbfb] hover:text-[#00fbfb] bg-black/40 backdrop-blur-md transition-all active:scale-95 tracking-widest text-[#b9cac9] rounded-sm">
              JOIN THE FEED
            </button>
          </div>
        </div>

        {/* HUD Decorative Elements */}
        <div className="absolute bottom-10 left-16 hidden lg:block border-l-2 border-[#00fbfb] h-20 pl-4 z-20 select-none pointer-events-none">
          <p className="font-label-caps text-[10px] text-[#b9cac9]/50 tracking-wider">LATENCY: 14MS</p>
          <p className="font-label-caps text-[10px] text-[#b9cac9]/50 mt-1 tracking-wider">PACKET LOSS: 0.0%</p>
          <p className="font-label-caps text-[10px] text-[#00fbfb] mt-2 font-bold tracking-widest">SYSTEM: STABLE</p>
        </div>
      </header>

      {/* Dynamic Counter Section */}
      <section className="bg-[#131313] py-16 border-y border-[#3a4a49]/20 relative z-30">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter text-center">
            <div className="p-8 border-x border-[#3a4a49]/10 hover:bg-[#1c1c1c]/30 transition-colors duration-300">
              <h3 className="font-stat-value text-[64px] md:text-[80px] leading-none text-[#00fbfb] font-bold mb-2">15</h3>
              <p className="font-label-caps text-label-caps text-[#b9cac9] uppercase tracking-widest">CHAMPIONSHIPS</p>
            </div>
            <div className="p-8 border-x border-[#3a4a49]/10 hover:bg-[#1c1c1c]/30 transition-colors duration-300">
              <h3 className="font-stat-value text-[64px] md:text-[80px] leading-none text-[#00fbfb] font-bold mb-2">42</h3>
              <p className="font-label-caps text-label-caps text-[#b9cac9] uppercase tracking-widest">ACTIVE PLAYERS</p>
            </div>
            <div className="p-8 border-x border-[#3a4a49]/10 hover:bg-[#1c1c1c]/30 transition-colors duration-300">
              <h3 className="font-stat-value text-[64px] md:text-[80px] leading-none text-[#00fbfb] font-bold mb-2">TOP 5</h3>
              <p className="font-label-caps text-label-caps text-[#b9cac9] uppercase tracking-widest">GLOBAL RANK</p>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Transmissions (News) Section */}
      <section className="py-32 bg-[#0A0A0A] relative z-30">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="flex justify-between items-end mb-16">
            <div>
              <p className="font-label-caps text-label-caps text-[#00fbfb] mb-2 tracking-widest">REAL-TIME FEEDS</p>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-white font-bold uppercase tracking-tight">
                TRANSMISSIONS
              </h2>
              <div className="h-1 w-24 bg-[#00fbfb] mt-3"></div>
            </div>
            <Link
              href="/matches"
              className="font-label-caps text-label-caps text-[#00fbfb] hover:text-[#00dddd] transition-colors flex items-center gap-2 font-bold tracking-widest group"
            >
              ALL NEWS
              <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-1" data-icon="arrow_forward">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            
            {/* News Card 1 */}
            <div className="group cyber-border bg-[#131313]/60 border border-[#3a4a49]/30 p-1 relative overflow-hidden clip-corner hover:border-[#00fbfb]/50 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="relative aspect-video overflow-hidden">
                  <img
                    alt="Victory in Tokyo"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAaGtTbx87ZkGu7qK7F4PpVNoVVWtdlAEB7NZ810iRClzyaRHx8w3O_Xym_jiWWJNMdsI2mlBJdaQvSTRAQ06GeRf8apHXukhZn80cj_6oKpHAEYMKjriMDM6bhw-m3mR4XMRyMRKf-dp6pU6uAfHlFTfkaS2SlBdHdZh1Yafm3nj6BBm23QNnj71QkJWW_HY_vL7jLcT8mfhpiXLJ6zdbnxWAztn2Xi-vX9YIDgEot6sQ4DzoaFTnLnCQRx6pYYrUQMN6bXmF_pRQW"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#00fbfb] text-black font-label-caps text-[10px] px-2 py-1 font-bold rounded-sm tracking-wider">
                      TOURNAMENT
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <p className="font-label-caps text-[11px] text-[#b9cac9]/60 mb-2">OCTOBER 14, 2024</p>
                  <h4 className="font-headline-md text-[20px] text-white group-hover:text-[#00fbfb] transition-colors mb-3 uppercase font-bold tracking-tight">
                    Major Victory in Tokyo
                  </h4>
                  <p className="font-body-md text-[#b9cac9] text-[14px] leading-relaxed line-clamp-3">
                    Our Valorant squad secured a historic 3-0 sweep in the Tokyo Masters finals, dominating the server from the first map.
                  </p>
                </div>
              </div>
              <div className="p-6 pt-0 mt-auto">
                <button className="text-[#00fbfb] font-label-caps text-[12px] font-bold tracking-wider hover:underline flex items-center gap-1">
                  READ ARTICLE
                  <span className="material-symbols-outlined text-[14px]">arrow_right_alt</span>
                </button>
              </div>
            </div>

            {/* News Card 2 */}
            <div className="group cyber-border bg-[#131313]/60 border border-[#3a4a49]/30 p-1 relative overflow-hidden clip-corner hover:border-[#00fbfb]/50 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="relative aspect-video overflow-hidden">
                  <img
                    alt="New Roster"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVrz-eSU0rAHgscHNSxaWE-f7xH6MY6x29yB9ym_Lg_PAmBi3YV93kSGnuAkTwPETnHYBOogAznqD_aoquN-Bljqhw-lHcVKxxfSKQ4t_GPqlRuRj3GSloV5PgV3WiZ9IZOOsr7XBagUu-85b972wYiDfL1DZfg8PGEuvCH49Md1foTciAwCS1D_Y7aRw2IS9FIJL5fzlhbww2_TYCgE-3kGhV8TPs2j4C0sHmqmCq7j5-6fZaeF1Y4CV5oqrSvt5loJVo6_GJUehB"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#00fbfb] text-black font-label-caps text-[10px] px-2 py-1 font-bold rounded-sm tracking-wider">
                      ROSTER
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <p className="font-label-caps text-[11px] text-[#b9cac9]/60 mb-2">OCTOBER 12, 2024</p>
                  <h4 className="font-headline-md text-[20px] text-white group-hover:text-[#00fbfb] transition-colors mb-3 uppercase font-bold tracking-tight">
                    New Roster Announcement
                  </h4>
                  <p className="font-body-md text-[#b9cac9] text-[14px] leading-relaxed line-clamp-3">
                    Introducing the new {orgName} League of Legends roster for the 2025 season. A mix of legendary veterans and rookie prodigies.
                  </p>
                </div>
              </div>
              <div className="p-6 pt-0 mt-auto">
                <button className="text-[#00fbfb] font-label-caps text-[12px] font-bold tracking-wider hover:underline flex items-center gap-1">
                  READ ARTICLE
                  <span className="material-symbols-outlined text-[14px]">arrow_right_alt</span>
                </button>
              </div>
            </div>

            {/* News Card 3 */}
            <div className="group cyber-border bg-[#131313]/60 border border-[#3a4a49]/30 p-1 relative overflow-hidden clip-corner hover:border-[#00fbfb]/50 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="relative aspect-video overflow-hidden">
                  <img
                    alt="Behind Scenes"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9X3kiKVvWolEn39tDh34Nwj4uavoNoh-PspSwu1aDWeRZOjBPItDnzEwWmoJVIOBkYi97sisJEVTG5aFdjgtuGiSbItB2j0EboLKqhyP2eHSh7tSVFfRZOlyrJmTkbrfpjkwYCC2VGXQwc6vn_JTqSeQXhOCNao-ceYqD_8pxzxLZLL3xhX2kMUz2QfZkFQ7jIpYCOA0mOMhBsZz4avErl6JZmepwp-4AADO1fprPq9nn3rQZdlM1dPr4h0M-pGrgvKv8-Q5qGIpe"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#00fbfb] text-black font-label-caps text-[10px] px-2 py-1 font-bold rounded-sm tracking-wider">
                      VLOG
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <p className="font-label-caps text-[11px] text-[#b9cac9]/60 mb-2">OCTOBER 09, 2024</p>
                  <h4 className="font-headline-md text-[20px] text-white group-hover:text-[#00fbfb] transition-colors mb-3 uppercase font-bold tracking-tight">
                    Vlog: Behind the Scenes
                  </h4>
                  <p className="font-body-md text-[#b9cac9] text-[14px] leading-relaxed line-clamp-3">
                    Take an exclusive look inside the {orgName.split(" ")[0]} training facility in Berlin. Learn how our teams prepare mentally and physically.
                  </p>
                </div>
              </div>
              <div className="p-6 pt-0 mt-auto">
                <button className="text-[#00fbfb] font-label-caps text-[12px] font-bold tracking-wider hover:underline flex items-center gap-1">
                  READ ARTICLE
                  <span className="material-symbols-outlined text-[14px]">arrow_right_alt</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
