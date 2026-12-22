import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { PresentationControls } from './components/PresentationControls';
import { SlideOverview } from './components/SlideOverview';
import { CursorInteractionProvider, CursorSpotlightOverlay } from './components/CursorSpotlight';
import { Slide01Title } from './components/slides/Slide01Title';
import { Slide02WhatIsLiFi } from './components/slides/Slide02WhatIsLiFi';
import { Slide03History } from './components/slides/Slide03History';
import { Slide04HowItWorks } from './components/slides/Slide04HowItWorks';
import { Slide05Components } from './components/slides/Slide05Components';
import { Slide06Comparison } from './components/slides/Slide06Comparison';
import { Slide07Advantages } from './components/slides/Slide07Advantages';
import { Slide08Disadvantages } from './components/slides/Slide08Disadvantages';
import { Slide09Applications } from './components/slides/Slide09Applications';
import { Slide10SpeedSecurity } from './components/slides/Slide10SpeedSecurity';
import { Slide11Future } from './components/slides/Slide11Future';
import { Slide12Conclusion } from './components/slides/Slide12Conclusion';

const STAGE_WIDTH = 1920;
const STAGE_HEIGHT = 1080;

const SLIDES = [
  Slide01Title,
  Slide02WhatIsLiFi,
  Slide03History,
  Slide04HowItWorks,
  Slide05Components,
  Slide06Comparison,
  Slide07Advantages,
  Slide08Disadvantages,
  Slide09Applications,
  Slide10SpeedSecurity,
  Slide11Future,
  Slide12Conclusion,
];

