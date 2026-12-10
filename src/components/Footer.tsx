import React from 'react';
import { Sparkles, Mail, MapPin, ArrowUpRight, Heart, MessageSquare } from 'lucide-react';

interface FooterProps {
  onOpenContact?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenContact }) => {
  const quickLinks = [
    { label: 'Beranda', href: '#hero' },
    { label: 'Tentang PIK-R', href: '#about' },
    { label: 'Program Kerja', href: '#programs' },
    { label: 'Perjalanan', href: '#journey' },
    { label: 'Dokumentasi', href: '#gallery' },
    { label: 'Dampak', href: '#impact' },
  ];

  const contactInfo = [
    { icon: MapPin, text: 'SMKS JAKARTA PUSAT 1 JL. Abdul Muis No. 6-8 Gambir, Jakarta Pusat' },
    { icon: Mail, text: 'pikrsmkjp@gmail.com' },
  ];

  return (
    <footer className="relative bg-blue-950 overflow-hidden text-white">
      {/* Dot pattern */}
      <div className="absolute inset-0 opacity-[0.06]"
        style={{ backgroundImage: 'radial-gradient(rgba(96,165,250,0.8) 1px, transparent 1px)', backgroundSize: '20px 20px' }} />

      {/* Gradient accents */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-sky-500/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main content */}
        <div className="pt-16 pb-10 grid grid-cols-1 md:grid-cols-12 gap-10">

          {/* Brand */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-500 to-sky-400 flex items-center justify-center shadow-blue-md">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-display font-black text-xl text-white">PIK-R</div>
                <div className="text-[11px] text-blue-300 font-medium">Pusat Informasi & Konseling Remaja</div>
              </div>
            </div>

            <p className="text-sm text-blue-200 leading-relaxed max-w-sm">
              Wadah bagi remaja untuk mendapatkan informasi, edukasi, konseling, dan ruang untuk berkembang secara positif dan bermakna di lingkungan sekolah.
            </p>

            {/* Period badges */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-3 py-1 rounded-full text-xs font-black bg-blue-800/60 text-blue-200 border border-blue-600/40">Periode 2024/2025</span>
              <span className="px-3 py-1 rounded-full text-xs font-black bg-sky-800/60 text-sky-200 border border-sky-500/40">Periode 2025/2026</span>
            </div>

            {/* Social & Contact Modal Trigger */}
            <div className="flex items-center gap-2.5 flex-wrap pt-1">
              <a
                href="https://www.instagram.com/pikr_smkjp1?utm_source=ig_web_button_share_sheet&stkn=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-blue-600/50 border border-white/10 hover:border-blue-400/40 text-white text-xs font-bold transition-all group"
              >
                <svg className="w-3.5 h-3.5 fill-current text-sky-300" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                <span>@pikr_smkjp1</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>

              {onOpenContact && (
                <button
                  onClick={onOpenContact}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-blue-sm cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Kirim Pesan</span>
                </button>
              )}
            </div>
          </div>

          {/* Nav Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-sm font-black uppercase tracking-wider text-blue-400">Navigasi</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}
                    className="group flex items-center gap-2 text-sm text-blue-200 hover:text-white font-medium transition-colors">
                    <span className="w-1 h-1 rounded-full bg-blue-500 group-hover:bg-sky-400 group-hover:w-3 transition-all duration-200 block" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-sm font-black uppercase tracking-wider text-blue-400">Kontak Sekolah</h4>
            <ul className="space-y-3">
              {contactInfo.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3 text-xs text-blue-200 leading-relaxed group hover:text-white transition-colors cursor-default">
                  <div className="w-7 h-7 rounded-lg bg-blue-800/50 group-hover:bg-blue-700/60 border border-blue-600/30 flex items-center justify-center shrink-0 transition-colors mt-0.5">
                    <Icon className="w-3.5 h-3.5 text-sky-300" />
                  </div>
                  <span>{text}</span>
                </li>
              ))}
            </ul>

            {/* Map info placeholder */}
            <div className="mt-2 rounded-2xl overflow-hidden border border-blue-800 bg-blue-900/60 h-24 flex items-center justify-center p-4">
              <div className="text-center space-y-1">
                <MapPin className="w-5 h-5 text-sky-400 mx-auto" />
                <span className="text-xs text-blue-200 font-medium">Ruang Bimbingan & Konseling PIK-R</span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-blue-800 to-transparent" />

        {/* Bottom bar */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-blue-300">
          <p>© 2024–2026 PIK-R. Seluruh hak cipta dilindungi.</p>
          <p className="flex items-center gap-1.5 font-medium">
            <span>Dibuat dengan</span>
            <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-500 animate-pulse-slow" />
            <span>oleh Tim Remaja PIK-R</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
