import { motion } from 'framer-motion';
import { Zap, Shield, Leaf, Wifi } from 'lucide-react';
import { SlideShell } from '../SlideShell';
import { Tilt3DCard } from '../Tilt3DCard';
import { InteractiveOrb } from '../InteractiveOrb';
import { SLIDE_7 } from '../../data/slides';

const ADV_ICONS = [Zap, Shield, Leaf, Wifi];

export function Slide07Advantages() {
  return (
    <SlideShell slideNumber={7} kicker={SLIDE_7.kicker} title={SLIDE_7.title} accentShift="teal">
      <div className="grid h-full grid-cols-4 gap-8 items-stretch py-6">
        {SLIDE_7.cards.map((card, idx) => {
          const Icon = ADV_ICONS[idx];
          const delay = 0.18 + idx * 0.13;

          return (
            <Tilt3DCard
              key={card.id}
              maxTilt={6.5}
              hoverScale={1.03}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
              className="glass-surface group flex flex-col items-center justify-between overflow-hidden rounded-[28px] px-8 py-12 text-center"
            >
              {/* Soft overhead ambient beam */}
              <motion.div
                className="pointer-events-none absolute -top-10 left-1/2 h-48 w-[140%] -translate-x-1/2"
                style={{
                  background:
                    'radial-gradient(ellipse 50% 60% at 50% 0%, rgba(0,229,255,0.22) 0%, transparent 75%)',
                }}
                animate={{ opacity: [0.4, 0.85, 0.4] }}
                transition={{ duration: 3.4, delay: idx * 0.5, repeat: Infinity, ease: 'easeInOut' }}
              />

              {/* Animated Icon Halo */}
              <div className="relative z-10 mt-4 flex items-center justify-center">
                <div
                  className="pointer-events-none absolute h-[160px] w-[160px] rounded-full border border-[#00E5FF]/25 animate-pulse-ring"
                  style={{ animationDelay: `${idx * 0.55}s` }}
                />
                <InteractiveOrb ariaLabel={card.title} proximityRadius={300} spinOnClick className="rounded-full">
                  <motion.div
                    initial={{ scale: 0.6, rotate: -10 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.55, delay: delay + 0.12, ease: [0.16, 1, 0.3, 1] }}
                    className="relative flex h-[142px] w-[142px] items-center justify-center rounded-full border-[3px] border-white/80 bg-gradient-to-b from-[#00C8FF] to-[#1262C4] shadow-[0_0_36px_rgba(0,229,255,0.4)]"
                  >
                    <motion.div
                      animate={
                        idx === 0
                          ? { scale: [1, 1.14, 1] }
                          : idx === 1
                            ? { y: [0, -4, 0] }
                            : idx === 2
                              ? { rotate: [0, 6, -4, 0] }
                              : { scale: [1, 1.08, 1] }
                      }
                      transition={{
                        duration: 2.8,
                        delay: idx * 0.35,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    >
                      <Icon className="h-[66px] w-[66px] text-white" strokeWidth={2.2} />
                    </motion.div>
                  </motion.div>
                </InteractiveOrb>
              </div>

              {/* Card Title + Highlight + Description */}
              <div className="relative z-10 flex flex-col items-center">
                <h2 className="mt-8 font-display text-[36px] font-bold leading-tight text-white">
                  {card.title}
                </h2>

                <div className="mt-5 w-full rounded-[14px] border border-[#00E5FF]/25 bg-[#071426]/85 px-4 py-3.5 text-[22px] font-bold text-[#00E5FF]">
                  {card.highlight}
                </div>

                <p className="mt-6 text-[23px] leading-[1.5] text-[#B3CEF0]">
                  {card.description}
                </p>
              </div>

              {/* Subtle bottom luminous rule */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, delay: delay + 0.25 }}
                className="relative z-10 mt-6 h-[2px] w-20 rounded-full bg-gradient-to-r from-transparent via-[#00E5FF] to-transparent transition-all duration-300 group-hover:w-32"
              />
            </Tilt3DCard>
          );
        })}
      </div>
    </SlideShell>
  );
}
