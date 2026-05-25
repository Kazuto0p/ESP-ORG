"use client";

import React, { useState, useEffect, startTransition } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useOrg } from "@/context/OrgContext";
import { getCurrentUser, loginUser, signupUser, logoutUser, UserSessionPayload } from "@/actions/auth";

export default function Navbar() {
  const { orgName } = useOrg();
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount, setIsCartOpen } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Authentication State
  const [currentUser, setCurrentUser] = useState<UserSessionPayload | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authTab, setAuthTab] = useState<'login' | 'signup'>('login');
  
  // Form State
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [registerAsAdmin, setRegisterAsAdmin] = useState(false);
  
  // Status State
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Load user on mount
  useEffect(() => {
    async function loadUser() {
      try {
        const user = await getCurrentUser();
        setCurrentUser(user);
      } catch (err) {
        console.error("Failed to load session user", err);
      }
    }
    loadUser();
  }, []);

  const navLinks = [
    { label: "HOME", href: "/" },
    { label: "MATCHES", href: "/matches" },
    { label: "ROSTERS", href: "/rosters" },
    { label: "SHOP", href: "/shop" },
  ];

  const handleOpenAuth = (tab: 'login' | 'signup') => {
    setAuthTab(tab);
    setIsAuthModalOpen(true);
    setErrorMessage("");
    setSuccessMessage("");
    setUsername("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setRegisterAsAdmin(false);
    setIsMobileMenuOpen(false);
  };

  const handleCloseAuth = () => {
    setIsAuthModalOpen(false);
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    setLoading(true);

    startTransition(async () => {
      try {
        if (authTab === 'signup') {
          // Signup Validation
          if (password !== confirmPassword) {
            setErrorMessage("Passwords do not match.");
            setLoading(false);
            return;
          }
          if (password.length < 6) {
            setErrorMessage("Password must be at least 6 characters.");
            setLoading(false);
            return;
          }

          const res = await signupUser({
            username,
            email,
            passwordHash: password,
            registerAsAdmin
          });

          if (res.success && res.user) {
            setSuccessMessage("Account created successfully!");
            setCurrentUser(res.user);
            setTimeout(() => {
              setIsAuthModalOpen(false);
              router.refresh();
            }, 1500);
          } else {
            setErrorMessage(res.error || "Signup failed.");
          }
        } else {
          // Login
          const res = await loginUser({
            identifier: email, // This is identifier (email or username)
            passwordHash: password
          });

          if (res.success && res.user) {
            setSuccessMessage("Logged in successfully!");
            setCurrentUser(res.user);
            setTimeout(() => {
              setIsAuthModalOpen(false);
              // If admin, take them to admin panel immediately
              if (res.user.role === 'admin') {
                router.push('/admin');
              } else {
                router.refresh();
              }
            }, 1000);
          } else {
            setErrorMessage(res.error || "Invalid username/email or password.");
          }
        }
      } catch (err: any) {
        setErrorMessage(err.message || "Authentication failed. Try again.");
      } finally {
        setLoading(false);
      }
    });
  };

  const handleLogout = async () => {
    try {
      const res = await logoutUser();
      if (res.success) {
        setCurrentUser(null);
        setIsMobileMenuOpen(false);
        // If on admin route, kick them to home page
        if (pathname.startsWith('/admin')) {
          window.location.href = '/';
        } else {
          router.refresh();
        }
      }
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  return (
    <>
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

          {/* Conditional User Profile Controls */}
          {currentUser ? (
            <div className="flex items-center gap-4">
              <span className="font-label-caps text-xs tracking-widest text-[#b9cac9] uppercase border-r border-[#3a4a49]/30 pr-4 flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-green-400"></span>
                {currentUser.username}
              </span>
              {currentUser.role === 'admin' && (
                <Link 
                  href="/admin"
                  className="text-xs text-[#00fbfb] border border-[#00fbfb]/30 bg-[#00fbfb]/5 px-3 py-1.5 active:scale-95 duration-200 tracking-wider font-label-caps font-bold transition-all hover:bg-[#00fbfb]/15 rounded-sm"
                >
                  ADMIN PANEL
                </Link>
              )}
              <button 
                onClick={handleLogout}
                className="text-xs text-red-400 border border-red-500/20 px-3 py-1.5 active:scale-95 duration-200 tracking-wider font-label-caps font-bold transition-all hover:bg-red-500/10 rounded-sm"
              >
                LOGOUT
              </button>
            </div>
          ) : (
            <button 
              onClick={() => handleOpenAuth('login')}
              className="bg-[#00dddd] text-[#003737] font-label-caps text-label-caps px-6 py-2 active:scale-95 transition-all font-bold tracking-widest corner-cut clip-corner"
            >
              LOGIN
            </button>
          )}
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
          
          <div className="flex flex-col gap-4 pt-4 border-t border-[#3a4a49]/20">
            {currentUser ? (
              <div className="flex flex-col gap-3">
                <span className="font-label-caps text-xs tracking-widest text-[#b9cac9] uppercase flex items-center gap-1.5 py-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-400"></span>
                  LOGGED IN AS: {currentUser.username}
                </span>
                {currentUser.role === 'admin' && (
                  <Link 
                    href="/admin"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full text-center text-sm text-[#00fbfb] border border-[#00fbfb]/30 bg-[#00fbfb]/5 py-2 font-bold tracking-widest rounded-sm"
                  >
                    ADMIN PANEL
                  </Link>
                )}
                <button 
                  onClick={handleLogout}
                  className="w-full text-center text-sm text-red-400 border border-red-500/20 py-2 font-bold tracking-widest rounded-sm"
                >
                  LOGOUT
                </button>
              </div>
            ) : (
              <div className="flex gap-3">
                <button 
                  onClick={() => handleOpenAuth('login')}
                  className="flex-1 bg-[#201f1f] border border-[#3a4a49]/30 text-white font-label-caps text-xs py-2.5 font-bold tracking-widest clip-corner uppercase"
                >
                  LOGIN
                </button>
                <button 
                  onClick={() => handleOpenAuth('signup')}
                  className="flex-1 bg-[#00dddd] text-[#003737] font-label-caps text-xs py-2.5 font-bold tracking-widest clip-corner uppercase"
                >
                  SIGN UP
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>

    {/* Cyberpunk Authentication Modal */}
      {isAuthModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-md glass-card p-6 md:p-8 border border-[#00fbfb]/30 shadow-[0_0_50px_rgba(0,251,251,0.15)] flex flex-col justify-between">
            
            {/* Close Button */}
            <button 
              onClick={handleCloseAuth}
              className="absolute top-4 right-4 text-[#b9cac9] hover:text-white transition-colors duration-200"
            >
              <span className="material-symbols-outlined">close</span>
            </button>

            {/* Tabs */}
            <div className="flex border-b border-[#3a4a49]/30 pb-4 mb-6">
              <button 
                onClick={() => { setAuthTab('login'); setErrorMessage(""); setSuccessMessage(""); }}
                className={`flex-1 text-center font-label-caps text-sm tracking-widest font-bold pb-2 border-b-2 transition-all duration-300 ${
                  authTab === 'login' 
                    ? "text-[#00fbfb] border-[#00fbfb]" 
                    : "text-[#b9cac9] border-transparent hover:text-white"
                }`}
              >
                LOG IN
              </button>
              <button 
                onClick={() => { setAuthTab('signup'); setErrorMessage(""); setSuccessMessage(""); }}
                className={`flex-1 text-center font-label-caps text-sm tracking-widest font-bold pb-2 border-b-2 transition-all duration-300 ${
                  authTab === 'signup' 
                    ? "text-[#00fbfb] border-[#00fbfb]" 
                    : "text-[#b9cac9] border-transparent hover:text-white"
                }`}
              >
                SIGN UP
              </button>
            </div>

            {/* Error / Success Feedback */}
            {errorMessage && (
              <div className="p-3 mb-4 rounded-lg bg-red-950/40 border border-red-800/40 text-red-400 text-xs font-semibold">
                {errorMessage}
              </div>
            )}
            {successMessage && (
              <div className="p-3 mb-4 rounded-lg bg-green-950/40 border border-green-800/40 text-green-400 text-xs font-semibold">
                {successMessage}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {authTab === 'signup' && (
                <div className="space-y-1">
                  <label className="block text-[10px] font-label-caps tracking-widest text-[#b9cac9] uppercase">Username</label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="e.g. shadowHunter"
                    className="w-full bg-[#201f1f] border border-[#3a4a49]/40 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#00fbfb]"
                    required
                  />
                </div>
              )}

              <div className="space-y-1">
                <label className="block text-[10px] font-label-caps tracking-widest text-[#b9cac9] uppercase">
                  {authTab === 'signup' ? 'Email Address' : 'Email or Username'}
                </label>
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={authTab === 'signup' ? "e.g. player@nexus.gg" : "Enter email or username"}
                  className="w-full bg-[#201f1f] border border-[#3a4a49]/40 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#00fbfb]"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] font-label-caps tracking-widest text-[#b9cac9] uppercase">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#201f1f] border border-[#3a4a49]/40 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#00fbfb]"
                  required
                />
              </div>

              {authTab === 'signup' && (
                <>
                  <div className="space-y-1">
                    <label className="block text-[10px] font-label-caps tracking-widest text-[#b9cac9] uppercase">Confirm Password</label>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-[#201f1f] border border-[#3a4a49]/40 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#00fbfb]"
                      required
                    />
                  </div>

                  {/* Register as Admin Toggle for testing */}
                  {/* <div className="flex items-center gap-2.5 pt-2 select-none">
                    <input
                      type="checkbox"
                      id="isAdminCheckbox"
                      checked={registerAsAdmin}
                      onChange={(e) => setRegisterAsAdmin(e.target.checked)}
                      className="h-4 w-4 bg-[#201f1f] border border-[#3a4a49]/40 accent-[#00fbfb] rounded"
                    />
                    <label htmlFor="isAdminCheckbox" className="text-xs font-label-caps text-[#00fbfb] tracking-wider cursor-pointer">
                      REGISTER AS ADMINISTRATOR
                    </label>
                  </div> */}
                </>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-6 bg-[#00dddd] text-[#003737] hover:bg-[#00fbfb] active:scale-95 duration-200 transition-all font-label-caps tracking-widest py-3 font-bold clip-corner uppercase disabled:opacity-50"
              >
                {loading ? 'PROCESSING CLIENT DATA...' : authTab === 'login' ? 'ESTABLISH CONNECT' : 'INITIALIZE CLIENT'}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
