import React, { useEffect, useState } from 'react';
import { X, CheckCircle, Sparkles, Lightbulb, Layers, Image } from 'lucide-react';
import type { ProgramItem } from '../types';

interface ProgramModalProps {
  program: ProgramItem | null;
  onClose: () => void;
}

export const ProgramModal: React.FC<ProgramModalProps> = ({ program, onClose }) => {
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    setActiveImageIdx(0);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (program) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [program, onClose]);

  if (!program) return null;
  const allImages = Array.from(new Set([program.coverImage, ...(program.galleryImages || [])])).filter(Boolean);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-blue-950/80 backdrop-blur-md"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white w-full max-w-4xl rounded-3xl shadow-2xl shadow-blue-900/30 border border-blue-100 overflow-hidden z-10 max-h-[92vh] flex flex-col">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-blue-50 bg-gradient-to-r from-blue-50 to-sky-50">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-black px-3 py-1 rounded-full bg-blue-100 text-blue-700 border border-blue-200">
              Periode {program.period}
            </span>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white text-slate-600 border border-blue-100">
              {program.category}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-500 hover:text-blue-700 hover:bg-blue-100 transition-colors focus:outline-none"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-8">

          {/* Title */}
          <div className="space-y-2">
            <span className="text-[11px] font-black uppercase tracking-wider text-blue-500">
              Program Kerja #{program.number}
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-extrabold text-slate-900 leading-tight">
              {program.title}
            </h2>
            {program.tagline && (
              <p className="text-base sm:text-lg font-semibold text-blue-600 italic">
                "{program.tagline}"
              </p>
            )}
          </div>

          {/* Image Showcase */}
          <div className="space-y-3">
            <div className="relative rounded-2xl overflow-hidden shadow-blue-md border border-blue-100 aspect-video bg-blue-950">
              <img
                src={allImages[activeImageIdx]}
                alt={program.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/60 to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-3 flex items-center gap-2 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full">
                <Image className="w-3.5 h-3.5 text-white" />
                <span className="text-xs font-medium text-white">
                  {activeImageIdx + 1} / {allImages.length}
                </span>
              </div>
            </div>

            {allImages.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {allImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`relative rounded-xl overflow-hidden w-20 h-14 shrink-0 border-2 transition-all duration-200 ${
                      activeImageIdx === idx
                        ? 'border-blue-500 ring-2 ring-blue-300 scale-105'
                        : 'border-transparent opacity-60 hover:opacity-100 hover:border-blue-300'
                    }`}
                  >
                    <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* PIK-R × OSIS Banner */}
          {program.coOrg && (
            <div className="p-5 rounded-2xl bg-gradient-to-r from-blue-50 via-sky-50 to-blue-50 border border-blue-200 flex flex-col sm:flex-row items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-900 text-white font-black text-sm flex items-center justify-center shadow-blue-md">
                  PIK-R
                </div>
                <span className="font-black text-2xl text-blue-400">×</span>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-700 text-white font-black text-sm flex items-center justify-center shadow-blue-md">
                  OSIS
                </div>
              </div>
              <div className="text-center sm:text-left space-y-1">
                <h4 className="font-black text-blue-900">{program.coOrg.collaborationTitle}</h4>
                <p className="text-xs text-blue-700/80">{program.coOrg.description}</p>
              </div>
            </div>
          )}

          {/* Full Description */}
          <div className="space-y-3">
            <h3 className="text-lg font-display font-bold text-slate-900 flex items-center gap-2">
              <Layers className="w-5 h-5 text-blue-500" />
              Deskripsi Lengkap
            </h3>
            <p className="text-slate-700 leading-relaxed text-sm sm:text-base bg-blue-50/60 p-5 rounded-2xl border border-blue-100">
              {program.fullDescription}
            </p>
          </div>

          {/* Objectives & Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-3 bg-white p-5 rounded-2xl border border-blue-100 shadow-soft">
              <h4 className="font-bold text-slate-900 flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-blue-600" />
                Tujuan Kegiatan
              </h4>
              <ul className="space-y-2">
                {program.objectives.map((obj, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                    {obj}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 bg-white p-5 rounded-2xl border border-blue-100 shadow-soft">
              <h4 className="font-bold text-slate-900 flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-sky-500" />
                Highlight Kegiatan
              </h4>
              <ul className="space-y-2">
                {program.highlights.map((hl, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-500 mt-1.5 shrink-0" />
                    {hl}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Insights */}
          {program.insights && program.insights.length > 0 && (
            <div className="p-5 rounded-2xl bg-blue-600 border border-blue-700 space-y-2">
              <h4 className="font-bold text-white text-sm flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-yellow-300" />
                Insight & Pembelajaran
              </h4>
              <ul className="space-y-1.5">
                {program.insights.map((ins, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-blue-100">
                    <span className="text-yellow-300 font-bold shrink-0">•</span>
                    {ins}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Stats */}
          {program.stats && program.stats.length > 0 && (
            <div className="grid grid-cols-3 gap-3">
              {program.stats.map((stat, i) => (
                <div key={i} className="bg-gradient-to-br from-blue-50 to-sky-50 border border-blue-200 rounded-2xl p-4 text-center">
                  <div className="font-display font-black text-xl text-blue-700">{stat.value}</div>
                  <div className="text-[11px] font-semibold text-blue-500 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-blue-50/60 border-t border-blue-100 flex items-center justify-between">
          <span className="text-xs text-blue-500 font-semibold">
            Dokumentasi Resmi PIK-R {program.period}
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 transition-all shadow-blue-sm hover:shadow-blue-md"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
