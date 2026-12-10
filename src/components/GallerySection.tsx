import React, { useState } from 'react';
import { Camera, ZoomIn, Eye } from 'lucide-react';
import { galleryData } from '../data/gallery';
import type { GalleryPhoto, PeriodType } from '../types';
import { LightboxModal } from './LightboxModal';

export const GallerySection: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<PeriodType | 'ALL'>('ALL');
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);

  const filteredGallery = galleryData.filter((photo) =>
    selectedPeriod === 'ALL' ? true : photo.period === selectedPeriod
  );

  const filterButtons = [
    { label: `Semua (${galleryData.length})`, value: 'ALL' as const },
    { label: 'Periode 2024/2025', value: '2024/2025' as const },
    { label: 'Periode 2025/2026', value: '2025/2026' as const },
  ];

  return (
    <section id="gallery" className="py-20 md:py-28 bg-white relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-50/70 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-sky-50/50 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-5">
          <div className="badge-blue mx-auto">
            <Camera className="w-3.5 h-3.5" />
            <span>Dokumentasi Visual</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-slate-900 tracking-tight">
            Dokumentasi <span className="text-gradient">Kegiatan</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Kumpulan momen penuh inspirasi dan pembelajaran berharga dari setiap agenda PIK-R.
          </p>

          {/* Filters */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
            {filterButtons.map((btn) => {
              const isActive = selectedPeriod === btn.value;
              return (
                <button
                  key={btn.value}
                  onClick={() => setSelectedPeriod(btn.value)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-blue-sm scale-105'
                      : 'bg-white text-slate-600 border border-blue-100 hover:border-blue-300 hover:text-blue-700 hover:bg-blue-50 shadow-sm'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredGallery.map((photo, idx) => (
            <div
              key={photo.id}
              onClick={() => setActivePhoto(photo)}
              className={`group relative rounded-3xl overflow-hidden bg-blue-950 cursor-pointer border border-blue-100/50 aspect-[4/3] shadow-soft hover:shadow-blue-md transition-all duration-350 ${
                idx % 7 === 0 ? 'sm:col-span-2' : ''
              }`}
            >
              <img
                src={photo.imageUrl}
                alt={photo.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-600 ease-out"
                loading="lazy"
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-blue-900/30 to-transparent opacity-75 group-hover:opacity-95 transition-opacity duration-300" />

              {/* Top: period badge + zoom icon */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-white/90 text-blue-900 backdrop-blur-sm shadow-sm">
                  {photo.period}
                </span>
                <div className="w-8 h-8 rounded-full bg-blue-600/80 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-blue-sm">
                  <ZoomIn className="w-4 h-4" />
                </div>
              </div>

              {/* Bottom content */}
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-black bg-blue-500/80 text-white mb-1.5 backdrop-blur-sm">
                  {photo.category}
                </span>
                <h4 className="font-display font-bold text-sm text-white group-hover:text-sky-300 transition-colors line-clamp-1">
                  {photo.title}
                </h4>
                <p className="text-[11px] text-blue-200 line-clamp-1 mt-0.5">{photo.caption}</p>

                <div className="mt-2 flex items-center gap-1 text-[11px] font-bold text-sky-300 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <Eye className="w-3.5 h-3.5" />
                  <span>Lihat resolusi penuh</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <LightboxModal
        photo={activePhoto}
        allPhotos={filteredGallery}
        onClose={() => setActivePhoto(null)}
        onNavigate={(p) => setActivePhoto(p)}
      />
    </section>
  );
};
