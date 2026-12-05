import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { GalleryItem } from '../types/barbershop';
import { EDITORIAL_EASE } from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';

interface LightboxModalProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, items.length, onChangeIndex, onClose]);

  const item = activeIndex !== null ? items[activeIndex] : undefined;

  return (
    <AnimatePresence>
      {activeIndex !== null && item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="relative max-w-4xl w-full bg-white border border-[#222222]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#EAEAEA]">
              <div>
                <p className="text-sm font-semibold text-[#111111]">{item.title}</p>
                <p className="text-xs text-[#555555]">{item.category}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close enlarged photo"
                className="w-10 h-10 inline-flex items-center justify-center text-[#111111] hover:bg-[#F7F7F7] transition-colors duration-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-[#111111] aspect-[4/3] max-h-[72vh] w-full flex items-center justify-center overflow-hidden">
              <ResilientImage
                src={item.imageUrl}
                alt={`${item.title} — ${item.category}`}
                loading="eager"
                className="w-full h-full object-contain"
              />

              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                    className="btn-motion absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-white/90 text-[#111111] flex items-center justify-center hover:bg-white cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                    className="btn-motion absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-white/90 text-[#111111] flex items-center justify-center hover:bg-white cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
