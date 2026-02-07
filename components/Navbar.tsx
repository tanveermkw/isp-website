
import React, { useState, useEffect } from 'react';
import { Menu, X, Globe, Wifi } from 'lucide-react';
import { ISP_NAME } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Packages', href: '#packages' },
    { name: 'Speed Test', href: '#speedtest' },
    { name: 'Features', href: '#features' },
    { name: 'Coverage', href: '#coverage' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div className={`fixed w-full z-50 transition-all duration-700 px-4 md:px-8 ${
      scrolled ? 'top-4' : 'top-0'
    }`}>
      <nav className={`mx-auto transition-all duration-700 ${
        scrolled 
        ? 'max-w-6xl bg-slate-950/80 backdrop-blur-2xl rounded-[2rem] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.5)] border border-white/10 py-3 px-6 md:px-10' 
        : 'max-w-7xl bg-transparent py-8 px-4'
      }`}>
        <div className="flex justify-between items-center">
          {/* Logo Section with Animated Header */}
          <div className="flex items-center group cursor-pointer">
            <a href="#" className="flex items-center gap-3">
              <div className="relative">
                <div className={`absolute -inset-2 bg-blue-500/20 rounded-full blur-lg transition-opacity duration-500 ${scrolled ? 'opacity-0' : 'opacity-100 group-hover:opacity-100'}`}></div>
                <img 
                  src="logo.png" 
                  alt={ISP_NAME} 
                  className={`relative transition-all duration-500 object-contain ${
                    scrolled ? 'h-8' : 'h-12'
                  }`}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    const parent = e.currentTarget.parentElement;
                    if (parent) {
                      const fallback = parent.querySelector('.logo-fallback') as HTMLElement;
                      if (fallback) fallback.style.display = 'flex';
                    }
                  }}
                />
                <div className="logo-fallback hidden items-center justify-center bg-blue-600 rounded-xl p-2 h-10 w-10 text-white shadow-lg">
                  <Wifi className="h-6 w-6" />
                </div>
              </div>
              
              <div className="flex flex-col">
                <span className="text-xl md:text-2xl font-black tracking-tighter leading-none flex items-center">
                  <span className="text-white bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-white to-blue-400 bg-[length:200%_auto] animate-shimmer">
                    Malakwal
                  </span>
                  <span className="text-blue-500 ml-1.5 inline-block animate-pulse-subtle">Broadband</span>
                </span>
                {!scrolled && (
                  <span className="text-[10px] font-bold text-blue-400 uppercase tracking-[0.4em] mt-1 hidden md:block opacity-0 animate-fade-in" style={{ animationDelay: '0.5s', animationFillMode: 'forwards' }}>
                    Premium Fiber
                  </span>
                )}
              </div>
            </a>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8 xl:space-x-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-slate-300 hover:text-white font-bold text-xs uppercase tracking-[0.15em] transition-all duration-300 relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-blue-500 transition-all group-hover:w-full rounded-full"></span>
              </a>
            ))}
            <a
              href="#packages"
              className={`font-black text-xs uppercase tracking-[0.2em] transition-all duration-500 flex items-center space-x-2 px-6 py-3 rounded-xl shadow-xl hover:-translate-y-0.5 active:scale-95 ${
                scrolled 
                ? 'bg-blue-600 text-white hover:bg-blue-500' 
                : 'bg-white text-blue-900 hover:bg-blue-50'
              }`}
            >
              <span>Subscribe</span>
              <Globe className="h-4 w-4" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-blue-400 transition-colors p-2.5 bg-white/5 rounded-xl border border-white/10 backdrop-blur-md"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {isOpen && (
          <div className="lg:hidden absolute top-[110%] left-0 w-full bg-slate-950/95 backdrop-blur-3xl rounded-[2.5rem] border border-white/10 shadow-2xl animate-in fade-in zoom-in-95 duration-300 overflow-hidden">
            <div className="px-8 pt-10 pb-12 space-y-2">
              <div className="text-[10px] font-black text-blue-500 uppercase tracking-[0.3em] mb-4 opacity-50 px-4">Navigation</div>
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-5 text-xl font-black text-slate-200 hover:text-white hover:bg-white/5 rounded-2xl transition-all border-b border-white/5 last:border-0 uppercase tracking-widest"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-8">
                <a
                  href="#packages"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center bg-blue-600 text-white px-6 py-5 rounded-[2rem] font-black text-lg uppercase tracking-[0.2em] shadow-2xl shadow-blue-600/30"
                >
                  Connect Now
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      <style>{`
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 0.6; transform: translateY(0); }
        }
        @keyframes pulse-subtle {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }
        .animate-shimmer {
          animation: shimmer 6s linear infinite;
        }
        .animate-pulse-subtle {
          animation: pulse-subtle 3s ease-in-out infinite;
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default Navbar;
