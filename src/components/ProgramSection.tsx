import React, { useState } from 'react';
import { Layers, Calendar, Zap } from 'lucide-react';
import { programsData } from '../data/programs';
import type { ProgramItem, PeriodType } from '../types';
import { ProgramCard } from './ProgramCard';
import { ProgramModal } from './ProgramModal';

export const ProgramSection: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<PeriodType | 'ALL'>('ALL');
  const [activeModalProgram, setActiveModalProgram] = useState<ProgramItem | null>(null);

  const filteredPrograms = programsData.filter((prog) =>
    selectedPeriod === 'ALL' ? true : prog.period === selectedPeriod
  );

  const counts = {
    all: programsData.length,
    p2024: programsData.filter((p) => p.period === '2024/2025').length,
    p2025: programsData.filter((p) => p.period === '2025/2026').length,
  };

  const filters: { label: string; value: PeriodType | 'ALL'; count: number; activeClass: string }[] = [
    { label: 'Semua Periode', value: 'ALL', count: counts.all, activeClass: 'bg-slate-900 text-white shadow-blue-sm' },
    { label: '2024/2025', value: '2024/2025', count: counts.p2024, activeClass: 'bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-blue-sm' },
    { label: '2025/2026', value: '2025/2026', count: counts.p2025, activeClass: 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-blue-sm' },
  ];

  return (
    <section id="programs" className="py-20 md:py-28 bg-section-blue relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-sky-100/50 rounded-full blur-3xl -z-10 pointer-events-none" />

      {/* Top wave */}
      <div className="absolute top-0 left-0 right-0 -translate-y-full pointer-events-none">
        <svg viewBox="0 0 1440 60" className="w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 30 C 360 60, 1080 0, 1440 30 L1440 60 L0 60 Z" fill="#eff6ff" fillOpacity="0.5"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-5">
          <div className="badge-blue mx-auto">
            <Layers className="w-3.5 h-3.5" />
            <span>Dokumentasi Kerja</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-slate-900 tracking-tight">
            Program Kerja &{' '}
            <span className="text-gradient">Kegiatan</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Perjalanan PIK-R melalui berbagai kegiatan edukatif, aksi sosial, dan kolaborasi positif yang telah terlaksana pada periode kepengurusan.
          </p>

          {/* Filter Pills */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5">
            {filters.map((f) => {
              const isActive = selectedPeriod === f.value;
              return (
                <button
                  key={f.value}
                  onClick={() => setSelectedPeriod(f.value)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold transition-all duration-200 ${
                    isActive
                      ? `${f.activeClass} scale-105`
                      : 'bg-white text-slate-600 hover:bg-blue-50 hover:text-blue-700 border border-blue-100 shadow-sm hover:shadow-blue-sm hover:border-blue-200'
                  }`}
                >
                  {f.value !== 'ALL' && <Calendar className="w-3.5 h-3.5" />}
                  <span>{f.label}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                    isActive ? 'bg-white/20 text-white' : 'bg-blue-100 text-blue-600'
                  }`}>
                    {f.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredPrograms.map((program) => (
            <ProgramCard
              key={program.id}
              program={program}
              onOpenDetail={setActiveModalProgram}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-blue-50 border border-blue-200 text-blue-700 text-sm font-bold">
            <Zap className="w-4 h-4 text-blue-500" />
            <span>Semua kegiatan terdokumentasi penuh — klik "Lihat Detail" untuk info lengkap</span>
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      <ProgramModal
        program={activeModalProgram}
        onClose={() => setActiveModalProgram(null)}
      />
    </section>
  );
};
