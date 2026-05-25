'use client';

import React from 'react';

interface PlayerCardProps {
  player: {
    alias: string;
    realName: string;
    role: string;
    game: string;
    silhouetteImage: string;
    realImage: string;
  };
}

export default function PlayerCard({ player }: PlayerCardProps) {
  return (
    <div className="group w-full aspect-[3/4] [perspective:1000px] cursor-pointer">
      <div className="relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
        
        {/* Front Face (Silhouette / Default state) */}
        <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] bg-[#131313]/90 rounded-xl border border-[#00fbfb]/30 shadow-[0_0_15px_rgba(0,251,251,0.05)] overflow-hidden flex flex-col justify-between p-6">
          <div className="relative flex-grow flex items-center justify-center overflow-hidden">
            <img 
              src={player.silhouetteImage} 
              alt={`${player.alias} silhouette`}
              className="object-contain max-h-[80%] max-w-[80%] drop-shadow-[0_0_8px_rgba(0,251,251,0.4)]"
            />
          </div>
          <div className="text-center pt-4 border-t border-[#3a4a49]/20">
            <h3 className="font-headline-md text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#00fbfb] to-[#c0c0c0] uppercase tracking-tighter">
              {player.alias}
            </h3>
            <p className="text-[#b9cac9]/70 font-label-caps text-[11px] tracking-widest uppercase mt-1">
              {player.role}
            </p>
          </div>
        </div>

        {/* Back Face (Real Photo / Hover state) */}
        <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] bg-gradient-to-b from-[#131313] to-black rounded-xl border border-[#c0c0c0]/40 shadow-2xl overflow-hidden flex flex-col justify-between p-6">
          <div className="relative flex-grow flex items-center justify-center overflow-hidden bg-[#201f1f]/50 rounded-lg">
            <img 
              src={player.realImage} 
              alt={player.realName}
              className="object-cover w-full h-full grayscale-[25%] group-hover:grayscale-0 transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          </div>
          <div className="text-center pt-4 border-t border-[#3a4a49]/20">
            <h3 className="font-headline-md text-2xl font-extrabold text-white uppercase tracking-tighter">
              {player.realName}
            </h3>
            <div className="flex gap-2 justify-center mt-1">
              <span className="px-2 py-0.5 text-[9px] font-bold rounded bg-[#00fbfb]/10 text-[#00fbfb] border border-[#00fbfb]/30">
                {player.game}
              </span>
              <span className="px-2 py-0.5 text-[9px] font-bold rounded bg-white/5 text-gray-300 border border-white/10">
                {player.role}
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
