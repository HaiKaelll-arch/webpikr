import React, { useRef } from 'react';
import confetti from 'canvas-confetti';
import { ArrowRight, Sparkles, MessageCircle, Users } from 'lucide-react';

interface CTASectionProps {
  onOpenContact?: () => void;
}

export const CTASection: React.FC<CTASectionProps> = ({ onOpenContact }) => {
  const btnRef = useRef<HTMLButtonElement>(null);

  const handleConfetti = () => {
    const rect = btnRef.current?.getBoundingClientRect();
    if (rect) {
      confetti({
        particleCount: 90,
        spread: 70,
        origin: { x: (rect.left + rect.width / 2) / window.innerWidth, y: rect.top / window.innerHeight },
        colors: ['#3b82f6', '#60a5fa', '#0ea5e9', '#38bdf8', '#ffffff', '#93c5fd'],
        startVelocity: 30,
        ticks: 80,
        scalar: 0.9,
      });
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-white relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-50/80 rounded-full blur-3xl -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main CTA Card */}
        <div className="relative rounded-[2.5rem] overflow-hidden shadow-blue-lg">
          {/* Blue gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-700 via-blue-600 to-sky-500" />
          {/* Dot pattern */}
          <div className="absolute inset-0 opacity-10"
            style={{ backgroundImage: 'radial-gradient(white 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
          {/* Glow accent */}
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-sky-400/30 rounded-full blur-3xl pointer-events-none animate-glow-pulse" />
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-blue-400/20 rounded-full blur-3xl pointer-events-none animate-glow-pulse" style={{ animationDelay: '2s' }} />

          {/* Floating decorative shapes */}
          <div className="absolute top-8 left-8 w-14 h-14 border-2 border-white/15 rounded-2xl rotate-12 pointer-events-none hidden sm:block" />
          <div className="absolute bottom-8 right-12 w-10 h-10 border-2 border-white/15 rounded-full pointer-events-none hidden sm:block" />

          {/* Content */}
          <div className="relative z-10 p-10 sm:p-14 text-center text-white space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 border border-white/25 text-sm font-bold backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-yellow-300" />
              <span>Bergabung Bersama Kami</span>
            </div>

            {/* Headline */}
            <div className="space-y-3">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black leading-tight">
                Siap Menjadi Bagian dari{' '}
                <span className="text-shimmer">Gerakan Positif</span>{' '}
                Remaja?
              </h2>
              <p className="text-base sm:text-lg text-blue-100 max-w-2xl mx-auto leading-relaxed">
                PIK-R hadir untuk kalian — untuk berdiskusi, belajar, berbagi, dan berkarya bersama. Tidak ada yang sendiri di sini.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <button
                ref={btnRef}
                onClick={handleConfetti}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl font-black text-blue-700 bg-white hover:bg-blue-50 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-200 text-sm sm:text-base cursor-pointer"
              >
                <Sparkles className="w-5 h-5 text-blue-500" />
                <span>Selebrasi Bareng PIK-R!</span>
              </button>

              {onOpenContact ? (
                <button
                  onClick={onOpenContact}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl font-bold text-white bg-white/15 border border-white/25 hover:bg-white/25 backdrop-blur-sm transition-all duration-200 text-sm sm:text-base cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Kirim Pesan & Konsultasi</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <a
                  href="mailto:pikrsmkjp@gmail.com"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl font-bold text-white bg-white/15 border border-white/25 hover:bg-white/25 backdrop-blur-sm transition-all duration-200 text-sm sm:text-base"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Hubungi Kami</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              )}
            </div>

            {/* Social row */}
            <div className="pt-4 border-t border-white/15 flex flex-col sm:flex-row items-center justify-center gap-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-200">
                <Users className="w-4 h-4" />
                <span>Ikuti kegiatan kami:</span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href="https://www.instagram.com/pikr_smkjp1?utm_source=ig_web_button_share_sheet&stkn=ZDNlZDc0MzIxNw=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-bold transition-all hover:-translate-y-0.5"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                  <span>@pikr_smkjp1</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
