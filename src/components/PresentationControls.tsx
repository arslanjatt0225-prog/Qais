import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Home,
  Maximize2,
  Minimize2,
  RotateCcw,
  LayoutGrid,
  Presentation,
  Eye,
  Download,
} from 'lucide-react';

interface PresentationControlsProps {
  currentIndex: number;
  totalSlides: number;
  isFullscreen: boolean;
  isPresentationMode: boolean;
  controlsVisible: boolean;
  onHome: () => void;
  onPrev: () => void;
  onNext: () => void;
  onReplay: () => void;
  onToggleFullscreen: () => void;
  onTogglePresentationMode: () => void;
  onOpenOverview: () => void;
}

export function PresentationControls({
  currentIndex,
  totalSlides,
  isFullscreen,
  isPresentationMode,
  controlsVisible,
  onHome,
  onPrev,
  onNext,
  onReplay,
  onToggleFullscreen,
  onTogglePresentationMode,
  onOpenOverview,
}: PresentationControlsProps) {
  const progress = ((currentIndex + 1) / totalSlides) * 100;
  const formattedCurrent = String(currentIndex + 1).padStart(2, '0');
  const formattedTotal = String(totalSlides).padStart(2, '0');

  return (
    <>
      {/* Subtle full-width progress indicator along very bottom edge */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-[3px] bg-white/10">
        <motion.div
          className="h-full bg-gradient-to-r from-[#168BFF] via-[#00E5FF] to-[#5CEFFF]"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          style={{ boxShadow: '0 0 12px rgba(0, 229, 255, 0.7)' }}
        />
      </div>

      {/* Floating subtle control dock */}
      <AnimatePresence>
        {controlsVisible && (
          <motion.nav
            aria-label="Presentation controls"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-2xl border border-[#00E5FF]/20 bg-[#071426]/82 px-2.5 py-1.5 shadow-[0_14px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl"
          >
            <button
              type="button"
              onClick={onHome}
              disabled={currentIndex === 0}
              aria-label="First slide"
              title="First slide (Home)"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-white/85 transition-colors hover:bg-white/10 hover:text-[#00E5FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] disabled:cursor-not-allowed disabled:opacity-30"
            >
              <Home className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onPrev}
              disabled={currentIndex === 0}
              aria-label="Previous slide"
              title="Previous slide (Arrow Left)"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-white/85 transition-colors hover:bg-white/10 hover:text-[#00E5FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={onOpenOverview}
              aria-label="Open slide overview"
              title="Slide overview (G)"
              className="flex h-9 cursor-pointer items-center gap-2 rounded-xl px-3 font-mono-tabular text-xs font-semibold tracking-wider text-white/95 transition-colors hover:bg-white/10 hover:text-[#00E5FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] whitespace-nowrap"
            >
              <LayoutGrid className="h-3.5 w-3.5 text-[#00E5FF]" />
              <span>
                {formattedCurrent} / {formattedTotal}
              </span>
            </button>

            <button
              type="button"
              onClick={onNext}
              disabled={currentIndex === totalSlides - 1}
              aria-label="Next slide"
              title="Next slide (Arrow Right or Space)"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-white/85 transition-colors hover:bg-white/10 hover:text-[#00E5FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <span className="mx-1 h-5 w-px bg-white/15" aria-hidden="true" />

            <button
              type="button"
              onClick={onReplay}
              aria-label="Replay slide animations"
              title="Replay animations (R)"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-white/80 transition-colors hover:bg-white/10 hover:text-[#00E5FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
            >
              <RotateCcw className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onTogglePresentationMode}
              aria-label={isPresentationMode ? 'Exit presentation mode' : 'Enter presentation mode'}
              title={isPresentationMode ? 'Show controls persistently' : 'Presentation mode (auto-hide controls)'}
              className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] ${
                isPresentationMode
                  ? 'bg-[#00E5FF]/20 text-[#00E5FF]'
                  : 'text-white/80 hover:bg-white/10 hover:text-[#00E5FF]'
              }`}
            >
              {isPresentationMode ? <Eye className="h-4 w-4" /> : <Presentation className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={onToggleFullscreen}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              title="Fullscreen (F or F5)"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-white/80 transition-colors hover:bg-white/10 hover:text-[#00E5FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
            >
              {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </button>

            <span className="mx-1 h-5 w-px bg-white/15" aria-hidden="true" />

            <a
              href="/downloads/LiFi_Internet_Technology_3D_Full_Animated.pptx"
              download="LiFi_Internet_Technology_3D_Full_Animated.pptx"
              aria-label="Download animated 3D PowerPoint (.pptx)"
              title="Download LiFi_Internet_Technology_3D_Full_Animated.pptx"
              className="flex h-9 cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-[#168BFF] to-[#00C8FF] px-3.5 text-xs font-bold tracking-wide text-[#071426] shadow-[0_0_16px_rgba(0,229,255,0.4)] transition-all hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={2.5} />
              <span>Download .PPTX</span>
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
