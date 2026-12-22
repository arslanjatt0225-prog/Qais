import { useState } from 'react';
import { motion } from 'framer-motion';
import { Radio, Sun, Lightbulb, Laptop, Smartphone, Tablet } from 'lucide-react';
import { SlideShell } from '../SlideShell';
import { Tilt3DCard } from '../Tilt3DCard';
import { InteractiveOrb } from '../InteractiveOrb';
import { SLIDE_2 } from '../../data/slides';

const POINT_ICONS = [Radio, Sun, Lightbulb];

export function Slide02WhatIsLiFi() {
  const [beamBoost, setBeamBoost] = useState(0);
  const [beamHovered, setBeamHovered] = useState(false);
  return (
    <SlideShell slideNumber={2} kicker={SLIDE_2.kicker} title={SLIDE_2.title} accentShift="teal">
      <div className="grid h-full grid-cols-12 gap-12 items-stretch">
        {/* Left Column: Definition + Importance Points */}
        <div className="col-span-7 flex flex-col justify-between">
          {/* Primary Definition Glass Card */}
          <Tilt3DCard
            maxTilt={4.5}
            hoverScale={1.018}
            initial={{ opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="glass-surface-strong overflow-hidden rounded-[24px] px-11 py-9"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#00E5FF]/15 blur-3xl" />
            <h2 className="relative z-10 font-display text-[42px] font-bold tracking-[-0.02em] text-[#00E5FF]">
              {SLIDE_2.definitionTitle}
            </h2>
            <p className="relative z-10 mt-3 text-[29px] leading-[1.4] text-white/95">
              {SLIDE_2.definitionBody}
            </p>
          </Tilt3DCard>

          {/* Why is it important? */}
          <div className="mt-8 flex flex-1 flex-col justify-center">
            <motion.h3
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.3 }}
              className="mb-7 font-display text-[36px] font-bold text-white"
            >
              {SLIDE_2.subHeading}
            </motion.h3>

            <div className="flex flex-col gap-7">
              {SLIDE_2.points.map((pt, idx) => {
                const Icon = POINT_ICONS[idx];
                return (
                  <motion.div
                    key={pt.id}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.4 + idx * 0.12,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="flex items-center gap-7"
                  >
                    <InteractiveOrb
                      ariaLabel={pt.title}
                      proximityRadius={260}
                      spinOnClick
                      className="shrink-0 rounded-full"
                    >
                      <div className="relative flex h-[86px] w-[86px] shrink-0 items-center justify-center rounded-full border border-[#00E5FF]/45 bg-gradient-to-br from-[#168BFF] to-[#0B4D9C] shadow-[0_0_24px_rgba(22,139,255,0.38)]">
                        <motion.div
                          animate={
                            idx === 0
                              ? { scale: [1, 1.12, 1] }
                              : idx === 1
                                ? { rotate: [0, 180, 360] }
                                : { opacity: [1, 0.7, 1] }
                          }
                          transition={{
                            duration: idx === 1 ? 14 : 2.6,
                            repeat: Infinity,
                            ease: idx === 1 ? 'linear' : 'easeInOut',
                          }}
                        >
                          <Icon className="h-10 w-10 text-white" strokeWidth={2.1} />
                        </motion.div>
                      </div>
                    </InteractiveOrb>
                    <div>
                      <div className="font-display text-[30px] font-bold leading-tight text-white">
                        {pt.title}
                      </div>
                      <div className="mt-1.5 text-[24px] leading-snug text-[#A8C6E8]">
                        {pt.description}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Animated Light Spectrum & Binary Beam Diagram */}
        <Tilt3DCard
          maxTilt={5}
          hoverScale={1.015}
          onHoverChange={setBeamHovered}
          initial={{ opacity: 0, scale: 0.94, x: 24 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="glass-surface col-span-5 flex flex-col items-center justify-between overflow-hidden rounded-[28px] px-10 py-10"
        >
          {/* Animated visible light spectrum strip at top */}
          <div className="relative z-10 w-full">
            <div className="relative h-3.5 w-full overflow-hidden rounded-full border border-white/15 bg-[#071426]">
              <motion.div
                className="h-full w-full"
                style={{
                  background:
                    'linear-gradient(90deg, #1E3A8A 0%, #168BFF 22%, #00E5FF 42%, #38EF7D 60%, #FACC15 78%, #FB7185 100%)',
                }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.0, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.div
                className="absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/75 to-transparent"
                animate={{ x: ['-120%', '620%'] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
          </div>

          {/* Light Cone + Bulb + Binary Stream + Devices SVG Area */}
          <div className="relative flex w-full flex-1 flex-col items-center justify-center">
            <svg viewBox="0 0 600 470" className="h-[460px] w-full overflow-visible" aria-hidden="true">
              <defs>
                <linearGradient id="s2Beam" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.6" />
                  <stop offset="65%" stopColor="#168BFF" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#168BFF" stopOpacity="0.06" />
                </linearGradient>
              </defs>

              {/* Animated triangle beam */}
              <motion.polygon
                points="300,115 35,370 565,370"
                fill="url(#s2Beam)"
                stroke={beamHovered || beamBoost > 0.2 ? 'rgba(0,229,255,0.75)' : 'rgba(0,229,255,0.35)'}
                strokeWidth="1.5"
                initial={{ opacity: 0, scaleY: 0.3 }}
                animate={{
                  opacity: beamHovered ? 1 : 0.85 + beamBoost * 0.15,
                  scaleY: 1,
                }}
                transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: '300px 115px' }}
              />

              {/* Animated wave rings inside beam */}
              {[165, 225, 285, 345].map((y, idx) => (
                <motion.line
                  key={y}
                  x1={300 - (y - 115) * 0.92}
                  y1={y}
                  x2={300 + (y - 115) * 0.92}
                  y2={y}
                  stroke="#00E5FF"
                  strokeWidth="1.5"
                  strokeOpacity="0.28"
                  strokeDasharray="8 8"
                  animate={{ opacity: [0.12, 0.55, 0.12] }}
                  transition={{ duration: 2.0, delay: idx * 0.3, repeat: Infinity }}
                />
              ))}

              {/* Flowing binary pulses inside the cone */}
              {[0, 1, 2, 3, 4].map((pIdx) => (
                <motion.circle
                  key={`b-pulse-${pIdx}`}
                  cx={190 + pIdx * 55}
                  r="4"
                  fill="#00E5FF"
                  initial={{ cy: 140, opacity: 0 }}
                  animate={{
                    cy: [140, 355],
                    opacity: [0, 0.95, 0.95, 0],
                  }}
                  transition={{
                    duration: 1.9,
                    delay: pIdx * 0.36,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  style={{ filter: 'drop-shadow(0 0 6px #00E5FF)' }}
                />
              ))}
            </svg>

            {/* Glowing LED Circle at apex */}
            <div className="absolute top-[8px] z-10">
              <InteractiveOrb
                ariaLabel="Interactive Li-Fi LED source"
                proximityRadius={360}
                onProximityChange={setBeamBoost}
                className="rounded-full"
              >
                <motion.div
                  animate={{ scale: [1, 1.04, 1] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="glow-orb-cyan flex h-[150px] w-[150px] items-center justify-center rounded-full border-[5px] border-white bg-gradient-to-b from-[#00E5FF] to-[#168BFF]"
                  style={{
                    boxShadow: `0 0 ${32 + beamBoost * 45}px rgba(0,229,255,${0.55 + beamBoost * 0.35})`,
                  }}
                >
                  <Lightbulb className="h-[72px] w-[72px] fill-white text-white animate-led-soft" />
                </motion.div>
              </InteractiveOrb>
            </div>

            {/* Animated Binary Data Stream Label (`1 0 1 1 0 1`) */}
            <div className="absolute top-[238px] z-10 flex items-center gap-4">
              {SLIDE_2.binaryString.map((bit, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: -12 }}
                  animate={{
                    opacity: [0.65, 1, 0.65],
                    y: 0,
                    scale: beamHovered ? 1.15 : [1, 1.16, 1],
                  }}
                  transition={{
                    opacity: { duration: 1.6, delay: i * 0.22, repeat: Infinity },
                    scale: { duration: 1.6, delay: i * 0.22, repeat: Infinity },
                    y: { duration: 0.4, delay: 0.7 + i * 0.06 },
                  }}
                  className={`font-mono-tabular text-[40px] font-bold transition-transform ${
                    bit === '1'
                      ? 'text-[#00E5FF] drop-shadow-[0_0_12px_rgba(0,229,255,0.85)]'
                      : 'text-white/90'
                  }`}
                >
                  {bit}
                </motion.span>
              ))}
            </div>

            {/* 3 Device Nodes at base of light beam */}
            <div className="absolute bottom-[36px] z-10 flex w-[470px] items-center justify-between">
              {[
                { icon: Laptop, label: 'Laptop', delay: 0.75 },
                { icon: Smartphone, label: 'Smartphone', delay: 0.88 },
                { icon: Tablet, label: 'Tablet', delay: 1.0 },
              ].map(({ icon: Icon, label, delay }, idx) => (
                <InteractiveOrb
                  key={label}
                  ariaLabel={`${label} receiver`}
                  proximityRadius={260}
                  className="rounded-full"
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.75 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
                    className="relative flex h-[108px] w-[108px] items-center justify-center rounded-full border-2 border-[#00E5FF]/70 bg-[#071426] shadow-[0_0_24px_rgba(0,229,255,0.28)]"
                  >
                    <div
                      className="pointer-events-none absolute inset-0 rounded-full border border-[#00E5FF]/45 animate-pulse-ring"
                      style={{ animationDelay: `${idx * 0.7}s` }}
                    />
                    <Icon className="h-12 w-12 text-white" strokeWidth={2} />
                  </motion.div>
                </InteractiveOrb>
              ))}
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.05, duration: 0.5 }}
            className="relative z-10 text-[24px] font-medium italic text-[#9BD8FF]"
          >
            {SLIDE_2.diagramCaption}
          </motion.p>
        </Tilt3DCard>
      </div>
    </SlideShell>
  );
}
