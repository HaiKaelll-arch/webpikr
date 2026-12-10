import React from 'react';
import { ArrowRight, Compass, ShieldCheck, Users, Zap, BookOpen, MessageCircle, Sparkles } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-blue-hero pt-24 pb-16">

      {/* === LAYERED ANIMATED BACKGROUND === */}
      {/* Large rotating glow orbs */}
      <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-blue-400/20 rounded-full blur-[100px] pointer-events-none animate-float-slow" />
      <div className="absolute top-[10%] right-[-10%] w-[400px] h-[400px] bg-sky-300/25 rounded-full blur-[80px] pointer-events-none animate-float-reverse" />
      <div className="absolute bottom-[5%] left-[20%] w-[350px] h-[350px] bg-blue-300/20 rounded-full blur-[90px] pointer-events-none animate-float-slow" style={{ animationDelay: '2s' }} />

      {/* Dot grid pattern */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(#1d4ed8 1px, transparent 1px)', backgroundSize: '28px 28px' }} />

      {/* Diagonal stripe accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-[0.025] pointer-events-none overflow-hidden">
        <div className="w-full h-full"
          style={{ backgroundImage: 'repeating-linear-gradient(45deg, #2563eb 0, #2563eb 1px, transparent 0, transparent 50%)', backgroundSize: '20px 20px' }} />
      </div>

      {/* Animated floating shapes */}
      <div className="absolute top-32 left-[8%] w-14 h-14 rounded-2xl border-2 border-blue-300/50 bg-blue-100/30 backdrop-blur-sm rotate-12 animate-float-slow hidden lg:block" style={{ animationDelay: '0.5s' }} />
      <div className="absolute top-48 right-[12%] w-10 h-10 rounded-full border-2 border-sky-400/40 bg-sky-100/20 animate-float-reverse hidden lg:block" style={{ animationDelay: '1.5s' }} />
      <div className="absolute bottom-32 right-[8%] w-16 h-16 rounded-3xl border-2 border-blue-200/50 bg-blue-50/30 -rotate-12 animate-float-slow hidden lg:block" style={{ animationDelay: '3s' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">

          {/* === LEFT COLUMN: Headline & Intro === */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-7">

            {/* Status Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-white border border-blue-200/60 shadow-blue-sm animate-slide-up">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-600" />
              </span>
              <span className="text-xs sm:text-sm font-bold text-blue-700 tracking-wide uppercase">
                Pusat Informasi dan Konseling Remaja
              </span>
              <span className="hidden sm:block text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-600 text-white">AKTIF</span>
            </div>

            {/* Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-display font-black text-slate-900 tracking-tight leading-[1.05]">
                Bersama Remaja,{' '}
                <span className="relative inline-block">
                  <span className="text-gradient">Berkarya untuk</span>
                  <br />
                  <span className="text-gradient">Masa Depan.</span>
                  {/* Underline decoration */}
                  <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4 8 C 80 4, 220 12, 296 6" stroke="url(#paint0_linear)" strokeWidth="3" strokeLinecap="round"/>
                    <defs>
                      <linearGradient id="paint0_linear" x1="0" y1="0" x2="300" y2="0">
                        <stop stopColor="#2563eb"/>
                        <stop offset="0.5" stopColor="#0ea5e9"/>
                        <stop offset="1" stopColor="#22d3ee"/>
                      </linearGradient>
                    </defs>
                  </svg>
                </span>
              </h1>
            </div>

            {/* Subtitle */}
            <p className="text-base sm:text-lg md:text-xl text-slate-600 max-w-2xl leading-relaxed font-normal">
              Ruang bagi remaja untuk mendapatkan informasi, mengembangkan potensi, berkolaborasi, dan menciptakan kegiatan positif yang bermakna di lingkungan sekolah.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-1 w-full sm:w-auto">
              <a href="#programs"
                className="btn-primary w-full sm:w-auto inline-flex items-center justify-center gap-2.5 text-sm sm:text-base cursor-pointer">
                <Zap className="w-4 h-4" />
                <span>Lihat Program Kerja</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#about"
                className="btn-outline w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm sm:text-base cursor-pointer">
                <Compass className="w-4 h-4" />
                <span>Tentang PIK-R</span>
              </a>
            </div>

            {/* Micro Stats Row */}
            <div className="pt-6 border-t border-blue-100 grid grid-cols-3 gap-4 sm:gap-8 w-full max-w-lg">
              {[
                { value: '2024–2026', label: 'Periode Aktif' },
                { value: '6+ Program', label: 'Terlaksana', highlight: true },
                { value: '100%', label: 'Inklusif & Ramah' },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col items-center lg:items-start gap-0.5">
                  <span className={`font-display font-black text-lg sm:text-xl ${stat.highlight ? 'text-gradient' : 'text-slate-900'}`}>
                    {stat.value}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* === RIGHT COLUMN: Dynamic Alive Logo Showcase === */}
          <div className="lg:col-span-5 relative flex items-center justify-center py-6">
            <div className="relative w-full max-w-md aspect-square flex items-center justify-center">

              {/* Animated outer glowing auras */}
              <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-blue-500/25 via-sky-400/20 to-cyan-300/15 blur-2xl animate-glow-pulse pointer-events-none" />
              <div className="absolute inset-10 rounded-full bg-blue-600/15 blur-3xl animate-float-slow pointer-events-none" />

              {/* Outer rotating decorative orbit track */}
              <div className="absolute inset-0 rounded-full border border-blue-300/40 border-dashed animate-[spin_25s_linear_infinite] pointer-events-none">
                {/* Orbiting particle dots */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-gradient-to-r from-blue-500 to-sky-400 shadow-glow-brand flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                </div>
                <div className="absolute bottom-4 right-10 w-3 h-3 rounded-full bg-sky-400 shadow-sm" />
                <div className="absolute top-1/3 left-0 w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-sm" />
              </div>

              {/* Concentric pulsing ripple ring */}
              <div className="absolute inset-6 rounded-full border-2 border-blue-200/50 animate-[ping_4s_cubic-bezier(0,0,0.2,1)_infinite] pointer-events-none opacity-40" />

              {/* Middle glass circle backing */}
              <div className="absolute inset-6 rounded-full glass-white shadow-blue-lg border-2 border-white/90 backdrop-blur-xl animate-float-slow" />

              {/* === MAIN ALIVE LOGO === */}
              <div className="relative z-10 w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full p-3 flex items-center justify-center group cursor-pointer transition-all duration-500 hover:scale-105">
                {/* Dynamic animated border glow */}
                <div className="absolute inset-2 rounded-full bg-gradient-to-tr from-blue-600 via-sky-400 to-cyan-300 opacity-40 group-hover:opacity-80 blur-md transition-opacity duration-500" />

                {/* Logo Image without box background */}
                <div className="relative w-full h-full rounded-full overflow-hidden flex items-center justify-center bg-white shadow-2xl shadow-blue-500/25 border-4 border-white transition-all duration-500 group-hover:shadow-blue-500/40">
                  <img
                    src="/images/logo-pikr.png"
                    alt="Logo PIK-R SMK JP 1"
                    className="w-full h-full object-cover rounded-full transform transition-transform duration-700 ease-out group-hover:scale-108 group-hover:rotate-3"
                  />
                  {/* Subtle shine glint across logo */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-full" />
                </div>

                {/* Sparkling corner badge */}
                <div className="absolute top-2 right-4 w-9 h-9 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-400 text-slate-950 flex items-center justify-center shadow-lg transform -rotate-12 group-hover:rotate-0 group-hover:scale-110 transition-all duration-300">
                  <Sparkles className="w-5 h-5 animate-pulse" />
                </div>
              </div>

              {/* === FLOATING INTERACTIVE BADGES === */}

              {/* Floating Card: Safe Space */}
              <div className="absolute -top-4 -left-2 sm:-left-6 glass-white rounded-2xl p-3.5 shadow-blue-md border border-blue-100 flex items-center gap-3 animate-float-slow z-20 hover:scale-105 transition-transform">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shadow-sm">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-black text-slate-800">Safe Space</div>
                  <div className="text-[11px] text-slate-500 font-medium">Konseling Terpercaya</div>
                </div>
              </div>

              {/* Floating Card: Kolaborasi */}
              <div className="absolute -bottom-4 -right-2 sm:-right-6 glass-white rounded-2xl p-3.5 shadow-blue-md border border-blue-100 flex items-center gap-3 animate-float-reverse z-20 hover:scale-105 transition-transform">
                <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shadow-sm">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-black text-slate-800">Kolaborasi Aktif</div>
                  <div className="text-[11px] text-slate-500 font-medium">PIK-R × OSIS & Lintas Sekolah</div>
                </div>
              </div>

              {/* Floating Peer Squad pill */}
              <div className="absolute top-2 right-0 sm:-right-4 hidden sm:flex items-center gap-2 glass-white rounded-full px-3.5 py-1.5 shadow-blue-sm border border-blue-100 z-20 animate-float-slow" style={{ animationDelay: '1s' }}>
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-black text-blue-700">Peer Squad Aktif</span>
              </div>

              {/* Floating mini feature list */}
              <div className="absolute bottom-6 left-0 sm:-left-6 hidden md:flex flex-col gap-2 z-20">
                {[
                  { icon: BookOpen, label: 'Edukasi', color: 'text-blue-600 bg-blue-50' },
                  { icon: MessageCircle, label: 'Konseling Sebaya', color: 'text-sky-600 bg-sky-50' },
                ].map((item) => (
                  <div key={item.label} className="glass-white rounded-xl px-3 py-1.5 shadow-blue-sm border border-blue-100 flex items-center gap-2 hover:shadow-blue-md hover:scale-105 transition-all">
                    <div className={`w-5 h-5 rounded-lg ${item.color} flex items-center justify-center`}>
                      <item.icon className="w-3 h-3" />
                    </div>
                    <span className="text-[11px] font-bold text-slate-700">{item.label}</span>
                  </div>
                ))}
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Bottom wave divider */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 30 C 360 60, 1080 0, 1440 30 L1440 60 L0 60 Z" fill="white" />
        </svg>
      </div>
    </section>
  );
};
