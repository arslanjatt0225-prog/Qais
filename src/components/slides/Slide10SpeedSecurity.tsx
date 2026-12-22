import { useState } from 'react';
import { motion } from 'framer-motion';
import { Gauge, Shield, Check } from 'lucide-react';
import { SlideShell } from '../SlideShell';
import { CountUp } from '../CountUp';
import { Tilt3DCard } from '../Tilt3DCard';
import { InteractiveOrb } from '../InteractiveOrb';
import { SLIDE_10 } from '../../data/slides';

export function Slide10SpeedSecurity() {
  const [activeStat, setActiveStat] = useState<number | null>(null);
  return (
    <SlideShell slideNumber={10} kicker={SLIDE_10.kicker} title={SLIDE_10.title}>
      <div className="grid h-full grid-cols-12 gap-12 items-stretch">
        {/* Left Column: Animated Speed Statistics */}
        <div className="col-span-6 flex flex-col justify-between py-2">
          {/* Speed Section Header */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="flex items-center gap-6"
          >
            <div className="flex h-[96px] w-[96px] shrink-0 items-center justify-center rounded-full border-2 border-white/80 bg-gradient-to-b from-[#00C8FF] to-[#168BFF] shadow-[0_0_28px_rgba(0,229,255,0.45)]">
              <Gauge className="h-12 w-12 text-white" strokeWidth={2.2} />
            </div>
            <h2 className="font-display text-[44px] font-bold text-white">
              {SLIDE_10.speedTitle}
            </h2>
          </motion.div>

          {/* 3 Kinetic Stat Rows */}
          <div className="flex flex-col gap-9 my-4">
            {SLIDE_10.stats.map((stat, idx) => {
              const delay = 0.25 + idx * 0.16;
              const isSelected = activeStat === idx;
              return (
                <motion.div
                  key={stat.id}
                  data-interactive="true"
                  onMouseEnter={() => setActiveStat(idx)}
                  onMouseLeave={() => setActiveStat(null)}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveStat(isSelected ? null : idx);
                  }}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: isSelected ? 6 : 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className={`flex cursor-pointer flex-col gap-3 rounded-2xl border px-4 py-3 -mx-4 transition-all duration-300 ${
                    isSelected
                      ? 'border-[#00E5FF]/50 bg-[#00E5FF]/[0.07] shadow-[0_0_28px_rgba(0,229,255,0.2)]'
                      : 'border-transparent hover:bg-white/[0.03]'
                  }`}
                >
                  <div className="grid grid-cols-12 items-center gap-6">
                    <div className="col-span-6 flex items-baseline gap-2.5 whitespace-nowrap">
                      <CountUp
                        prefix={stat.prefix}
                        target={stat.value}
                        decimals={stat.decimals}
                        delay={300 + idx * 180}
                        duration={1250}
                        className="text-[72px] font-bold leading-none tracking-[-0.03em] text-[#00E5FF] glow-text-cyan"
                      />
                      <span className="font-display text-[36px] font-bold text-[#66D9FF]">
                        {stat.unit}
                      </span>
                    </div>
                    <p className="col-span-6 text-[25px] leading-[1.36] text-white/92">
                      {stat.description}
                    </p>
                  </div>

                  {/* Subtle animated speed bar with racing photon trail */}
                  <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: stat.barPercent / 100 }}
                      transition={{ duration: 1.15, delay: delay + 0.15, ease: [0.16, 1, 0.3, 1] }}
                      style={{
                        transformOrigin: 'left center',
                        boxShadow: isSelected
                          ? '0 0 26px rgba(0,229,255,1)'
                          : '0 0 16px rgba(0,229,255,0.75)',
                      }}
                      className="relative h-full w-full overflow-hidden rounded-full bg-gradient-to-r from-[#168BFF] via-[#00E5FF] to-white"
                    >
                      <motion.div
                        className="absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/90 to-transparent"
                        animate={{ x: ['-120%', '500%'] }}
                        transition={{
                          duration: isSelected ? 1.1 : 2.2 + idx * 0.6,
                          delay: isSelected ? 0 : 1.3 + idx * 0.3,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      />
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Movie Download Callout */}
          <Tilt3DCard
            maxTilt={3.5}
            hoverScale={1.018}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.8 }}
            className="glass-surface overflow-hidden rounded-[20px] px-9 py-6"
          >
            <p className="relative z-10 text-[26px] font-medium italic leading-snug text-[#B8EAFF]">
              {SLIDE_10.speedNote}
            </p>
          </Tilt3DCard>
        </div>

        {/* Right Column: Security Vault Card */}
        <Tilt3DCard
          maxTilt={4.5}
          hoverScale={1.015}
          initial={{ opacity: 0, x: 30, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="glass-surface-strong col-span-6 flex flex-col justify-between overflow-hidden rounded-[30px] px-12 py-12"
        >
          {/* Ambient 3D holographic shield glow */}
          <img
            src="/src/assets/images/lifi_security_shield_3d_1797957691410.jpg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.16] mix-blend-screen"
          />
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#00E5FF]/15 blur-3xl" />

          {/* Header */}
          <div className="relative z-10 flex items-center gap-6">
            <div className="relative flex h-[112px] w-[112px] shrink-0 items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                className="absolute h-[126px] w-[126px] rounded-full border border-dashed border-[#00E5FF]/45"
              />
              <div className="pointer-events-none absolute h-[106px] w-[106px] rounded-full border border-[#00E5FF]/45 animate-pulse-ring" />
              <InteractiveOrb ariaLabel="Li-Fi Security Shield" proximityRadius={320} className="rounded-full">
                <div className="glow-orb-cyan flex h-[106px] w-[106px] items-center justify-center rounded-full border-2 border-white bg-gradient-to-b from-[#66E9FF] to-[#168BFF]">
                  <Shield className="h-[52px] w-[52px] fill-[#071426] stroke-[#071426]" strokeWidth={1.8} />
                </div>
              </InteractiveOrb>
            </div>
            <h2 className="font-display text-[46px] font-bold text-white">
              {SLIDE_10.securityTitle}
            </h2>
          </div>

          {/* 4 Security Checkmarks */}
          <div className="relative z-10 my-6 flex flex-col gap-7">
            {SLIDE_10.securityPoints.map((point, idx) => (
              <motion.div
                key={point}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.42 + idx * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex items-center gap-6"
              >
                <div className="flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-full bg-[#00E5FF] text-[#071426] shadow-[0_0_20px_rgba(0,229,255,0.5)]">
                  <Check className="h-8 w-8" strokeWidth={3.2} />
                </div>
                <span className="text-[28px] leading-snug text-white/95">
                  {point}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Footer Accent Line */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.95 }}
            className="relative z-10 border-t border-white/15 pt-7"
          >
            <p className="text-[28px] font-semibold italic text-[#00E5FF]">
              {SLIDE_10.securityFooter}
            </p>
          </motion.div>
        </Tilt3DCard>
      </div>
    </SlideShell>
  );
}
