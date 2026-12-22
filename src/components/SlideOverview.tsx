import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { SLIDE_META } from '../data/slides';

interface SlideOverviewProps {
  isOpen: boolean;
  currentIndex: number;
  onSelect: (index: number) => void;
  onClose: () => void;
}

export function SlideOverview({ isOpen, currentIndex, onSelect, onClose }: SlideOverviewProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Slide overview"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#040B16]/90 p-6 backdrop-blur-xl sm:p-10"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-6xl rounded-3xl border border-[#00E5FF]/20 bg-[#0B1F38]/95 p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="font-display text-2xl font-bold text-white">All Slides</h2>
                <p className="mt-1 text-sm text-[#94B4D6]">Select any slide to jump directly</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close overview"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/80 transition-colors hover:bg-white/10 hover:text-[#00E5FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4">
              {SLIDE_META.map((slide, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => {
                      onSelect(idx);
                      onClose();
                    }}
                    className={`group flex aspect-video cursor-pointer flex-col justify-between rounded-2xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] ${
                      isActive
                        ? 'border-[#00E5FF] bg-gradient-to-br from-[#168BFF]/30 to-[#071426] shadow-[0_0_24px_rgba(0,229,255,0.22)]'
                        : 'border-white/10 bg-[#071426]/80 hover:border-[#00E5FF]/50 hover:bg-[#10294A]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tabular text-xs font-semibold text-[#00E5FF]">
                        {String(slide.id).padStart(2, '0')}
                      </span>
                      <span className="truncate pl-2 text-[10px] font-medium tracking-[0.14em] text-[#94B4D6]">
                        {slide.kicker}
                      </span>
                    </div>
                    <div className="font-display text-base font-semibold leading-snug text-white group-hover:text-[#00E5FF]">
                      {slide.title}
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