const SLIDE_TRANSITIONS = [
  // 1: Optical zoom bloom
  {
    enter: () => ({ opacity: 0, scale: 0.94 }),
    center: { opacity: 1, scale: 1, x: 0, y: 0 },
    exit: () => ({ opacity: 0, scale: 1.05 }),
  },
  // 2: Upward light sweep
  {
    enter: (dir: number) => ({ opacity: 0, y: dir >= 0 ? 48 : -48, scale: 0.985 }),
    center: { opacity: 1, scale: 1, x: 0, y: 0 },
    exit: (dir: number) => ({ opacity: 0, y: dir >= 0 ? -48 : 48, scale: 0.985 }),
  },
  // 3: Horizontal timeline pan
  {
    enter: (dir: number) => ({ opacity: 0, x: dir >= 0 ? 110 : -110 }),
    center: { opacity: 1, scale: 1, x: 0, y: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir >= 0 ? -110 : 110 }),
  },
  // 4: Technical iris scale rise
  {
    enter: () => ({ opacity: 0, scale: 0.95, y: 26 }),
    center: { opacity: 1, scale: 1, x: 0, y: 0 },
    exit: () => ({ opacity: 0, scale: 1.03, y: -22 }),
  },
  // 5: Vertical signal drop
  {
    enter: (dir: number) => ({ opacity: 0, y: dir >= 0 ? -46 : 46 }),
    center: { opacity: 1, scale: 1, x: 0, y: 0 },
    exit: (dir: number) => ({ opacity: 0, y: dir >= 0 ? 46 : -46 }),
  },
  // 6: Crisp horizontal slate slide
  {
    enter: (dir: number) => ({ opacity: 0, x: dir >= 0 ? 92 : -92, scale: 0.985 }),
    center: { opacity: 1, scale: 1, x: 0, y: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir >= 0 ? -92 : 92, scale: 0.985 }),
  },
  // 7: Elevation lift
  {
    enter: () => ({ opacity: 0, y: 54, scale: 0.97 }),
    center: { opacity: 1, scale: 1, x: 0, y: 0 },
    exit: () => ({ opacity: 0, y: -36, scale: 0.99 }),
  },
  // 8: Focused aperture tighten
  {
    enter: () => ({ opacity: 0, scale: 1.045 }),
    center: { opacity: 1, scale: 1, x: 0, y: 0 },
    exit: () => ({ opacity: 0, scale: 0.96 }),
  },
  // 9: Panoramic glide
  {
    enter: (dir: number) => ({ opacity: 0, x: dir >= 0 ? -84 : 84, scale: 0.985 }),
    center: { opacity: 1, scale: 1, x: 0, y: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir >= 0 ? 84 : -84, scale: 0.985 }),
  },
  // 10: High-velocity zoom glide
  {
    enter: (dir: number) => ({ opacity: 0, x: dir >= 0 ? 48 : -48, scale: 0.93 }),
    center: { opacity: 1, scale: 1, x: 0, y: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir >= 0 ? -48 : 48, scale: 1.04 }),
  },
  // 11: Radial expansion
  {
    enter: () => ({ opacity: 0, scale: 0.9 }),
    center: { opacity: 1, scale: 1, x: 0, y: 0 },
    exit: () => ({ opacity: 0, scale: 1.06 }),
  },
  // 12: Finale slow optical bloom
  {
    enter: () => ({ opacity: 0, scale: 0.96, y: 18 }),
    center: { opacity: 1, scale: 1, x: 0, y: 0 },
    exit: () => ({ opacity: 0, scale: 0.97 }),
  },
];

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [replayKey, setReplayKey] = useState(0);
  const [scale, setScale] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPresentationMode, setIsPresentationMode] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [clickRipples, setClickRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const hideTimerRef = useRef<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const slideEnteredAtRef = useRef<number>(performance.now());

  const totalSlides = SLIDES.length;

  useEffect(() => {
    slideEnteredAtRef.current = performance.now();
  }, [currentIndex, replayKey]);

  // Dynamic 16:9 exact reference scaling (1920 × 1080)
  useEffect(() => {
    const computeScale = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      setScale(Math.min(vw / STAGE_WIDTH, vh / STAGE_HEIGHT));
    };
    computeScale();
    window.addEventListener('resize', computeScale);
    return () => window.removeEventListener('resize', computeScale);
  }, []);

  // Fullscreen state sync
  useEffect(() => {
    const handleFsChange = () => {
      const active = Boolean(document.fullscreenElement);
      setIsFullscreen(active);
      if (active) {
        setControlsVisible(false);
      } else {
        setControlsVisible(true);
      }
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  // Auto-hide controls in fullscreen or presentation mode
  const scheduleHideControls = useCallback(() => {
    if (hideTimerRef.current) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
    if (isFullscreen || isPresentationMode) {
      hideTimerRef.current = window.setTimeout(() => {
        setControlsVisible(false);
      }, 2200);
    }
  }, [isFullscreen, isPresentationMode]);

  useEffect(() => {
    if (!isFullscreen && !isPresentationMode) {
      setControlsVisible(true);
      if (hideTimerRef.current) {
        window.clearTimeout(hideTimerRef.current);
      }
      return;
    }

    const handleActivity = () => {
      setControlsVisible(true);
      scheduleHideControls();
    };

    scheduleHideControls();
    window.addEventListener('mousemove', handleActivity);
    window.addEventListener('touchstart', handleActivity);
    return () => {
      window.removeEventListener('mousemove', handleActivity);
      window.removeEventListener('touchstart', handleActivity);
      if (hideTimerRef.current) {
        window.clearTimeout(hideTimerRef.current);
      }
    };
  }, [isFullscreen, isPresentationMode, scheduleHideControls]);

  const goToSlide = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(totalSlides - 1, index));
      if (clamped === currentIndex) return;
      setDirection(clamped > currentIndex ? 1 : -1);
      setCurrentIndex(clamped);
    },
    [currentIndex, totalSlides]
  );

  const nextSlide = useCallback(() => {
    if (currentIndex < totalSlides - 1) {
      setDirection(1);
      setCurrentIndex((prev) => prev + 1);
    }
  }, [currentIndex, totalSlides]);

  const prevSlide = useCallback(() => {
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex((prev) => prev - 1);
    }
  }, [currentIndex]);

  const replaySlide = useCallback(() => {
    setReplayKey((prev) => prev + 1);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be blocked in restricted iframe contexts
    }
  }, []);

  const togglePresentationMode = useCallback(() => {
    setIsPresentationMode((prev) => {
      const next = !prev;
      setControlsVisible(!next);
      return next;
    });
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (overviewOpen) {
        if (e.key === 'Escape' || e.key.toLowerCase() === 'g' || e.key.toLowerCase() === 'o') {
          e.preventDefault();
          setOverviewOpen(false);
        }
        return;
      }

      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case 'PageDown':
        case ' ':
          e.preventDefault();
          nextSlide();
          break;
        case 'ArrowLeft':
        case 'ArrowUp':
        case 'PageUp':
          e.preventDefault();
          prevSlide();
          break;
        case 'Home':
          e.preventDefault();
          goToSlide(0);
          break;
        case 'End':
          e.preventDefault();
          goToSlide(totalSlides - 1);
          break;
        case 'f':
        case 'F':
        case 'F5':
          e.preventDefault();
          void toggleFullscreen();
          break;
        case 'r':
        case 'R':
          e.preventDefault();
          replaySlide();
          break;
        case 'g':
        case 'G':
        case 'o':
        case 'O':
          e.preventDefault();
          setOverviewOpen(true);
          break;
        case 'Escape':
          if (isPresentationMode) {
            setIsPresentationMode(false);
            setControlsVisible(true);
          }
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    overviewOpen,
    nextSlide,
    prevSlide,
    goToSlide,
    totalSlides,
    toggleFullscreen,
    replaySlide,
    isPresentationMode,
  ]);

  const spawnRipple = useCallback((clientX: number, clientY: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const x = ((clientX - rect.left) / rect.width) * STAGE_WIDTH;
    const y = ((clientY - rect.top) / rect.height) * STAGE_HEIGHT;
    const id = Date.now() + Math.random();
    setClickRipples((prev) => [...prev.slice(-4), { id, x, y }]);
    window.setTimeout(() => {
      setClickRipples((prev) => prev.filter((item) => item.id !== id));
    }, 750);
  }, []);

  const handleStageClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (overviewOpen) return;
      spawnRipple(e.clientX, e.clientY);

      const target = e.target as HTMLElement | null;
      if (
        target?.closest('[data-interactive="true"], button, a, [role="button"]')
      ) {
        return;
      }

      // Guard against accidental slide skipping during entrance animation
      if (performance.now() - slideEnteredAtRef.current < 350) {
        return;
      }

      const rect = e.currentTarget.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width;
      if (relX >= 0.35) {
        nextSlide();
      } else {
        prevSlide();
      }
    },
    [overviewOpen, spawnRipple, nextSlide, prevSlide]
  );

  const ActiveSlideComponent = SLIDES[currentIndex];

  return (
    <MotionConfig reducedMotion="user">
      <CursorInteractionProvider stageRef={stageRef}>
        <div
          className="relative flex h-screen w-screen items-center justify-center overflow-hidden bg-[#040B16] select-none"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(dx) > 50) {
              if (dx < 0) nextSlide();
              else prevSlide();
            }
          }}
        >
          {/* Scaled exact 1920 × 1080 16:9 Presentation Stage */}
          <div
            ref={stageRef}
            data-stage="true"
            onClick={handleStageClick}
            className="relative shrink-0 overflow-hidden bg-[#071426] shadow-[0_32px_100px_rgba(0,0,0,0.8)]"
            style={{
              width: STAGE_WIDTH,
              height: STAGE_HEIGHT,
              transform: `scale(${scale})`,
              transformOrigin: 'center center',
            }}
          >
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={`${currentIndex}-${replayKey}`}
                custom={direction}
                variants={SLIDE_TRANSITIONS[currentIndex]}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 h-full w-full"
              >
                <ActiveSlideComponent />
              </motion.div>
            </AnimatePresence>

            {/* Stage-level cursor spotlight, photon trail, and click ripples */}
            <CursorSpotlightOverlay clickRipples={clickRipples} />
          </div>

          {/* Subtle Keynote Controls & Progress Bar */}
          <PresentationControls
            currentIndex={currentIndex}
            totalSlides={totalSlides}
            isFullscreen={isFullscreen}
            isPresentationMode={isPresentationMode}
            controlsVisible={controlsVisible && !overviewOpen}
            onHome={() => goToSlide(0)}
            onPrev={prevSlide}
            onNext={nextSlide}
            onReplay={replaySlide}
            onToggleFullscreen={toggleFullscreen}
            onTogglePresentationMode={togglePresentationMode}
            onOpenOverview={() => setOverviewOpen(true)}
          />

          {/* Slide Overview Grid Overlay */}
          <SlideOverview
            isOpen={overviewOpen}
            currentIndex={currentIndex}
            onSelect={goToSlide}
            onClose={() => setOverviewOpen(false)}
          />
        </div>
      </CursorInteractionProvider>
    </MotionConfig>
  );
}
