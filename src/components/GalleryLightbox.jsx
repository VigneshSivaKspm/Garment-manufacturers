import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const current = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen || !current) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Lookbook preview: ${current.category}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#171B19]/92 p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-[#FAF9F6] border border-[#DCD8CF] rounded-[6px] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-[#DCD8CF] bg-[#FAF9F6]">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#BD6749] shrink-0">
              {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </span>
            <span className="font-display text-lg sm:text-xl font-medium text-[#202421] truncate">
              {current.category}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lookbook image"
            className="inline-flex items-center justify-center w-9 h-9 rounded-[4px] border border-[#DCD8CF] text-[#202421] hover:bg-[#F0ECE5] transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Image Stage */}
        <div className="relative bg-[#171B19] flex items-center justify-center max-h-[70vh] min-h-[300px]">
          <img
            src={current.image}
            alt={current.alt}
            className="max-h-[70vh] w-auto max-w-full object-contain"
          />

          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous lookbook photograph"
            className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-[4px] bg-[#FAF9F6]/90 text-[#202421] border border-[#DCD8CF] flex items-center justify-center hover:bg-[#FAF9F6] transition-colors"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onNext}
            aria-label="Next lookbook photograph"
            className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-[4px] bg-[#FAF9F6]/90 text-[#202421] border border-[#DCD8CF] flex items-center justify-center hover:bg-[#FAF9F6] transition-colors"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Caption Bar */}
        <div className="px-4 sm:px-6 py-3.5 bg-[#F0ECE5] border-t border-[#DCD8CF] flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-[#202421]">{current.caption}</p>
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#69736C]">
            Use arrow keys or Esc
          </span>
        </div>
      </div>
    </div>
  );
}
