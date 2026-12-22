import { ReactNode, useRef, useState } from 'react';
import {
  HTMLMotionProps,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  /** Maximum tilt angle in degrees (subtle keynote feel default: 7) */
  maxTilt?: number;
  /** Hover lift scale (default: 1.028) */
  hoverScale?: number;
  /** Optional click callback — automatically stops slide-advance propagation */
  onClick?: () => void;
  /** Optional hover callbacks */
  onHoverChange?: (hovered: boolean) => void;
  /** Entrance animation initial/animate/transition forwarded cleanly */
  initial?: HTMLMotionProps<'div'>['initial'];
  animate?: HTMLMotionProps<'div'>['animate'];
  transition?: HTMLMotionProps<'div'>['transition'];
}

/**
 * Reusable interactive 3D card with smooth cursor-following tilt,
 * specular light reflection, soft cyan glow elevation, and tactile
 * click pulse burst (never accidentally skips the slide).
 */
export function Tilt3DCard({
  children,
  className = '',
  maxTilt = 7,
  hoverScale = 1.028,
  onClick,
  onHoverChange,
  initial,
  animate,
  transition,
}: Tilt3DCardProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const [hovered, setHovered] = useState(false);
  const [pulseCount, setPulseCount] = useState(0);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const rotateX = useSpring(rawRotateX, { stiffness: 180, damping: 22, mass: 0.55 });
  const rotateY = useSpring(rawRotateY, { stiffness: 180, damping: 22, mass: 0.55 });
  const smoothGlareX = useSpring(glareX, { stiffness: 200, damping: 26 });
  const smoothGlareY = useSpring(glareY, { stiffness: 200, damping: 26 });

  const glareBg = useMotionTemplate`radial-gradient(360px circle at ${smoothGlareX}% ${smoothGlareY}%, rgba(0, 229, 255, 0.18) 0%, rgba(22, 139, 255, 0.08) 38%, transparent 72%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rawRotateY.set((px - 0.5) * 2 * maxTilt);
    rawRotateX.set((0.5 - py) * 2 * maxTilt);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const handlePointerEnter = () => {
    setHovered(true);
    onHoverChange?.(true);
  };

  const handlePointerLeave = () => {
    setHovered(false);
    onHoverChange?.(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
    glareX.set(50);
    glareY.set(50);
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Prevent clicking interactive cards from accidentally advancing the slide
    e.stopPropagation();
    setPulseCount((c) => c + 1);
    onClick?.();
  };

  return (
    <motion.div
      ref={ref}
      data-interactive="true"
      initial={initial}
      animate={animate}
      transition={transition}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
      whileHover={prefersReduced ? undefined : { scale: hoverScale, y: -5 }}
      whileTap={prefersReduced ? undefined : { scale: 0.99 }}
      style={{
        transformPerspective: 1100,
        rotateX: prefersReduced ? 0 : rotateX,
        rotateY: prefersReduced ? 0 : rotateY,
        transformStyle: 'preserve-3d',
        boxShadow: hovered
          ? '0 24px 60px rgba(0, 12, 32, 0.65), 0 0 36px rgba(0, 229, 255, 0.24)'
          : undefined,
      }}
      className={`relative cursor-pointer transition-[border-color,box-shadow] duration-300 ${
        hovered ? '!border-[#00E5FF]/55' : ''
      } ${className}`}
    >
      {/* Smooth cursor-following specular reflection overlay (never blocks text) */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{
            background: glareBg,
            opacity: hovered ? 1 : 0,
            zIndex: 0,
          }}
        />
      )}

      {/* Tactile click burst ring */}
      {pulseCount > 0 && !prefersReduced && (
        <motion.div
          key={pulseCount}
          aria-hidden="true"
          initial={{ opacity: 0.55, scale: 0.96 }}
          animate={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute inset-0 rounded-[inherit] border-2 border-[#00E5FF]"
          style={{ zIndex: 20 }}
        />
      )}

      {children}
    </motion.div>
  );
}
