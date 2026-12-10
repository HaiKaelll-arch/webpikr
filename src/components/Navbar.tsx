import React, { useState, useEffect } from 'react';
import { Sparkles, Menu, X, ArrowRight, Zap, MessageSquare } from 'lucide-react';

interface NavbarProps {
  onOpenContact?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
      const sections = ['hero', 'about', 'programs', 'journey', 'gallery', 'impact', 'contact'];
      const scrollPos = window.scrollY + 120;
      for (const s of sections) {
        const el = document.getElementById(s);
        if (el && scrollPos >= el.offsetTop && scrollPos < el.offsetTop + el.offsetHeight) {
          setActiveSection(s);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Beranda', href: '#hero', id: 'hero' },
    { name: 'Tentang', href: '#about', id: 'about' },
    { name: 'Program', href: '#programs', id: 'programs' },
    { name: 'Perjalanan', href: '#journey', id: 'journey' },
    { name: 'Dokumentasi', href: '#gallery', id: 'gallery' },
    { name: 'Kontak', href: '#contact', id: 'contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled
        ? 'glass-blue shadow-blue-sm py-3 border-b border-blue-100/60'
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <a href="#hero" className="flex items-center gap-3 group focus:outline-none">
            <div className="relative">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-500 to-sky-400 flex items-center justify-center text-white shadow-blue-sm group-hover:shadow-blue-md transition-all duration-300 group-hover:scale-110">
                <Sparkles className="w-5 h-5 animate-pulse-slow" />
              </div>
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-sky-400 rounded-full border-2 border-white animate-glow-pulse" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-display font-extrabold text-lg text-slate-900 tracking-tight">PIK-R</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 border border-blue-200">School Hub</span>
              </div>
              <span className="text-[11px] font-medium text-slate-500">Konseling & Informasi Remaja</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a key={link.id} href={link.href}
                  className={`relative px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-slate-600 hover:text-blue-600 hover:bg-blue-50/60'
                  }`}>
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-blue-500 rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            {onOpenContact && (
              <button
                onClick={onOpenContact}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-blue-600 bg-blue-50 hover:bg-blue-100/80 border border-blue-200/80 transition-all duration-200"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Konsultasi</span>
              </button>
            )}
            <a href="#programs"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-700 hover:to-sky-600 shadow-blue-sm hover:shadow-blue-md hover:-translate-y-0.5 transition-all duration-200">
              <Zap className="w-3.5 h-3.5" />
              <span>Program Kerja</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Button */}
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 rounded-xl text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors focus:outline-none">
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-blue border-t border-blue-100 shadow-blue-md px-4 pt-3 pb-6 space-y-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a key={link.id} href={link.href} onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-semibold transition-all ${
                  isActive ? 'text-blue-600 bg-blue-50 font-bold' : 'text-slate-700 hover:bg-blue-50/60'
                }`}>
                <span>{link.name}</span>
                {isActive && <span className="w-2 h-2 rounded-full bg-blue-500" />}
              </a>
            );
          })}
          <div className="pt-3 border-t border-blue-100 flex flex-col gap-2">
            {onOpenContact && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContact();
                }}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl font-bold text-blue-700 bg-blue-50 border border-blue-200"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Konsultasi / Kirim Pesan</span>
              </button>
            )}
            <a href="#programs" onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r from-blue-600 to-sky-500 shadow-blue-sm">
              <Zap className="w-4 h-4" />
              <span>Jelajahi Program Kerja</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
