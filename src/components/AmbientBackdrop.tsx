import { motion, useTransform } from 'framer-motion';
import { useCursorParallax } from './CursorSpotlight';

interface AmbientBackdropProps {
  variant?: 'hero' | 'content' | 'finale';
  accentShift?: 'cyan' | 'electric' | 'indigo' | 'teal';
}

const PARTICLES = [
  { x: '6%', y: '82%', size: 3.5, delay: 0, dur: 9.5, dx: 26, dy: -210, soft: false },
  { x: '15%', y: '90%', size: 2.5, delay: 1.6, dur: 11.5, dx: -18, dy: -240, soft: false },
  { x: '24%', y: '72%', size: 5, delay: 2.8, dur: 13, dx: 30, dy: -190, soft: true },
  { x: '33%', y: '86%', size: 3, delay: 0.9, dur: 10.2, dx: -20, dy: -220, soft: false },
  { x: '44%', y: '78%', size: 4, delay: 3.4, dur: 12.2, dx: 22, dy: -205, soft: true },
  { x: '53%', y: '92%', size: 2.5, delay: 1.1, dur: 10.8, dx: -24, dy: -250, soft: false },
  { x: '62%', y: '76%', size: 3.5, delay: 2.2, dur: 9.8, dx: 20, dy: -200, soft: false },
  { x: '71%', y: '88%', size: 5, delay: 4.0, dur: 13.5, dx: -28, dy: -230, soft: true },
  { x: '80%', y: '74%', size: 3, delay: 0.5, dur: 10.4, dx: -16, dy: -185, soft: false },
  { x: '89%', y: '86%', size: 3.5, delay: 3.1, dur: 9.2, dx: -22, dy: -195, soft: false },
  { x: '95%', y: '68%', size: 2.5, delay: 2.5, dur: 11.2, dx: -14, dy: -165, soft: false },
  { x: '11%', y: '44%', size: 2.5, delay: 1.9, dur: 12.6, dx: 24, dy: -140, soft: false },
  { x: '29%', y: '32%', size: 4, delay: 3.8, dur: 14, dx: 18, dy: -135, soft: true },
  { x: '58%', y: '26%', size: 2.5, delay: 0.8, dur: 11, dx: -18, dy: -120, soft: false },
  { x: '76%', y: '36%', size: 3, delay: 2.6, dur: 10.6, dx: -24, dy: -145, soft: false },
  { x: '48%', y: '18%', size: 4, delay: 4.4, dur: 13, dx: 16, dy: -105, soft: true },
  { x: '84%', y: '22%', size: 2, delay: 1.4, dur: 10.2, dx: -20, dy: -110, soft: false },
  { x: '19%', y: '20%', size: 2, delay: 3.3, dur: 11.8, dx: 22, dy: -125, soft: false },
];

const ACCENT_COLORS = {
  cyan: { primary: 'rgba(0,229,255,0.18)', secondary: 'rgba(22,139,255,0.14)' },
  electric: { primary: 'rgba(22,139,255,0.22)', secondary: 'rgba(0,229,255,0.12)' },
  indigo: { primary: 'rgba(56,120,255,0.20)', secondary: 'rgba(0,229,255,0.14)' },
  teal: { primary: 'rgba(0,214,230,0.18)', secondary: 'rgba(22,139,255,0.15)' },
};

