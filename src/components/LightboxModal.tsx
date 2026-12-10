import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import type { GalleryPhoto } from '../types';

interface LightboxModalProps {
  photo: GalleryPhoto | null;
  allPhotos: GalleryPhoto[];
  onClose: () => void;
  onNavigate: (photo: GalleryPhoto) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({ photo, allPhotos, onClose, onNavigate }) => {
  const currentIndex = photo ? allPhotos.findIndex((p) => p.id === photo.id) : -1;

  const goPrev = () => {
    if (currentIndex > 0) onNavigate(allPhotos[currentIndex - 1]);
  };
  const goNext = () => {
    if (currentIndex < allPhotos.length - 1) onNavigate(allPhotos[currentIndex + 1]);
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    if (photo) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKey);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKey);
    };
  }, [photo, currentIndex]);

  if (!photo) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-blue-950/95 backdrop-blur-xl" onClick={onClose} />

      {/* Modal */}
      <div className="relative z-10 flex flex-col items-center w-full h-full max-w-5xl mx-auto px-4 py-4 sm:py-8 justify-center gap-4">

        {/* Header bar */}
        <div className="w-full flex items-center justify-between glass-blue-dark rounded-2xl px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-blue-600/50 flex items-center justify-center">
              <Camera className="w-4 h-4 text-sky-300" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">{photo.title}</h4>
              <span className="text-[11px] text-blue-300">{photo.category} · {photo.period}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-blue-300 hidden sm:block">
              {currentIndex + 1} / {allPhotos.length}
            </span>
            <button onClick={onClose}
              className="w-8 h-8 rounded-xl bg-white/10 hover:bg-red-500/70 text-white flex items-center justify-center transition-all">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Image with nav arrows */}
        <div className="relative w-full flex-1 flex items-center justify-center min-h-0">
          {/* Prev */}
          <button onClick={goPrev} disabled={currentIndex === 0}
            className="absolute left-0 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-white/10 hover:bg-blue-600 disabled:opacity-20 disabled:cursor-not-allowed text-white flex items-center justify-center transition-all shadow-blue-md backdrop-blur-sm border border-white/10">
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          <img
            src={photo.imageUrl}
            alt={photo.title}
            className="max-w-full max-h-full rounded-2xl shadow-2xl shadow-blue-900/50 object-contain border-2 border-white/10"
          />

          {/* Next */}
          <button onClick={goNext} disabled={currentIndex === allPhotos.length - 1}
            className="absolute right-0 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-white/10 hover:bg-blue-600 disabled:opacity-20 disabled:cursor-not-allowed text-white flex items-center justify-center transition-all shadow-blue-md backdrop-blur-sm border border-white/10">
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Caption bar */}
        <div className="w-full glass-blue-dark rounded-2xl px-4 py-3 flex items-center justify-between gap-3 border border-blue-400/20">
          <p className="text-xs sm:text-sm text-blue-200 flex-1">{photo.caption}</p>
          <div className="flex gap-1 shrink-0">
            {allPhotos.map((_, idx) => (
              <button key={idx} onClick={() => onNavigate(allPhotos[idx])}
                className={`h-1.5 rounded-full transition-all ${idx === currentIndex ? 'w-6 bg-sky-400' : 'w-1.5 bg-blue-600/60 hover:bg-blue-500/80'}`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
