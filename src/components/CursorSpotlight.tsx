import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  ReactNode,
} from 'react';
import {
  MotionValue,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';

interface CursorContextValue {
  /** Stage-relative X coordinate (0..1920) */
  stageX: MotionValue<number>;
  /** Stage-relative Y coordinate (0..1080) */
  stageY: MotionValue<number>;
  /** Normalized X (-1..1) from stage center */
  normX: MotionValue<number>;
  /** Normalized Y (-1..1) from stage center */
  normY: MotionValue<number>;
  /** Smoothed normalized X (-1..1) */
  smoothNormX: MotionValue<number>;
  /** Smoothed normalized Y (-1..1) */
  smoothNormY: MotionValue<number>;
  /** Whether pointer is actively hovering inside the window */
  isPointerActive: boolean;
}

const CursorContext = createContext<CursorContextValue | null>(null);

export function useCursorParallax() {
  const ctx = useContext(CursorContext);
  if (!ctx) {
    throw new Error('useCursorParallax must be used inside CursorInteractionProvider');
  }
  return ctx;
}

interface ProviderProps {
  stageRef: React.RefObject<HTMLDivElement | null>;
  children: ReactNode;
}

export function CursorInteractionProvider({ stageRef, children }: ProviderProps) {
  const prefersReduced = useReducedMotion();
  const stageX = useMotionValue(960);
  const stageY = useMotionValue(540);
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const smoothNormX = useSpring(normX, { stiffness: 70, damping: 20, mass: 0.6 });
  const smoothNormY = useSpring(normY, { stiffness: 70, damping: 20, mass: 0.6 });
  const [isPointerActive, setIsPointerActive] = useState(false);

  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      const el = stageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const localX = ((e.clientX - rect.left) / rect.width) * 1920;
      const localY = ((e.clientY - rect.top) / rect.height) * 1080;

      const clampedX = Math.max(0, Math.min(1920, localX));
      const clampedY = Math.max(0, Math.min(1080, localY));

      stageX.set(clampedX);
      stageY.set(clampedY);
      normX.set((clampedX / 1920) * 2 - 1);
      normY.set((clampedY / 1080) * 2 - 1);
      setIsPointerActive(true);
    };

    const handleLeave = () => {
      setIsPointerActive(false);
      normX.set(0);
      normY.set(0);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [stageRef, stageX, stageY, normX, normY]);

  return (
    <CursorContext.Provider
      value={{
        stageX,
        stageY,
        normX,
        normY,
        smoothNormX,
        smoothNormY,
        isPointerActive: prefersReduced ? false : isPointerActive,
      }}
    >
      {children}
    </CursorContext.Provider>
  );
}

interface TrailParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
}

interface ClickRipple {
  id: number;
  x: number;
  y: number;
}

/**
 * Stage-level cursor-following cyan light reflection, subtle photon particle trail,
 * and gentle click ripple feedback rendered inside the 1920x1080 presentation canvas.
 */
export function CursorSpotlightOverlay({
  clickRipples,
}: {
  clickRipples: ClickRipple[];
}) {
  const prefersReduced = useReducedMotion();
  const { stageX, stageY, isPointerActive } = useCursorParallax();
  const smoothX = useSpring(stageX, { stiffness: 120, damping: 24, mass: 0.45 });
  const smoothY = useSpring(stageY, { stiffness: 120, damping: 24, mass: 0.45 });
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<TrailParticle[]>([]);
  const lastEmitRef = useRef({ x: 960, y: 540, t: 0 });

  useEffect(() => {
    if (prefersReduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;

    const unsubscribeX = stageX.on('change', (x) => {
      const y = stageY.get();
      const now = performance.now();
      const dx = x - lastEmitRef.current.x;
      const dy = y - lastEmitRef.current.y;
      const dist = Math.hypot(dx, dy);

      if (dist > 14 && now - lastEmitRef.current.t > 24) {
        lastEmitRef.current = { x, y, t: now };
        if (particlesRef.current.length < 48) {
          particlesRef.current.push({
            x,
            y,
            vx: (Math.random() - 0.5) * 0.8 + dx * 0.015,
            vy: (Math.random() - 0.5) * 0.8 + dy * 0.015 - 0.35,
            size: 1.8 + Math.random() * 2.6,
            life: 0,
            maxLife: 34 + Math.random() * 24,
          });
        }
      }
    });

    const tick = () => {
      ctx.clearRect(0, 0, 1920, 1080);
      const list = particlesRef.current;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.life += 1;
        if (p.life >= p.maxLife) {
          list.splice(i, 1);
          continue;
        }
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy *= 0.96;
        const alpha = (1 - p.life / p.maxLife) * 0.58;
        const r = p.size * (1 - p.life / p.maxLife * 0.45);

        ctx.beginPath();
        ctx.arc(p.x, p.y, r * 2.6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 229, 255, ${alpha * 0.25})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(180, 245, 255, ${alpha})`;
        ctx.fill();
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      unsubscribeX();
      cancelAnimationFrame(rafId);
    };
  }, [prefersReduced, stageX, stageY]);

  if (prefersReduced) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
      {/* Subtle cursor-following cyan light reflection */}
      <motion.div
        className="absolute -left-[280px] -top-[280px] h-[560px] w-[560px] rounded-full"
        style={{
          x: smoothX,
          y: smoothY,
          opacity: isPointerActive ? 1 : 0,
          transition: 'opacity 0.4s ease',
          background:
            'radial-gradient(circle, rgba(0,229,255,0.12) 0%, rgba(22,139,255,0.06) 36%, transparent 70%)',
        }}
      />

      {/* Tiny crisp inner specular reticle glow */}
      <motion.div
        className="absolute -left-[22px] -top-[22px] h-[44px] w-[44px] rounded-full"
        style={{
          x: smoothX,
          y: smoothY,
          opacity: isPointerActive ? 0.55 : 0,
          transition: 'opacity 0.3s ease',
          background:
            'radial-gradient(circle, rgba(255,255,255,0.35) 0%, rgba(0,229,255,0.16) 45%, transparent 72%)',
        }}
      />

      {/* 60 FPS subtle photon particle trail */}
      <canvas
        ref={canvasRef}
        width={1920}
        height={1080}
        className="absolute inset-0 h-full w-full"
      />

      {/* Click ripple shockwaves */}
      {clickRipples.map((r) => (
        <motion.span
          key={r.id}
          initial={{ scale: 0.2, opacity: 0.75 }}
          animate={{ scale: 2.8, opacity: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="absolute -ml-[40px] -mt-[40px] h-[80px] w-[80px] rounded-full border-2 border-[#00E5FF]"
          style={{
            left: r.x,
            top: r.y,
            boxShadow: '0 0 24px rgba(0,229,255,0.65)',
          }}
        />
      ))}
    </div>
  );
}
