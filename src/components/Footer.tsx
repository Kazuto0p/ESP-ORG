"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useOrg } from "@/context/OrgContext";

export default function Footer() {
  const { orgName } = useOrg();
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      alert(`TACTICAL INTEL SYNCED FOR: ${email.toUpperCase()}`);
      setEmail("");
    }
  };

  return (
    <footer className="w-full py-16 bg-[#0e0e0e] border-t border-[#3a4a49]/50 font-body-md mt-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        
        {/* Col 1: Logo & Org Description */}
        <div className="col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <svg className="h-8 w-8 object-contain grayscale" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
              <path d="M100 20 L160 50 L160 150 L100 180 L40 150 L40 50 Z" fill="none" stroke="#C0C0C0" strokeWidth="10"/>
              <path d="M70 80 L100 60 L130 80 L130 120 L100 140 L70 120 Z" fill="#C0C0C0"/>
            </svg>
            <span className="font-headline-md text-[16px] uppercase tracking-widest text-[#c6c6c6] font-bold">
              {orgName}
            </span>
          </div>
          <p className="text-on-surface-variant text-[14px] leading-relaxed">
            The premium gaming organization representing top-tier performance, tactical warfare dominance, and digital-physical street culture.
          </p>
        </div>

        {/* Col 2: Navigation Links */}
        <div className="col-span-1">
          <h5 className="font-label-caps text-label-caps text-primary-fixed-dim mb-6 tracking-widest">NAVIGATION</h5>
          <ul className="space-y-3">
            <li>
              <Link className="font-body-md text-body-md text-on-surface-variant hover:text-[#00fbfb] transition-colors" href="/">
                Home
              </Link>
            </li>
            <li>
              <Link className="font-body-md text-body-md text-on-surface-variant hover:text-[#00fbfb] transition-colors" href="/rosters">
                Rosters
              </Link>
            </li>
            <li>
              <Link className="font-body-md text-body-md text-on-surface-variant hover:text-[#00fbfb] transition-colors" href="/matches">
                Matches
              </Link>
            </li>
            <li>
              <Link className="font-body-md text-body-md text-on-surface-variant hover:text-[#00fbfb] transition-colors" href="/shop">
                Shop
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 3: Legal links */}
        <div className="col-span-1">
          <h5 className="font-label-caps text-label-caps text-primary-fixed-dim mb-6 tracking-widest">LEGAL</h5>
          <ul className="space-y-3">
            <li>
              <a className="font-body-md text-body-md text-on-surface-variant hover:text-[#00fbfb] transition-colors" href="#">
                Terms of Service
              </a>
            </li>
            <li>
              <a className="font-body-md text-body-md text-on-surface-variant hover:text-[#00fbfb] transition-colors" href="#">
                Privacy Policy
              </a>
            </li>
            <li>
              <a className="font-body-md text-body-md text-on-surface-variant hover:text-[#00fbfb] transition-colors" href="#">
                Brand Kit
              </a>
            </li>
            <li>
              <a className="font-body-md text-body-md text-on-surface-variant hover:text-[#00fbfb] transition-colors" href="#">
                Careers
              </a>
            </li>
          </ul>
        </div>

        {/* Col 4: Newsletter */}
        <div className="col-span-1">
          <h5 className="font-label-caps text-label-caps text-primary-fixed-dim mb-6 tracking-widest">NEWSLETTER</h5>
          <p className="font-body-md text-body-md text-on-surface-variant mb-4">
            Stay updated on elite tactical Intel.
          </p>
          <form onSubmit={handleSubscribe} className="flex border-b border-[#3a4a49] py-2">
            <input
              className="bg-transparent border-none outline-none focus:ring-0 text-xs font-label-caps w-full uppercase placeholder-[#3a4a49] text-white"
              placeholder="EMAIL ADDRESS"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="material-symbols-outlined text-primary-fixed-dim hover:text-white transition-colors" data-icon="arrow_forward">
              arrow_forward
            </button>
          </form>
        </div>
      </div>

      {/* Footer Bottom Metadata Bar */}
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mt-16 pt-8 border-t border-[#3a4a49]/20 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-label-caps text-[10px] text-on-surface-variant tracking-wider">
          © {new Date().getFullYear()} {orgName.toUpperCase()} ORG. ALL RIGHTS RESERVED.
        </p>
        <div className="flex gap-6">
          <span className="font-label-caps text-[10px] text-on-surface-variant tracking-wider">
            SUPPORT: INTEL@{orgName.replace(/\s+/g, "").toUpperCase()}.GG
          </span>
          <span className="font-label-caps text-[10px] text-on-surface-variant tracking-wider">
            LOC: GLOBAL_HQ_BERLIN
          </span>
        </div>
      </div>
    </footer>
  );
}
