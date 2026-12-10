import React from 'react';
import { ArrowUpRight, Sparkles, CheckCircle2, Calendar, Tag } from 'lucide-react';
import type { ProgramItem } from '../types';

interface ProgramCardProps {
  program: ProgramItem;
  onOpenDetail: (program: ProgramItem) => void;
}

export const ProgramCard: React.FC<ProgramCardProps> = ({ program, onOpenDetail }) => {
  const isFeatured = program.isFeatured;
  const isCollaboration = !!program.coOrg;

  const periodColor = program.period === '2024/2025'
    ? 'bg-blue-600/90'
    : 'bg-sky-500/90';

  return (
    <div className={`group relative rounded-3xl bg-white overflow-hidden flex flex-col transition-all duration-350 card-blue ${
      isFeatured
        ? 'md:col-span-2 lg:col-span-2 ring-2 ring-blue-400/30'
        : ''
    }`}>

      {/* TOP: gradient shimmer bar */}
      <div className={`absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-500 via-sky-400 to-cyan-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left z-10 rounded-t-3xl`} />

      {/* Image Section */}
      <div className="relative overflow-hidden aspect-[16/10] bg-blue-950 shrink-0">
        <img
          src={program.coverImage}
          alt={program.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        {/* Blue-tinted overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-blue-950/85 via-blue-900/20 to-transparent" />

        {/* Top left badges */}
        <div className="absolute top-4 left-4 flex items-center gap-2 flex-wrap">
          <span className="px-3 py-1 rounded-full text-xs font-black bg-white/95 text-slate-900 shadow-sm backdrop-blur-sm">
            #{program.number}
          </span>
          <span className={`px-3 py-1 rounded-full text-xs font-bold text-white shadow-sm backdrop-blur-sm ${periodColor}`}>
            {program.period}
          </span>
        </div>

        {/* Featured badge */}
        {isFeatured && (
          <div className="absolute top-4 right-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 shadow-md">
              <Sparkles className="w-3.5 h-3.5" />
              Featured
            </span>
          </div>
        )}

        {/* Bottom overlay: category + tagline */}
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
          <div className="flex items-center gap-2 mb-1">
            <Tag className="w-3 h-3 text-sky-300" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-sky-200">{program.category}</span>
          </div>
          {isFeatured && program.tagline && (
            <p className="text-xs font-black text-cyan-300 tracking-wide">"{program.tagline}"</p>
          )}
        </div>
      </div>

      {/* Content Body */}
      <div className="p-6 sm:p-7 flex flex-col flex-1 gap-4">

        {/* PIK-R × OSIS interactive badge */}
        {isCollaboration && (
          <div className="p-3 rounded-2xl bg-gradient-to-r from-blue-50 to-sky-50 border border-blue-200/70 flex items-center justify-between group/collab hover:border-blue-400/70 transition-colors">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 text-white font-black text-[10px] flex items-center justify-center shadow-blue-sm group-hover/collab:scale-110 group-hover/collab:rotate-[-5deg] transition-all duration-200">
                PIK-R
              </div>
              <span className="font-black text-blue-400 text-lg">×</span>
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-sky-700 text-white font-black text-[10px] flex items-center justify-center shadow-blue-sm group-hover/collab:scale-110 group-hover/collab:rotate-[5deg] transition-all duration-200">
                OSIS
              </div>
            </div>
            <span className="text-[10px] font-bold text-blue-600 bg-white px-2.5 py-1 rounded-full border border-blue-200 shadow-sm">
              Sinergi Organisasi
            </span>
          </div>
        )}

        {/* Title */}
        <h3 className="text-xl sm:text-2xl font-display font-extrabold text-slate-900 group-hover:text-blue-700 transition-colors tracking-tight leading-tight">
          {program.title}
        </h3>

        {/* Description */}
        <p className="text-slate-600 text-sm leading-relaxed line-clamp-3 flex-1">
          {program.description}
        </p>

        {/* Highlights */}
        <div className="space-y-1.5">
          {program.highlights.slice(0, isFeatured ? 3 : 2).map((hl, i) => (
            <div key={i} className="flex items-start gap-2 text-xs text-slate-600">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />
              <span className="line-clamp-1">{hl}</span>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-blue-50 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <Calendar className="w-3.5 h-3.5 text-blue-400" />
            <span>{program.date}</span>
          </div>

          <button
            onClick={() => onOpenDetail(program)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-blue-600 bg-blue-50 hover:bg-blue-600 hover:text-white border border-blue-200/70 hover:border-transparent transition-all duration-200 group/btn shadow-sm hover:shadow-blue-sm"
          >
            <span>Lihat Detail</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};
