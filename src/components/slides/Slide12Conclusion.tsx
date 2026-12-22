import { useState } from 'react';
import { motion, useTransform } from 'framer-motion';
import { Check, HelpCircle } from 'lucide-react';
import { AmbientBackdrop } from '../AmbientBackdrop';
import { Tilt3DCard } from '../Tilt3DCard';
import { InteractiveOrb } from '../InteractiveOrb';
import { useCursorParallax } from '../CursorSpotlight';
import { SLIDE_12 } from '../../data/slides';

export function Slide12Conclusion() {
  const [orbBoost, setOrbBoost] = useState(0);
  const { smoothNormX, smoothNormY } = useCursorParallax();
  const bgX = useTransform(smoothNormX, [-1, 1], [-16, 16]);
  const bgY = useTransform(smoothNormY, [-1, 1], [-12, 12]);

  return (
    <div className="relative h-full w-full overflow-hidden">
      <AmbientBackdrop variant="finale" />
      <motion.img
        src="/src/assets/images/lifi_hero_3d_bulb_1797957691465.jpg"
        alt=""
        aria-hidden="true"
        style={{ x: bgX, y: bgY }}
        animate={{ opacity: 0.22 + orbBoost * 0.16, scale: 1.04 }}
        transition={{ duration: 0.4 }}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover mix-blend-screen"
      />

      {/* Subtle radiating light rays behind Thank You emblem */}
      <svg
        viewBox="0 0 1920 1080"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="finaleAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.3" />
            <stop offset="55%" stopColor="#168BFF" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#071426" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="1440" cy="540" r="460" fill="url(#finaleAura)" />
      </svg>

      <div className="relative z-10 grid h-full w-full grid-cols-12 items-center gap-12 px-24">
        {/* Left Column: Conclusion Key Takeaways */}
        <div className="col-span-6 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mb-4 flex items-center gap-4"
          >
            <span className="h-[2px] w-12 bg-gradient-to-r from-[#00E5FF] to-[#168BFF]" />
            <span className="font-mono-tabular text-[22px] font-semibold tracking-[0.26em] text-[#00E5FF]">
              {SLIDE_12.kicker}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mb-11 font-display text-[78px] font-bold leading-none tracking-[-0.025em] text-white"
          >
            {SLIDE_12.title}
          </motion.h1>

          <div className="flex flex-col gap-5">
            {SLIDE_12.takeaways.map((item, idx) => (
              <Tilt3DCard
                key={item}
                maxTilt={3.5}
                hoverScale={1.02}
                initial={{ opacity: 0, x: -28 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.25 + idx * 0.11,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="glass-surface flex items-center gap-6 overflow-hidden rounded-[18px] px-8 py-6"
              >
                <div className="relative z-10 flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-[#00E5FF] text-[#071426] shadow-[0_0_18px_rgba(0,229,255,0.5)]">
                  <Check className="h-7 w-7" strokeWidth={3.2} />
                </div>
                <span className="relative z-10 font-display text-[29px] font-medium text-white">
                  {item}
                </span>
              </Tilt3DCard>
            ))}
          </div>
        </div>

        {/* Right Column: Cinematic Thank You & Q&A Orb */}
        <div className="col-span-6 flex flex-col items-center justify-center text-center">
          <motion.h2
            initial={{ opacity: 0, y: -24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[112px] font-bold leading-none tracking-[-0.03em] text-white glow-text-cyan"
          >
            {SLIDE_12.thankYou}
          </motion.h2>

          {/* Animated Glowing Question Orb */}
          <div className="relative my-14 flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
              className="absolute h-[310px] w-[310px] rounded-full border border-dashed border-[#00E5FF]/35"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
              className="absolute h-[274px] w-[274px] rounded-full border border-[#168BFF]/45"
              style={{ borderTopColor: '#00E5FF', borderLeftColor: 'transparent' }}
            />
            <div className="h-[250px] w-[250px] rounded-full border border-[#00E5FF]/40 animate-pulse-ring" />
            <div className="absolute h-[250px] w-[250px] rounded-full border border-[#168BFF]/50 animate-pulse-ring-delayed" />

            <InteractiveOrb
              ariaLabel="Interactive Questions orb"
              proximityRadius={500}
              onProximityChange={setOrbBoost}
              className="rounded-full"
            >
              <motion.div
                initial={{ scale: 0.45, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.75, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="glow-orb-cyan animate-float-slow relative flex h-[228px] w-[228px] items-center justify-center rounded-full border-[6px] border-white bg-gradient-to-b from-[#66E9FF] via-[#27B8FF] to-[#168BFF]"
                style={{
                  boxShadow: `0 0 ${45 + orbBoost * 55}px rgba(0,229,255,${0.5 + orbBoost * 0.4})`,
                }}
              >
                <HelpCircle className="h-[118px] w-[118px] text-[#071426]" strokeWidth={2.5} />
              </motion.div>
            </InteractiveOrb>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[56px] font-bold tracking-[-0.015em] text-[#4FC3FF]"
          >
            {SLIDE_12.questions}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
