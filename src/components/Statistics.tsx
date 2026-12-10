import React, { useEffect, useRef } from 'react';
import { TrendingUp, Sparkles, CalendarCheck, Users, HeartHandshake } from 'lucide-react';
import { statsData } from '../data/stats';
import type { ImpactStat } from '../types';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Sparkles,
  CalendarCheck,
  Users,
  HeartHandshake,
};

function useCountUp(target: number, duration = 1800) {
  const ref = useRef<HTMLSpanElement>(null);
  const hasRun = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasRun.current) {
          hasRun.current = true;
          let start = 0;
          const step = target / (duration / 16);
          const timer = setInterval(() => {
            start += step;
            if (start >= target) {
              el.textContent = target.toString();
              clearInterval(timer);
            } else {
              el.textContent = Math.floor(start).toString();
            }
          }, 16);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return ref;
}

function StatCard({ stat }: { stat: ImpactStat }) {
  const Icon = (stat.iconName && iconMap[stat.iconName]) || Sparkles;
  const numericPart = stat.numValue ?? (parseFloat(stat.value) || 0);
  const isNumeric = stat.value !== '∞' && !isNaN(numericPart) && numericPart > 0;
  const suffix = stat.suffix ?? (stat.value.includes('+') ? '+' : '');
  const countRef = useCountUp(numericPart);

  return (
    <div className="group relative overflow-hidden rounded-3xl bg-white/10 border border-white/15 hover:bg-white/15 hover:border-blue-400/40 transition-all duration-350 p-7 flex flex-col gap-4 backdrop-blur-md">
      {/* Hover top glow line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-400 via-sky-400 to-cyan-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-t-3xl" />

      {/* Icon */}
      <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center group-hover:scale-110 group-hover:bg-blue-500/30 transition-all duration-300">
        <Icon className="w-7 h-7 text-sky-300" />
      </div>

      {/* Number */}
      <div className="flex items-end gap-1">
        {isNumeric ? (
          <span className="font-display font-black text-5xl number-shine">
            <span ref={countRef}>0</span>
            {suffix}
          </span>
        ) : (
          <span className="font-display font-black text-5xl number-shine">{stat.value}</span>
        )}
      </div>

      {/* Label & Description */}
      <div className="space-y-1.5 flex-1">
        <h3 className="text-white font-display font-extrabold text-lg">{stat.label}</h3>
        <p className="text-blue-200/80 text-xs leading-relaxed">{stat.description}</p>
      </div>

      {/* Bottom accent */}
      <div className="pt-3 border-t border-white/10 flex items-center gap-1.5 text-xs font-bold text-sky-300 group-hover:text-cyan-200 transition-colors">
        <TrendingUp className="w-3.5 h-3.5" />
        <span>Aktif & Terus Berkembang</span>
      </div>
    </div>
  );
}

export const Statistics: React.FC = () => {
  return (
    <section id="impact" className="py-20 md:py-28 relative overflow-hidden">
      {/* Dark blue mesh background */}
      <div className="absolute inset-0 bg-blue-mesh" />
      {/* Subtle dot pattern */}
      <div className="absolute inset-0 opacity-[0.06]"
        style={{ backgroundImage: 'radial-gradient(white 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
      {/* Glow orbs */}
      <div className="absolute top-10 left-[15%] w-96 h-96 bg-blue-600/30 rounded-full blur-3xl pointer-events-none animate-glow-pulse" />
      <div className="absolute bottom-10 right-[15%] w-80 h-80 bg-sky-500/25 rounded-full blur-3xl pointer-events-none animate-glow-pulse" style={{ animationDelay: '2s' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-5">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-black uppercase tracking-wider text-sky-300">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Dampak & Angka</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-white tracking-tight">
            Angka yang <span className="text-gradient-light">Berbicara</span>
          </h2>

          <p className="text-base text-blue-200 leading-relaxed">
            Setiap program adalah bukti nyata komitmen PIK-R dalam melayani dan memberdayakan remaja di lingkungan sekolah.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsData.map((stat) => (
            <StatCard key={stat.id} stat={stat} />
          ))}
        </div>

        {/* Bottom quote */}
        <div className="mt-14 text-center">
          <p className="text-base font-bold text-blue-200 italic max-w-xl mx-auto px-4">
            "Setiap langkah kecil yang kami ambil bersama adalah kontribusi besar bagi masa depan remaja yang lebih sehat dan berdaya."
          </p>
          <p className="mt-2 text-xs font-semibold text-blue-400">— Tim Pengurus PIK-R</p>
        </div>
      </div>
    </section>
  );
};
