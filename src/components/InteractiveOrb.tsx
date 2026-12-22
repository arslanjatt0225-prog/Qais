import { ReactNode, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useCursorParallax } from './CursorSpotlight';

interface InteractiveOrbProps {
  children: ReactNode;
  className?: string;
  /** Proximity detection radius inside 1920x1080 space (default: 420px) */
  proximityRadius?: number;
  /** Optional click callback */
  onClick?: () => void;
  ariaLabel?: string;
  /** Emit stronger reactive cyan halo when cursor approaches */
  onProximityChange?: (strength: number) => void;
  /** Rotate 360° on click (great for circular icons/emblems; default false for bulbs/text) */
  spinOnClick?: boolean;
}

/**
 * Interactive 3D Li-Fi orb / LED emblem that glows brighter as the cursor
 * approaches, smoothly lifts on hover, and fires an expanding photon wave
 * + pulse when clicked (stops slide-advance propagation).
 */
export function InteractiveOrb({
  children,
  className = '',
  proximityRadius = 440,
  onClick,
  ariaLabel,
  onProximityChange,
  spinOnClick = false,
}: InteractiveOrbProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const lastStrengthRef = useRef(0);
  const { stageX, stageY } = useCursorParallax();
  const [proximity, setProximity] = useState(0);
  const [bursts, setBursts] = useState<number[]>([]);
  const [spinCount, setSpinCount] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;
    const calc = () => {
      const el = ref.current;
      if (!el) return;
      const stageEl = el.closest('[data-stage="true"]');
      if (!stageEl) return;
      const stageRect = stageEl.getBoundingClientRect();
      const elRect = el.getBoundingClientRect();
      if (stageRect.width === 0 || stageRect.height === 0) return;

      const cx =
        ((elRect.left + elRect.width / 2 - stageRect.left) / stageRect.width) * 1920;
      const cy =
        ((elRect.top + elRect.height / 2 - stageRect.top) / stageRect.height) * 1080;
      const dist = Math.hypot(stageX.get() - cx, stageY.get() - cy);
      const strength = Math.max(0, 1 - dist / proximityRadius);
      if (Math.abs(strength - lastStrengthRef.current) > 0.025 || (strength === 0 && lastStrengthRef.current !== 0)) {
        lastStrengthRef.current = strength;
        setProximity(strength);
        onProximityChange?.(strength);
      }
    };

    const unsubX = stageX.on('change', calc);
    const unsubY = stageY.on('change', calc);
    return () => {
      unsubX();
      unsubY();
    };
  }, [prefersReduced, stageX, stageY, proximityRadius, onProximityChange]);

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    const id = Date.now() + Math.random();
    setBursts((prev) => [...prev.slice(-2), id]);
    setSpinCount((s) => s + 1);
    onClick?.();
    window.setTimeout(() => {
      setBursts((prev) => prev.filter((item) => item !== id));
    }, 900);
  };

  return (
    <motion.div
      ref={ref}
      role={onClick || ariaLabel ? 'button' : undefined}
      tabIndex={0}
      data-interactive="true"
      aria-label={ariaLabel}
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          e.stopPropagation();
          handleClick(e as unknown as React.MouseEvent<HTMLDivElement>);
        }
      }}
      whileHover={prefersReduced ? undefined : { scale: 1.07 }}
      whileTap={prefersReduced ? undefined : { scale: 0.94 }}
      animate={{
        scale: prefersReduced ? 1 : 1 + proximity * 0.055,
      }}
      transition={{ type: 'spring', stiffness: 210, damping: 20 }}
      className={`relative cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#00E5FF] ${className}`}
    >
      {/* Proximity-reactive dynamic outer cyan glow */}
      {!prefersReduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-6 rounded-full transition-opacity duration-200"
          style={{
            background:
              'radial-gradient(circle, rgba(0,229,255,0.48) 0%, rgba(22,139,255,0.18) 45%, transparent 72%)',
            opacity: proximity * 0.95,
          }}
        />
      )}

      {/* Click-triggered expanding photon shockwaves */}
      {bursts.map((id) => (
        <motion.div
          key={id}
          aria-hidden="true"
          initial={{ scale: 0.9, opacity: 0.9 }}
          animate={{ scale: 2.15, opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute inset-0 rounded-full border-[3px] border-[#00E5FF]"
          style={{ boxShadow: '0 0 36px rgba(0,229,255,0.85)' }}
        />
      ))}

      {/* Content rotates or gently pulses on click */}
      <motion.div
        key={spinOnClick ? 'spin' : `pulse-${spinCount}`}
        initial={spinOnClick || spinCount === 0 || prefersReduced ? undefined : { scale: 0.93 }}
        animate={
          spinCount > 0 && !prefersReduced
            ? spinOnClick
              ? { rotate: spinCount * 360 }
              : { scale: [0.93, 1.12, 1] }
            : undefined
        }
        transition={{ duration: spinOnClick ? 0.72 : 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative flex h-full w-full items-center justify-center"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
