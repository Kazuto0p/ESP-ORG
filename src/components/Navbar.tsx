"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useOrg } from "@/context/OrgContext";

export default function Navbar() {
  const { orgName } = useOrg();
  const pathname = usePathname();
  const { cartCount, setIsCartOpen } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "HOME", href: "/" },
    { label: "MATCHES", href: "/matches" },
    { label: "ROSTERS", href: "/rosters" },
    { label: "SHOP", href: "/shop" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#131313]/80 backdrop-blur-3xl border-b border-[#3a4a49]/30 h-20 glass-nav">
      <div className="flex justify-between items-center h-full px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <svg className="h-10 w-10 object-contain transition-transform duration-300 group-hover:scale-105" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="cyanSilverNav" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: "#00FFFF", stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: "#C0C0C0", stopOpacity: 1 }} />
              </linearGradient>
              <filter id="glowNav">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
            <path d="M100 20 L160 50 L160 150 L100 180 L40 150 L40 50 Z" fill="none" stroke="url(#cyanSilverNav)" strokeWidth="10" filter="url(#glowNav)"/>
            <path d="M70 80 L100 60 L130 80 L130 120 L100 140 L70 120 Z" fill="#00FFFF" filter="url(#glowNav)"/>
          </svg>
          <span className="font-headline-md text-[18px] uppercase tracking-widest text-white font-bold group-hover:text-[#00fbfb] transition-colors duration-300">
            {orgName}
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8 h-full">
          <ul className="flex items-center gap-8 h-full relative">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li
                  key={link.href}
                  className={`h-full flex items-center relative ${isActive ? "active" : ""}`}
                  style={isActive ? { anchorName: "--active" } as React.CSSProperties : undefined}
                >
                  <Link
                    href={link.href}
                    className={`font-label-caps text-label-caps tracking-widest transition-colors duration-300 ${
                      isActive ? "text-[#00fbfb] font-bold" : "text-[#b9cac9] hover:text-[#00fbfb]"
                    }`}
                  >
                    {link.label}
                  </Link>
                  {/* Fallback underline if anchor positioning not supported */}
                  {isActive && (
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#00fbfb] md:hidden" />
                  )}
                </li>
              );
            })}
          </ul>
          
          {/* Animated active bar using CSS anchor positioning instructions */}
          <style jsx global>{`
            ul {
              position: relative;
            }
            ul::before {
              content: '';
              position: absolute;
              position-anchor: --active;
              inset-block-start: calc(anchor(bottom) - 3px);
              inset-inline-start: anchor(left);
              inset-inline-end: anchor(right);
              block-size: 3px;
              background: #00fbfb;
              box-shadow: 0 0 10px rgba(0, 251, 251, 0.8);
              transition: inset .25s cubic-bezier(0.4, 0, 0.2, 1);
            }
            @supports not (position-anchor: auto) {
              ul::before {
                display: none;
              }
            }
          `}</style>
        </div>

        {/* Action Controls */}
        <div className="hidden md:flex items-center gap-6">
          <button className="material-symbols-outlined text-[#b9cac9] hover:text-[#00fbfb] transition-colors" data-icon="search">
            search
          </button>
          
          {/* Cart Icon Button */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="material-symbols-outlined text-[#b9cac9] hover:text-[#00fbfb] transition-colors relative flex items-center justify-center"
            data-icon="shopping_cart"
          >
            shopping_cart
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#00fbfb] text-black text-[9px] font-bold h-4 w-4 rounded-full flex items-center justify-center font-mono shadow-[0_0_5px_rgba(0,251,251,0.6)]">
                {cartCount}
              </span>
            )}
          </button>

          <button className="bg-[#00dddd] text-[#003737] font-label-caps text-label-caps px-6 py-2 active:scale-95 transition-all font-bold tracking-widest corner-cut clip-corner">
            LOGIN
          </button>
        </div>

        {/* Mobile Header Menu Trigger */}
        <div className="flex md:hidden items-center gap-4">
          <button
            onClick={() => setIsCartOpen(true)}
            className="material-symbols-outlined text-[#b9cac9] hover:text-[#00fbfb] transition-colors relative flex items-center justify-center"
            data-icon="shopping_cart"
          >
            shopping_cart
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-[#00fbfb] text-black text-[9px] font-bold h-4 w-4 rounded-full flex items-center justify-center font-mono">
                {cartCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="material-symbols-outlined text-white text-3xl"
          >
            {isMobileMenuOpen ? "close" : "menu"}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-[#131313] border-b border-[#3a4a49]/30 flex flex-col p-6 space-y-4 shadow-xl z-40 glass-nav">
          <ul className="flex flex-col space-y-4">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`font-label-caps text-label-caps tracking-widest block py-2 ${
                      isActive ? "text-[#00fbfb] font-bold" : "text-[#b9cac9]"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="flex items-center gap-4 pt-4 border-t border-[#3a4a49]/20">
            <button className="material-symbols-outlined text-[#b9cac9] py-2" data-icon="search">
              search
            </button>
            <button className="w-full bg-[#00dddd] text-[#003737] font-label-caps text-label-caps py-2 font-bold tracking-widest clip-corner">
              LOGIN
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
