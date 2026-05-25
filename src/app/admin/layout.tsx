import React from 'react';
import Link from 'next/link';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-[calc(100vh-80px)] bg-[#0A0A0A] text-[#e5e2e1] font-body-md">
      {/* Sidebar */}
      <aside className="w-64 border-r border-[#3a4a49]/30 bg-[#131313]/50 backdrop-blur-md p-6 flex flex-col justify-between">
        <div className="space-y-8">
          <div>
            <h2 className="text-[#00fbfb] font-label-caps text-[11px] tracking-widest uppercase mb-4 opacity-60">
              Control Panel
            </h2>
            <nav className="flex flex-col gap-2">
              <Link 
                href="/admin" 
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-[#b9cac9] hover:text-white hover:bg-[#201f1f] border border-transparent hover:border-[#3a4a49]/30 transition-all font-medium"
              >
                <span className="material-symbols-outlined text-[20px]" data-icon="dashboard">dashboard</span>
                Dashboard
              </Link>
              <Link 
                href="/admin/config" 
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-[#b9cac9] hover:text-white hover:bg-[#201f1f] border border-transparent hover:border-[#3a4a49]/30 transition-all font-medium"
              >
                <span className="material-symbols-outlined text-[20px]" data-icon="settings">settings</span>
                Global Config
              </Link>
              <Link 
                href="/admin/players" 
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-[#b9cac9] hover:text-white hover:bg-[#201f1f] border border-transparent hover:border-[#3a4a49]/30 transition-all font-medium"
              >
                <span className="material-symbols-outlined text-[20px]" data-icon="groups">groups</span>
                Manage Roster
              </Link>
            </nav>
          </div>
        </div>

        <div className="pt-6 border-t border-[#3a4a49]/20">
          <Link 
            href="/" 
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-[#b9cac9] hover:text-[#00fbfb] transition-all font-medium text-sm"
          >
            <span className="material-symbols-outlined text-[20px]" data-icon="arrow_back">arrow_back</span>
            Back to Public Site
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow p-8 md:p-12 overflow-y-auto">
        <div className="max-w-6xl mx-auto space-y-8">
          {children}
        </div>
      </main>
    </div>
  );
}
