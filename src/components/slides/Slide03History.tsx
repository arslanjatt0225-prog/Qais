import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { User } from 'lucide-react';
import { SlideShell } from '../SlideShell';
import { Tilt3DCard } from '../Tilt3DCard';
import { InteractiveOrb } from '../InteractiveOrb';
import { SLIDE_3 } from '../../data/slides';

export function Slide03History() {
  const [activeIdx, setActiveIdx] = useState(5);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const t = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % SLIDE_3.milestones.length);
    }, 1700);
    return () => window.clearInterval(t);
  }, [isPaused]);

  return (
    <SlideShell slideNumber={3} kicker={SLIDE_3.kicker} title={SLIDE_3.title} accentShift="electric">
      <div className="grid h-full grid-cols-12 gap-12 items-stretch">
        {/* Left Pioneer Card: Prof. Harald Haas */}
        <Tilt3DCard
          maxTilt={5.5}
          hoverScale={1.018}
          initial={{ opacity: 0, x: -36, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="glass-surface-strong col-span-4 flex flex-col items-center justify-center overflow-hidden rounded-[28px] px-11 py-12 text-center"
        >
          {/* Ambient radial glow behind avatar */}
          <div className="pointer-events-none absolute top-[95px] h-[280px] w-[280px] rounded-full bg-[#00E5FF]/15 blur-3xl" />

          <div className="relative z-10 mb-10 flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
              className="pointer-events-none absolute h-[214px] w-[214px] rounded-full border border-dashed border-[#00E5FF]/40"
            />
            <InteractiveOrb ariaLabel={SLIDE_3.pioneer.name} proximityRadius={340} className="rounded-full">
              <motion.div
                initial={{ scale: 0.65, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="glow-orb-cyan relative flex h-[176px] w-[176px] items-center justify-center rounded-full border-[4px] border-white/90 bg-gradient-to-b from-[#5BE6FF] to-[#168BFF]"
              >
                <User className="h-[92px] w-[92px] fill-[#071426] stroke-[#071426]" strokeWidth={1.6} />
              </motion.div>
            </InteractiveOrb>
          </div>

          <div className="relative z-10 font-mono-tabular text-[19px] font-semibold tracking-[0.26em] text-[#00E5FF]">
            {SLIDE_3.pioneer.label}
          </div>

          <h2 className="relative z-10 mt-4 font-display text-[44px] font-bold leading-tight text-white">
            {SLIDE_3.pioneer.name}
          </h2>

          <div className="relative z-10 mt-2 text-[25px] font-medium text-[#74CAFF]">
            {SLIDE_3.pioneer.affiliation}
          </div>

          <div className="relative z-10 my-7 h-px w-24 bg-gradient-to-r from-transparent via-[#00E5FF]/60 to-transparent" />

          <p className="relative z-10 text-[25px] leading-[1.52] text-white/90">
            {SLIDE_3.pioneer.bio}
          </p>
        </Tilt3DCard>

        {/* Right Animated Horizontal Timeline */}
        <div className="col-span-8 relative flex flex-col justify-center">
          <div className="relative h-[540px] w-full">
            {/* Horizontal glowing axis line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.05, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: 'left center' }}
              className="absolute inset-x-0 top-1/2 h-[6px] -translate-y-1/2 rounded-full bg-gradient-to-r from-[#168BFF] via-[#00E5FF] to-[#168BFF] shadow-[0_0_22px_rgba(0,229,255,0.65)]"
            />

            {/* Animated pulse traveling left -> right along timeline */}
            <motion.div
              className="absolute top-1/2 h-[14px] w-[14px] -translate-y-1/2 rounded-full bg-white shadow-[0_0_24px_#00E5FF]"
              initial={{ left: '2%', opacity: 0 }}
              animate={{ left: ['2%', '95%'], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 3.4, delay: 1.2, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* 6 Milestone Nodes */}
            <div className="relative grid h-full grid-cols-6">
              {SLIDE_3.milestones.map((m, idx) => {
                const isTop = m.position === 'top';
                const delay = 0.45 + idx * 0.16;

                return (
                  <div
                    key={m.year}
                    data-interactive="true"
                    onMouseEnter={() => {
                      setIsPaused(true);
                      setActiveIdx(idx);
                    }}
                    onMouseLeave={() => setIsPaused(false)}
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsPaused(true);
                      setActiveIdx(idx);
                    }}
                    className="group relative flex h-full cursor-pointer flex-col items-center"
                  >
                    {/* Top Card */}
                    {isTop && (
                      <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={{
                          opacity: 1,
                          y: activeIdx === idx ? -8 : 0,
                          scale: activeIdx === idx ? 1.06 : 1,
                        }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className={`absolute bottom-[calc(50%+68px)] flex w-[238px] flex-col items-center rounded-2xl px-3 py-3 text-center transition-colors duration-300 ${
                          activeIdx === idx ? 'bg-[#00E5FF]/10 shadow-[0_0_24px_rgba(0,229,255,0.18)]' : ''
                        }`}
                      >
                        <div className="font-mono-tabular text-[38px] font-bold text-[#00E5FF]">
                          {m.year}
                        </div>
                        <p className="mt-2.5 text-[21px] leading-[1.36] text-white/92">
                          {m.text}
                        </p>
                      </motion.div>
                    )}

                    {/* Vertical Stem */}
                    <motion.div
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ duration: 0.35, delay, ease: [0.16, 1, 0.3, 1] }}
                      style={{
                        transformOrigin: isTop ? 'bottom center' : 'top center',
                      }}
                      className={`absolute left-1/2 w-[2px] -translate-x-1/2 transition-colors ${
                        activeIdx === idx ? 'bg-[#00E5FF]' : 'bg-[#00E5FF]/55'
                      } ${
                        isTop ? 'bottom-[calc(50%+26px)] h-[42px]' : 'top-[calc(50%+26px)] h-[42px]'
                      }`}
                    />

                    {/* Node Circle on Axis */}
                    <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center">
                      {(m.highlight || activeIdx === idx) && (
                        <div className="pointer-events-none absolute h-[76px] w-[76px] rounded-full border-2 border-[#00E5FF]/60 animate-pulse-ring" />
                      )}
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: activeIdx === idx ? 1.24 : 1 }}
                        whileHover={{ scale: 1.3 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className={`flex h-[56px] w-[56px] items-center justify-center rounded-full border-[5px] transition-all duration-300 ${
                          m.highlight || activeIdx === idx
                            ? 'border-white bg-gradient-to-b from-[#00E5FF] to-[#168BFF] shadow-[0_0_32px_rgba(0,229,255,0.85)]'
                            : 'border-[#00E5FF] bg-[#071426] shadow-[0_0_18px_rgba(0,229,255,0.45)] group-hover:shadow-[0_0_28px_rgba(0,229,255,0.8)]'
                        }`}
                      >
                        {!(m.highlight || activeIdx === idx) && (
                          <div className="h-[14px] w-[14px] rounded-full bg-[#168BFF]" />
                        )}
                      </motion.div>
                    </div>

                    {/* Bottom Card */}
                    {!isTop && (
                      <motion.div
                        initial={{ opacity: 0, y: -24 }}
                        animate={{
                          opacity: 1,
                          y: activeIdx === idx ? 8 : 0,
                          scale: activeIdx === idx ? 1.06 : 1,
                        }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className={`absolute top-[calc(50%+68px)] flex w-[238px] flex-col items-center rounded-2xl px-3 py-3 text-center transition-colors duration-300 ${
                          activeIdx === idx ? 'bg-[#00E5FF]/10 shadow-[0_0_24px_rgba(0,229,255,0.18)]' : ''
                        }`}
                      >
                        <div
                          className={`font-mono-tabular text-[38px] font-bold ${
                            m.highlight ? 'text-[#00E5FF] glow-text-cyan' : 'text-[#00E5FF]'
                          }`}
                        >
                          {m.year}
                        </div>
                        <p className="mt-2.5 text-[21px] leading-[1.36] text-white/92">
                          {m.text}
                        </p>
                      </motion.div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
