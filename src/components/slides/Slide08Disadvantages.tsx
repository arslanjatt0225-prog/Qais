import { motion } from 'framer-motion';
import { Eye, Ban, Ruler, Sun, Power, Banknote, Lightbulb } from 'lucide-react';
import { SlideShell } from '../SlideShell';
import { Tilt3DCard } from '../Tilt3DCard';
import { SLIDE_8 } from '../../data/slides';

const LIMIT_ICONS = [Eye, Ban, Ruler, Sun, Power, Banknote];

export function Slide08Disadvantages() {
  return (
    <SlideShell slideNumber={8} kicker={SLIDE_8.kicker} title={SLIDE_8.title}>
      <div className="flex h-full flex-col justify-between">
        {/* 2×3 Limitations Grid */}
        <div className="grid flex-1 grid-cols-2 grid-rows-3 gap-x-10 gap-y-7 py-2">
          {SLIDE_8.items.map((item, idx) => {
            const Icon = LIMIT_ICONS[idx];
            const delay = 0.16 + idx * 0.09;

            return (
              <Tilt3DCard
                key={item.id}
                maxTilt={5}
                hoverScale={1.022}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -24 : 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.52, delay, ease: [0.16, 1, 0.3, 1] }}
                className="glass-surface flex items-center gap-8 overflow-hidden rounded-[22px] px-9 py-6"
              >
                {/* Animated circular constraint indicator */}
                <div className="relative z-10 flex h-[106px] w-[106px] shrink-0 items-center justify-center">
                  <svg viewBox="0 0 110 110" className="absolute inset-0 h-full w-full" aria-hidden="true">
                    <circle
                      cx="55"
                      cy="55"
                      r="50"
                      fill="none"
                      stroke="rgba(0,229,255,0.16)"
                      strokeWidth="3"
                    />
                    <motion.circle
                      cx="55"
                      cy="55"
                      r="50"
                      fill="none"
                      stroke="#00E5FF"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeDasharray="314"
                      initial={{ strokeDashoffset: 314 }}
                      animate={{ strokeDashoffset: 110 }}
                      transition={{ duration: 0.9, delay: delay + 0.15, ease: [0.16, 1, 0.3, 1] }}
                      transform="rotate(-90 55 55)"
                    />
                  </svg>
                  <div className="flex h-[84px] w-[84px] items-center justify-center rounded-full bg-[#071426] shadow-inner">
                    <motion.div
                      animate={
                        idx === 0
                          ? { scale: [1, 1.09, 1] }
                          : idx === 1
                            ? { x: [0, 3, -3, 0] }
                            : idx === 2
                              ? { scale: [1, 0.92, 1] }
                              : idx === 3
                                ? { rotate: [0, 45, 0] }
                                : idx === 4
                                  ? { opacity: [1, 0.45, 1] }
                                  : { y: [0, -3, 0] }
                      }
                      transition={{
                        duration: idx === 3 ? 6 : 2.8,
                        delay: idx * 0.25,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    >
                      <Icon className="h-10 w-10 text-[#66D9FF]" strokeWidth={2.2} />
                    </motion.div>
                  </div>
                </div>

                {/* Exact Text Content */}
                <div className="relative z-10 min-w-0 flex-1">
                  <h2 className="font-display text-[31px] font-bold leading-tight text-white">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-[23px] leading-[1.42] text-[#A9C7E8]">
                    {item.description}
                  </p>
                </div>
              </Tilt3DCard>
            );
          })}
        </div>

        {/* Key Point Callout Banner */}
        <Tilt3DCard
          maxTilt={3}
          hoverScale={1.012}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.72, ease: [0.16, 1, 0.3, 1] }}
          className="glass-surface-strong mt-6 flex items-center gap-7 overflow-hidden rounded-[22px] px-10 py-6"
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#00E5FF]/8 to-transparent animate-scan-sweep" />
          <div className="relative z-10 flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-full border-2 border-white/80 bg-gradient-to-b from-[#00C8FF] to-[#168BFF] shadow-[0_0_24px_rgba(0,229,255,0.45)]">
            <Lightbulb className="h-10 w-10 text-white animate-led-soft" strokeWidth={2.2} />
          </div>
          <p className="relative z-10 text-[29px] font-medium leading-snug text-white">
            <strong className="font-bold text-[#00E5FF]">{SLIDE_8.keyPointLabel}</strong>{' '}
            {SLIDE_8.keyPointBody}
          </p>
        </Tilt3DCard>
      </div>
    </SlideShell>
  );
}
