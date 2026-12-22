import { motion, useTransform } from 'framer-motion';
import {
  Hospital,
  School,
  Building2,
  Plane,
  Home,
  Waves,
  Factory,
  ShieldAlert,
  Atom,
} from 'lucide-react';
import { SlideShell } from '../SlideShell';
import { Tilt3DCard } from '../Tilt3DCard';
import { useCursorParallax } from '../CursorSpotlight';
import { SLIDE_9 } from '../../data/slides';

const APP_ICONS = [Hospital, School, Building2, Plane, Home];
const ALSO_ICONS = [Waves, Factory, ShieldAlert, Atom];

export function Slide09Applications() {
  const { smoothNormX, smoothNormY } = useCursorParallax();
  const bgX = useTransform(smoothNormX, [-1, 1], [-14, 14]);
  const bgY = useTransform(smoothNormY, [-1, 1], [-10, 10]);

  return (
    <SlideShell slideNumber={9} kicker={SLIDE_9.kicker} title={SLIDE_9.title}>
      <motion.img
        src="/src/assets/images/lifi_applications_3d_1797957691025.jpg"
        alt=""
        aria-hidden="true"
        style={{ x: bgX, y: bgY }}
        className="pointer-events-none absolute -inset-x-28 -top-16 -bottom-16 h-[calc(100%+128px)] w-[calc(100%+224px)] object-cover opacity-[0.16] mix-blend-screen"
      />
      <div className="relative z-10 flex h-full flex-col justify-between">
        {/* 5 Primary Real-World Application Cards */}
        <div className="grid flex-1 grid-cols-5 gap-6 items-stretch py-6">
          {SLIDE_9.cards.map((card, idx) => {
            const Icon = APP_ICONS[idx];
            const delay = 0.16 + idx * 0.1;

            return (
              <Tilt3DCard
                key={card.id}
                maxTilt={6.5}
                hoverScale={1.032}
                initial={{ opacity: 0, y: 36, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
                className="glass-surface group flex flex-col items-center justify-between overflow-hidden rounded-[26px] px-6 py-12 text-center"
              >
                {/* Pulsing overhead Li-Fi ceiling beam (brightens on hover) */}
                <motion.div
                  className="pointer-events-none absolute -top-2 left-1/2 h-[220px] w-[280px] -translate-x-1/2 transition-opacity duration-300 group-hover:!opacity-100"
                  style={{
                    background:
                      'conic-gradient(from 150deg at 50% 0%, transparent 0deg, rgba(0,229,255,0.28) 30deg, transparent 60deg)',
                  }}
                  animate={{ opacity: [0.35, 0.78, 0.35] }}
                  transition={{
                    duration: 3.6,
                    delay: idx * 0.45,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />

                {/* Floating ambient icon container */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    duration: 4 + idx * 0.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="relative z-10 mt-4 flex h-[138px] w-[138px] items-center justify-center rounded-full border-[3px] border-white/80 bg-gradient-to-b from-[#00C8FF] to-[#1262C4] shadow-[0_0_32px_rgba(0,229,255,0.36)] transition-shadow group-hover:shadow-[0_0_48px_rgba(0,229,255,0.7)]"
                >
                  <Icon className="h-[64px] w-[64px] text-white" strokeWidth={2} />
                </motion.div>

                <div className="relative z-10 mt-6 flex flex-1 flex-col items-center justify-center">
                  <h2 className="font-display text-[33px] font-bold leading-tight text-white">
                    {card.title}
                  </h2>
                  <p className="mt-4 text-[22px] leading-[1.46] text-[#B3CEF0]">
                    {card.description}
                  </p>
                </div>

                {/* Subtle bottom highlight rule */}
                <div className="relative z-10 mt-6 h-[2px] w-16 rounded-full bg-[#00E5FF]/45 transition-all duration-300 group-hover:w-28 group-hover:bg-[#00E5FF]" />
              </Tilt3DCard>
            );
          })}
        </div>

        {/* Bottom Row: Also used in */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.68, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 flex items-center gap-6"
        >
          <span className="shrink-0 font-display text-[28px] font-bold text-white">
            {SLIDE_9.alsoLabel}
          </span>

          <div className="grid flex-1 grid-cols-4 gap-5">
            {SLIDE_9.alsoItems.map((label, idx) => {
              const Icon = ALSO_ICONS[idx];
              return (
                <Tilt3DCard
                  key={label}
                  maxTilt={4}
                  hoverScale={1.03}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.78 + idx * 0.08 }}
                  className="glass-surface flex items-center justify-center gap-4 overflow-hidden rounded-[18px] px-6 py-5"
                >
                  <Icon className="relative z-10 h-6 w-6 shrink-0 text-[#00E5FF]" strokeWidth={2.2} />
                  <span className="relative z-10 font-display text-[24px] font-semibold text-[#DCEBFF] whitespace-nowrap">
                    {label}
                  </span>
                </Tilt3DCard>
              );
            })}
          </div>
        </motion.div>
      </div>
    </SlideShell>
  );
}
