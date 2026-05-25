import React from 'react';
import PlayerCard from '@/components/PlayerCard';
import { getPlayers } from '@/actions/players';

export const dynamic = 'force-dynamic';

export default async function TeamsPage() {
  const players = await getPlayers();

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#e5e2e1] py-12 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto font-body-md">
      {/* Page Header */}
      <header className="mb-16 border-b border-[#3a4a49]/30 pb-10">
        <div>
          <span className="font-label-caps text-label-caps text-[#00fbfb] tracking-widest uppercase">
            CHAMPIONS GALLERY
          </span>
          <h1 className="font-display-lg text-headline-lg-mobile md:text-display-lg text-white font-bold uppercase tracking-tight mt-2">
            Dynamic Roster
          </h1>
          <p className="font-body-lg text-[#b9cac9] max-w-2xl mt-4 leading-relaxed">
            Meet the elite athletes rewriting competitive history. Flip the cards to reveal the players behind the tags.
          </p>
        </div>
      </header>

      {players.length === 0 ? (
        <div className="text-center text-[#b9cac9]/50 py-16 border border-[#3a4a49]/30 border-dashed rounded-xl">
          <span className="material-symbols-outlined text-4xl mb-2 text-[#00fbfb]" data-icon="groups">groups</span>
          <p className="font-semibold text-lg">No roster database entries found.</p>
          <p className="text-sm mt-1">Add players in the Admin Dashboard to see them here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-gutter">
          {players.map((player) => (
            <PlayerCard key={player._id} player={player} />
          ))}
        </div>
      )}
    </div>
  );
}
