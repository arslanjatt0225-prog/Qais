import { useState } from 'react';
import { motion, useTransform } from 'framer-motion';
import { Laptop, Smartphone, Tablet, Lightbulb, Users } from 'lucide-react';
import { AmbientBackdrop } from '../AmbientBackdrop';
import { Tilt3DCard } from '../Tilt3DCard';
import { InteractiveOrb } from '../InteractiveOrb';
import { useCursorParallax } from '../CursorSpotlight';
import { SLIDE_1 } from '../../data/slides';

const BEAM_PULSES = [
  { x1: 1444, x2: 1154, delay: 0, duration: 2.8 },
  { x1: 1444, x2: 1299, delay: 0.7, duration: 2.4 },
  { x1: 1444, x2: 1444, delay: 0.35, duration: 2.2 },
  { x1: 1444, x2: 1589, delay: 1.1, duration: 2.5 },
  { x1: 1444, x2: 1734, delay: 0.9, duration: 2.9 },
];

export function Slide01Title() {
  const [bulbProximity, setBulbProximity] = useState(0);
  const { smoothNormX, smoothNormY } = useCursorParallax();
  const bgX = useTransform(smoothNormX, [-1, 1], [-18, 18]);
  const bgY = useTransform(smoothNormY, [-1, 1], [-12, 12]);
  const coneX = useTransform(smoothNormX, [-1, 1], [-10, 10]);

  return (
    <div className="relative h-full w-full overflow-hidden">
      <AmbientBackdrop variant="hero" />

      {/* Subtle 3D Crystal LED Bulb Artwork integrated beneath live beam effects */}
      <motion.img
        src="/src/assets/images/lifi_hero_3d_bulb_1797957691465.jpg"
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: 0.42 + bulbProximity * 0.22, scale: 1.03 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        style={{ x: bgX, y: bgY }}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover mix-blend-screen"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(7,20,38,0.92) 0%, rgba(7,20,38,0.68) 48%, rgba(7,20,38,0.22) 100%)',
        }}
      />

      {/* Sweeping volumetric light cone SVG behind right emblem (reacts to LED cursor proximity) */}
      <motion.svg
        viewBox="0 0 1920 1080"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
        style={{ x: coneX }}
      >
        <defs>
          <linearGradient id="heroConeGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity={0.42 + bulbProximity * 0.28} />
            <stop offset="40%" stopColor="#168BFF" stopOpacity={0.22 + bulbProximity * 0.16} />
            <stop offset="100%" stopColor="#168BFF" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id="heroConeOuter" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity={0.18 + bulbProximity * 0.14} />
            <stop offset="100%" stopColor="#071426" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="floorGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity={0.25 + bulbProximity * 0.22} />
            <stop offset="60%" stopColor="#168BFF" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#071426" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Outer soft atmospheric cone */}
        <motion.polygon
          points="1444,270 994,1080 1894,1080"
          fill="url(#heroConeOuter)"
          initial={{ opacity: 0, scaleY: 0.7 }}
          animate={{ opacity: 1, scaleY: 1 }}
          transition={{ duration: 1.1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: '1444px 270px' }}
        />

        {/* Primary sharp Li-Fi beam cone */}
        <motion.polygon
          points="1444,295 1104,1080 1784,1080"
          fill="url(#heroConeGrad)"
          className="animate-beam-shimmer"
          initial={{ opacity: 0, scaleY: 0.6 }}
          animate={{ opacity: 1, scaleY: 1 }}
          transition={{ duration: 0.95, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: '1444px 295px' }}
        />

        {/* Animated dashed optical carrier rays */}
        {BEAM_PULSES.map((ray, i) => (
          <motion.line
            key={i}
            x1={ray.x1}
            y1={325}
            x2={ray.x2}
            y2={1080}
            stroke={i === 2 ? '#00E5FF' : '#58C4FF'}
            strokeWidth={i === 2 ? 2.5 : 1.75}
            strokeDasharray="12 16"
            strokeOpacity={i === 2 ? 0.65 : 0.4}
            className="animate-dash-flow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.6 + i * 0.08 }}
          />
        ))}

        {/* Traveling photon packets down the rays */}
        {BEAM_PULSES.map((ray, i) => (
          <motion.circle
            key={`photon-${i}`}
            r={i === 2 ? 5.5 : 4}
            fill="#00E5FF"
            initial={{ cx: ray.x1, cy: 335, opacity: 0 }}
            animate={{
              cx: [ray.x1, ray.x2],
              cy: [335, 1060],
              opacity: [0, 0.95, 0.95, 0],
            }}
            transition={{
              duration: ray.duration,
              delay: 0.8 + ray.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            style={{ filter: 'drop-shadow(0 0 8px rgba(0,229,255,0.9))' }}
          />
        ))}

        {/* Subtle illuminated floor pool */}
        <ellipse cx="1444" cy="910" rx="340" ry="70" fill="url(#floorGlow)" />
      </motion.svg>

      {/* Content Grid */}
      <div className="relative z-10 flex h-full w-full items-center px-24">
        {/* Left Typography Block */}
        <div className="w-[56%]">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8 flex items-center gap-4"
          >
            <span className="h-[2px] w-14 bg-gradient-to-r from-[#00E5FF] to-[#168BFF]" />
            <span className="font-mono-tabular text-[22px] font-semibold tracking-[0.26em] text-[#00E5FF]">
              {SLIDE_1.kicker}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[118px] font-bold leading-[1.01] tracking-[-0.03em] text-white"
          >
            <span className="block">{SLIDE_1.titleLine1}</span>
            <span
              className="block bg-gradient-to-r from-white via-[#B8EAFF] to-[#00E5FF] bg-clip-text text-transparent"
              style={{ filter: 'drop-shadow(0 0 28px rgba(0,229,255,0.28))' }}
            >
              {SLIDE_1.titleLine2}
            </span>
          </motion.h1>

          {/* Slightly tighten subtitle spacing for balanced vertical framing */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-[36px] font-medium tracking-[-0.01em] text-[#7BD4FF]"
          >
            {SLIDE_1.subtitle}
          </motion.p>

          {/* Group Members Glass Card */}
          <Tilt3DCard
            maxTilt={4.5}
            hoverScale={1.016}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
            className="glass-surface-strong mt-12 max-w-[850px] overflow-hidden rounded-[24px] px-9 py-8"
          >
            <div className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-[#00E5FF]/10 to-transparent animate-scan-sweep" />

            {/* Header */}
            <div className="relative z-10 mb-5 flex items-center gap-3.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#00E5FF]/45 bg-[#00E5FF]/14 text-[#00E5FF] shadow-[0_0_16px_rgba(0,229,255,0.28)]">
                <Users className="h-5 w-5" strokeWidth={2.2} />
              </div>
              <span className="font-mono-tabular text-[20px] font-bold tracking-[0.24em] text-[#00E5FF]">
                {SLIDE_1.groupMembersTitle}
              </span>
              <span className="h-px flex-1 bg-gradient-to-r from-[#00E5FF]/45 to-transparent" />
            </div>

            {/* Balanced 2x2 Group Members Grid */}
            <div className="relative z-10 grid grid-cols-2 gap-4">
              {SLIDE_1.groupMembers.map((name, idx) => (
                <motion.div
                  key={name}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.6 + idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ y: -2, transition: { duration: 0.18 } }}
                  className="group flex items-center gap-3.5 rounded-[16px] border border-[#00E5FF]/22 bg-[#071426]/65 px-4 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_8px_22px_rgba(0,0,0,0.28)] transition-all duration-300 hover:border-[#00E5FF]/60 hover:bg-[#0D2545]/80 hover:shadow-[0_10px_28px_rgba(0,229,255,0.18)]"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#00E5FF]/35 bg-gradient-to-b from-[#168BFF]/35 to-[#00E5FF]/15 font-mono-tabular text-[15px] font-bold text-[#6CEBFF] transition-colors group-hover:border-[#00E5FF] group-hover:text-white">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-[26px] font-bold tracking-[-0.01em] text-white drop-shadow-[0_2px_10px_rgba(0,229,255,0.18)] whitespace-nowrap">
                    {name}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Metadata Footer: ICT LAB / SAI | 2026 */}
            <div className="relative z-10 mt-6 flex items-center justify-between border-t border-white/12 pt-5">
              <span className="font-mono-tabular text-[22px] font-semibold tracking-[0.06em] text-[#B8EAFF]">
                {SLIDE_1.meta}
              </span>
            </div>
          </Tilt3DCard>
        </div>

        {/* Right Optical Beacon & Connected Devices */}
        <div className="relative flex h-full w-[44%] flex-col items-center">
          {/* Glowing LED Source Emblem */}
          <div className="absolute top-[135px] flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
              className="absolute h-[306px] w-[306px] rounded-full border border-dashed border-[#00E5FF]/35"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
              className="absolute h-[266px] w-[266px] rounded-full border border-[#168BFF]/40"
              style={{ borderTopColor: '#00E5FF', borderRightColor: 'transparent' }}
            />
            <div className="h-[240px] w-[240px] rounded-full border border-[#00E5FF]/40 animate-pulse-ring" />
            <div className="absolute h-[240px] w-[240px] rounded-full border border-[#168BFF]/50 animate-pulse-ring-delayed" />

            <InteractiveOrb
              ariaLabel="Interactive Li-Fi LED transmitter"
              proximityRadius={520}
              onProximityChange={setBulbProximity}
              className="rounded-full"
            >
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="glow-orb-cyan animate-float-slow relative flex h-[228px] w-[228px] items-center justify-center rounded-full border-[6px] border-white bg-gradient-to-b from-[#66E9FF] via-[#27B8FF] to-[#168BFF]"
                style={{
                  boxShadow: `0 0 ${45 + bulbProximity * 55}px rgba(0,229,255,${0.5 + bulbProximity * 0.4})`,
                }}
              >
                <div className="animate-led-soft flex items-center justify-center">
                  <Lightbulb className="h-[116px] w-[116px] fill-[#071426] stroke-[#071426]" strokeWidth={1.6} />
                </div>
              </motion.div>
            </InteractiveOrb>
          </div>

          {/* 3 Illuminated Receiver Devices inside the light cone */}
          <div className="absolute bottom-[165px] flex w-[540px] items-center justify-between">
            {[
              { icon: Laptop, label: 'Laptop', delay: 0.65 },
              { icon: Smartphone, label: 'Smartphone', delay: 0.78 },
              { icon: Tablet, label: 'Tablet', delay: 0.91 },
            ].map(({ icon: Icon, label, delay }, idx) => (
              <InteractiveOrb
                key={label}
                ariaLabel={`${label} Li-Fi receiver`}
                proximityRadius={320}
                className="rounded-full"
              >
                <motion.div
                  initial={{ opacity: 0, y: 28, scale: 0.8 }}
                  animate={{ opacity: 1, y: [0, -6, 0], scale: 1 }}
                  transition={{
                    opacity: { duration: 0.6, delay },
                    scale: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
                    y: { duration: 3.4, delay: 1.2 + idx * 0.4, repeat: Infinity, ease: 'easeInOut' },
                  }}
                  className="relative flex h-[112px] w-[112px] items-center justify-center rounded-full border-[2.5px] border-[#6DE8FF]/90 bg-gradient-to-b from-[#1A94FF] to-[#0E59B5] shadow-[0_0_32px_rgba(0,229,255,0.35)]"
                >
                  <div
                    className="pointer-events-none absolute inset-0 rounded-full border border-[#00E5FF]/50 animate-pulse-ring"
                    style={{ animationDelay: `${idx * 0.65}s` }}
                  />
                  <Icon className="h-12 w-12 text-white" strokeWidth={2} />
                </motion.div>
              </InteractiveOrb>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
