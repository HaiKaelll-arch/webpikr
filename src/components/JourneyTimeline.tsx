import React, { useState } from 'react';
import { Milestone, ArrowRight } from 'lucide-react';
import { timelineData } from '../data/timeline';

export const JourneyTimeline: React.FC = () => {
  const [activeStep, setActiveStep] = useState(timelineData[0].id);
  const currentItem = timelineData.find((t) => t.id === activeStep) || timelineData[0];

  return (
    <section id="journey" className="py-20 md:py-28 bg-white relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-section-blue opacity-50 -z-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-blue-100/40 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-5">
          <div className="badge-blue mx-auto">
            <Milestone className="w-3.5 h-3.5" />
            <span>Rekam Jejak Langkah</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-slate-900 tracking-tight">
            Our <span className="text-gradient">Journey</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Linimasa perjalanan PIK-R dari{' '}
            <strong className="text-blue-700">2024/2025</strong> hingga{' '}
            <strong className="text-sky-600">2025/2026</strong>.
          </p>
        </div>

        {/* Desktop Horizontal Timeline */}
        <div className="hidden lg:block">
          {/* Track */}
          <div className="relative mb-8">
            {/* Base track line */}
            <div className="absolute top-5 left-8 right-8 h-0.5 bg-blue-100 rounded-full" />
            {/* Animated fill */}
            <div className="absolute top-5 left-8 h-0.5 rounded-full bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-400"
              style={{ width: `${((timelineData.findIndex(t => t.id === activeStep) + 1) / timelineData.length) * 85 + 7.5}%` }} />

            {/* Steps */}
            <div className="relative grid grid-cols-6 gap-2">
              {timelineData.map((item, idx) => {
                const isActive = activeStep === item.id;
                const isPast = timelineData.findIndex(t => t.id === activeStep) >= idx;
                const isPeriod2 = item.period === '2025/2026';

                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveStep(item.id)}
                    className="flex flex-col items-center gap-2 group focus:outline-none"
                  >
                    {/* Node */}
                    <div className={`relative w-10 h-10 rounded-full flex items-center justify-center font-black text-xs transition-all duration-300 border-2 ${
                      isActive
                        ? `bg-gradient-to-br ${isPeriod2 ? 'from-sky-500 to-blue-600' : 'from-blue-500 to-blue-700'} text-white border-transparent scale-130 shadow-blue-md`
                        : isPast
                        ? 'bg-blue-500 text-white border-transparent shadow-blue-sm'
                        : 'bg-white text-slate-500 border-blue-200 group-hover:border-blue-500 group-hover:text-blue-600'
                    }`}>
                      {item.stepNumber}
                      {isActive && (
                        <span className="absolute inset-0 rounded-full bg-blue-500/20 animate-ping" />
                      )}
                    </div>

                    {/* Period badge */}
                    <span className={`text-[9px] font-black uppercase px-1.5 py-0.5 rounded-full ${
                      isPeriod2 ? 'bg-sky-100 text-sky-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {item.year}
                    </span>

                    {/* Title */}
                    <h4 className={`text-xs font-display font-bold text-center line-clamp-2 px-1 transition-colors ${
                      isActive ? 'text-blue-700' : 'text-slate-600 group-hover:text-blue-600'
                    }`}>
                      {item.title}
                    </h4>

                    {/* Category */}
                    <p className="text-[10px] text-slate-400 font-medium text-center line-clamp-1 px-1">
                      {item.category}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Detail card for active step */}
          <div className="mt-6 p-6 sm:p-8 rounded-3xl bg-white border border-blue-100 shadow-blue-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6 card-glow">
            <div className="space-y-2 flex-1">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className={`px-3 py-1 rounded-full text-xs font-black ${
                  currentItem.period === '2025/2026'
                    ? 'bg-sky-100 text-sky-700 border border-sky-200'
                    : 'bg-blue-100 text-blue-700 border border-blue-200'
                }`}>
                  Milestone {currentItem.stepNumber} · {currentItem.period}
                </span>
                <span className="text-xs text-slate-500 font-semibold">Tahun {currentItem.year}</span>
                {currentItem.isHighlight && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-amber-100 text-amber-700 border border-amber-200">
                    ★ Highlight
                  </span>
                )}
              </div>
              <h3 className="text-2xl font-display font-extrabold text-slate-900">{currentItem.title}</h3>
              <p className="text-slate-600 text-sm max-w-2xl leading-relaxed">{currentItem.summary}</p>
            </div>

            <a href="#programs"
              className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-700 hover:to-sky-600 shadow-blue-sm hover:shadow-blue-md hover:-translate-y-0.5 transition-all">
              <span>Lihat Program</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Mobile Vertical Timeline */}
        <div className="lg:hidden relative pl-8 space-y-6 border-l-2 border-blue-200 ml-5">
          {timelineData.map((item) => {
            const isPeriod2 = item.period === '2025/2026';
            return (
              <div key={item.id} className="relative group">
                {/* Pin */}
                <div className={`absolute -left-[41px] top-0 w-8 h-8 rounded-full flex items-center justify-center font-black text-xs shadow-blue-sm border-2 border-white ${
                  isPeriod2
                    ? 'bg-gradient-to-br from-sky-500 to-blue-600 text-white'
                    : 'bg-gradient-to-br from-blue-500 to-blue-700 text-white'
                }`}>
                  {item.stepNumber}
                </div>

                {/* Card */}
                <div className="bg-white rounded-2xl p-5 border border-blue-100 shadow-soft group-hover:shadow-blue-sm group-hover:border-blue-200 transition-all">
                  <div className="flex items-center justify-between gap-2 flex-wrap mb-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-black ${
                      isPeriod2 ? 'bg-sky-100 text-sky-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {item.period}
                    </span>
                    <span className="text-xs font-semibold text-slate-400">{item.year}</span>
                  </div>

                  <h4 className="text-lg font-display font-bold text-slate-900 mb-1 group-hover:text-blue-700 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs font-semibold text-blue-500 mb-2">{item.category}</p>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.summary}</p>

                  {item.isHighlight && (
                    <div className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                      <span>★</span> Event Highlight
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