export function AmbientBackdrop({
  variant = 'content',
  accentShift = 'cyan',
}: AmbientBackdropProps) {
  const isHero = variant === 'hero';
  const isFinale = variant === 'finale';
  const palette = ACCENT_COLORS[accentShift];
  const { smoothNormX, smoothNormY } = useCursorParallax();

  const orb1X = useTransform(smoothNormX, [-1, 1], [-30, 30]);
  const orb1Y = useTransform(smoothNormY, [-1, 1], [-22, 22]);
  const orb2X = useTransform(smoothNormX, [-1, 1], [22, -22]);
  const orb2Y = useTransform(smoothNormY, [-1, 1], [18, -18]);
  const gridX = useTransform(smoothNormX, [-1, 1], [-10, 10]);
  const gridY = useTransform(smoothNormY, [-1, 1], [-8, 8]);
  const rayX = useTransform(smoothNormX, [-1, 1], [-16, 16]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#071426]">
      {/* Deep Navy / Dark Blue base gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: isHero
            ? `radial-gradient(ellipse 70% 76% at 75% 32%, ${palette.primary} 0%, rgba(11,31,56,0.92) 52%, #071426 100%)`
            : isFinale
              ? `radial-gradient(ellipse 68% 78% at 73% 48%, ${palette.primary} 0%, rgba(11,31,56,0.90) 56%, #071426 100%)`
              : `radial-gradient(ellipse 78% 66% at 82% 8%, ${palette.secondary} 0%, rgba(11,31,56,0.88) 54%, #071426 100%)`,
        }}
      />

      {/* Slowly drifting ambient cyan glow orb 1 with cursor parallax */}
      <motion.div className="absolute inset-0" style={{ x: orb1X, y: orb1Y }}>
        <motion.div
          className="absolute rounded-full"
          style={{
            width: isHero || isFinale ? 880 : 680,
            height: isHero || isFinale ? 880 : 680,
            left: isHero ? '48%' : isFinale ? '48%' : '-12%',
            top: isHero ? '-22%' : isFinale ? '4%' : '52%',
            background: `radial-gradient(circle, ${palette.primary} 0%, rgba(22,139,255,0.06) 46%, transparent 72%)`,
          }}
          animate={{
            scale: [1, 1.09, 1],
            x: [0, 24, 0],
            y: [0, -16, 0],
            opacity: [0.6, 0.95, 0.6],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </motion.div>

      {/* Secondary drifting counterbalance glow orb with opposing parallax */}
      <motion.div className="absolute inset-0" style={{ x: orb2X, y: orb2Y }}>
        <motion.div
          className="absolute rounded-full"
          style={{
            width: 540,
            height: 540,
            right: isHero || isFinale ? '58%' : '-6%',
            bottom: isHero || isFinale ? '-18%' : '-12%',
            background:
              'radial-gradient(circle, rgba(22,139,255,0.16) 0%, rgba(0,229,255,0.04) 50%, transparent 74%)',
          }}
          animate={{
            scale: [1, 1.12, 1],
            x: [0, -28, 0],
            y: [0, 18, 0],
            opacity: [0.45, 0.78, 0.45],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </motion.div>

      {/* Slowly sweeping atmospheric light ray for hero & finale */}
      {(isHero || isFinale) && (
        <motion.div className="absolute inset-0" style={{ x: rayX }}>
          <motion.div
            className="absolute -inset-y-40 -left-1/4 w-[48%] opacity-20"
            style={{
              background:
                'linear-gradient(105deg, transparent 0%, rgba(0,229,255,0.18) 45%, rgba(22,139,255,0.08) 58%, transparent 100%)',
            }}
            animate={{ x: ['-20%', '220%'] }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      )}

      {/* Subtle architectural dot matrix & hairline grid with gentle depth shift */}
      <motion.div
        className="absolute -inset-6 grid-dots opacity-45"
        style={{ x: gridX, y: gridY }}
      />
      {variant === 'content' && (
        <motion.div
          className="absolute -inset-6 grid-lines opacity-35"
          style={{ x: gridX, y: gridY }}
        />
      )}

      {/* Sweeping optical scanline across top edge */}
      <div className="absolute inset-x-0 top-0 h-[2px] overflow-hidden bg-white/5">
        <motion.div
          className="h-full w-1/2"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(22,139,255,0.6) 35%, rgba(0,229,255,0.95) 50%, rgba(22,139,255,0.6) 65%, transparent 100%)',
          }}
          animate={{ x: ['-60%', '260%'] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Multi-depth floating photon particles */}
      {PARTICLES.map((p, idx) => (
        <span
          key={idx}
          className="absolute rounded-full bg-[#00E5FF]"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            opacity: 0,
            filter: p.soft ? 'blur(1.2px)' : undefined,
            boxShadow: p.soft
              ? '0 0 18px rgba(0, 229, 255, 0.7)'
              : '0 0 10px rgba(0, 229, 255, 0.9)',
            animation: `floatParticle ${p.dur}s ease-in-out ${p.delay}s infinite`,
            // @ts-expect-error CSS custom properties
            '--dx': `${p.dx}px`,
            '--dy': `${p.dy}px`,
          }}
        />
      ))}

      {/* Gentle optical vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 92% 92% at 50% 50%, transparent 56%, rgba(3,9,18,0.6) 100%)',
        }}
      />
    </div>
  );
}
