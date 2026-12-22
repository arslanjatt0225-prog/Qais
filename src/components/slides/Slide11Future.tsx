import { useState } from 'react';
import { motion, useTransform } from 'framer-motion';
import { Smartphone, Building2, Car, Network } from 'lucide-react';
import { SlideShell } from '../SlideShell';
import { Tilt3DCard } from '../Tilt3DCard';
import { useCursorParallax } from '../CursorSpotlight';
import { SLIDE_11 } from '../../data/slides';

const FUTURE_ICONS = [Smartphone, Building2, Car, Network];

export function Slide11Future() {
  const [focusedNetwork, setFocusedNetwork] = useState<'lifi' | 'wifi' | '6g' | null>(null);
  const { smoothNormX, smoothNormY } = useCursorParallax();
  const bgX = useTransform(smoothNormX, [-1, 1], [-14, 14]);
  const bgY = useTransform(smoothNormY, [-1, 1], [-10, 10]);

  return (
    <SlideShell slideNumber={11} kicker={SLIDE_11.kicker} title={SLIDE_11.title}>
      <motion.img
        src="/src/assets/images/lifi_smart_city_6g_3d_1797957693012.jpg"
        alt=""
        aria-hidden="true"
        style={{ x: bgX, y: bgY }}
        className="pointer-events-none absolute -inset-x-28 -top-16 -bottom-16 h-[calc(100%+128px)] w-[calc(100%+224px)] object-cover opacity-[0.18] mix-blend-screen"
      />
      <div className="relative z-10 grid h-full grid-cols-12 gap-12 items-stretch">
        {/* Left Column: 4 Future Roadmap Items */}
        <div className="col-span-6 flex flex-col justify-center gap-8">
          {SLIDE_11.points.map((pt, idx) => {
            const Icon = FUTURE_ICONS[idx];
            const delay = 0.16 + idx * 0.12;

            return (
              <Tilt3DCard
                key={pt.id}
                maxTilt={5}
                hoverScale={1.024}
                initial={{ opacity: 0, x: -28 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
                className="glass-surface flex items-center gap-7 overflow-hidden rounded-[22px] px-8 py-6"
              >
                <div className="relative z-10 flex h-[96px] w-[96px] shrink-0 items-center justify-center rounded-full border-2 border-[#00E5FF]/50 bg-gradient-to-b from-[#168BFF] to-[#0D56AC] shadow-[0_0_24px_rgba(22,139,255,0.42)]">
                  <Icon className="h-11 w-11 text-white" strokeWidth={2.1} />
                </div>
                <div className="relative z-10">
                  <h2 className="font-display text-[32px] font-bold leading-tight text-white">
                    {pt.title}
                  </h2>
                  <p className="mt-2 text-[23px] leading-[1.42] text-[#A9C7E8]">
                    {pt.description}
                  </p>
                </div>
              </Tilt3DCard>
            );
          })}
        </div>

        {/* Right Column: Futuristic Hybrid Li-Fi / Wi-Fi / 5G / 6G Venn Network */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="col-span-6 flex flex-col items-center justify-between py-2"
        >
          <div className="relative flex w-full flex-1 items-center justify-center">
            <svg viewBox="0 0 760 600" className="h-[580px] w-full overflow-visible" aria-hidden="true">
              <defs>
                <radialGradient id="vLifi" cx="50%" cy="40%" r="60%">
                  <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#168BFF" stopOpacity="0.25" />
                </radialGradient>
                <radialGradient id="vWifi" cx="40%" cy="60%" r="60%">
                  <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.62" />
                  <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0.24" />
                </radialGradient>
                <radialGradient id="v6g" cx="60%" cy="60%" r="60%">
                  <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.62" />
                  <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0.28" />
                </radialGradient>
                <radialGradient id="vCore" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
                  <stop offset="45%" stopColor="#00E5FF" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#168BFF" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Outer rotating dashed telemetry orbit */}
              <motion.circle
                cx="380"
                cy="300"
                r="285"
                fill="none"
                stroke="rgba(0,229,255,0.22)"
                strokeWidth="2"
                strokeDasharray="10 14"
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                style={{ transformOrigin: '380px 300px' }}
              />

              {/* Orbiting packet */}
              <motion.g
                animate={{ rotate: -360 }}
                transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                style={{ transformOrigin: '380px 300px' }}
              >
                <circle
                  cx="380"
                  cy="15"
                  r="6"
                  fill="#00E5FF"
                  style={{ filter: 'drop-shadow(0 0 10px #00E5FF)' }}
                />
              </motion.g>

              {/* Circle 1: Li-Fi (Top) */}
              <motion.circle
                data-interactive="true"
                onMouseEnter={() => setFocusedNetwork('lifi')}
                onMouseLeave={() => setFocusedNetwork(null)}
                onClick={(e) => {
                  e.stopPropagation();
                  setFocusedNetwork(focusedNetwork === 'lifi' ? null : 'lifi');
                }}
                cx="380"
                cy="210"
                r="166"
                fill="url(#vLifi)"
                stroke={focusedNetwork === 'lifi' ? '#FFFFFF' : '#00E5FF'}
                strokeWidth={focusedNetwork === 'lifi' ? 6 : 3.5}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{
                  scale: focusedNetwork === 'lifi' ? 1.07 : [1, 1.03, 1],
                  opacity: focusedNetwork && focusedNetwork !== 'lifi' ? 0.5 : 1,
                }}
                transition={{
                  scale: { duration: focusedNetwork === 'lifi' ? 0.3 : 4.5, repeat: focusedNetwork === 'lifi' ? 0 : Infinity, ease: 'easeInOut' },
                  opacity: { duration: 0.28 },
                }}
                style={{
                  transformOrigin: '380px 210px',
                  cursor: 'pointer',
                  filter: focusedNetwork === 'lifi' ? 'drop-shadow(0 0 28px rgba(0,229,255,0.85))' : undefined,
                }}
              />

              {/* Circle 2: Wi-Fi (Bottom Left) */}
              <motion.circle
                data-interactive="true"
                onMouseEnter={() => setFocusedNetwork('wifi')}
                onMouseLeave={() => setFocusedNetwork(null)}
                onClick={(e) => {
                  e.stopPropagation();
                  setFocusedNetwork(focusedNetwork === 'wifi' ? null : 'wifi');
                }}
                cx="265"
                cy="375"
                r="166"
                fill="url(#vWifi)"
                stroke={focusedNetwork === 'wifi' ? '#FFFFFF' : '#7CC4FF'}
                strokeWidth={focusedNetwork === 'wifi' ? 6 : 3.5}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{
                  scale: focusedNetwork === 'wifi' ? 1.07 : [1, 1.025, 1],
                  opacity: focusedNetwork && focusedNetwork !== 'wifi' ? 0.5 : 1,
                }}
                transition={{
                  scale: { duration: focusedNetwork === 'wifi' ? 0.3 : 4.8, repeat: focusedNetwork === 'wifi' ? 0 : Infinity, ease: 'easeInOut' },
                  opacity: { duration: 0.28 },
                }}
                style={{
                  transformOrigin: '265px 375px',
                  cursor: 'pointer',
                  filter: focusedNetwork === 'wifi' ? 'drop-shadow(0 0 28px rgba(124,196,255,0.85))' : undefined,
                }}
              />

              {/* Circle 3: 5G / 6G (Bottom Right) */}
              <motion.circle
                data-interactive="true"
                onMouseEnter={() => setFocusedNetwork('6g')}
                onMouseLeave={() => setFocusedNetwork(null)}
                onClick={(e) => {
                  e.stopPropagation();
                  setFocusedNetwork(focusedNetwork === '6g' ? null : '6g');
                }}
                cx="495"
                cy="375"
                r="166"
                fill="url(#v6g)"
                stroke={focusedNetwork === '6g' ? '#FFFFFF' : '#5CE1FF'}
                strokeWidth={focusedNetwork === '6g' ? 6 : 3.5}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{
                  scale: focusedNetwork === '6g' ? 1.07 : [1, 1.025, 1],
                  opacity: focusedNetwork && focusedNetwork !== '6g' ? 0.5 : 1,
                }}
                transition={{
                  scale: { duration: focusedNetwork === '6g' ? 0.3 : 5.1, repeat: focusedNetwork === '6g' ? 0 : Infinity, ease: 'easeInOut' },
                  opacity: { duration: 0.28 },
                }}
                style={{
                  transformOrigin: '495px 375px',
                  cursor: 'pointer',
                  filter: focusedNetwork === '6g' ? 'drop-shadow(0 0 28px rgba(92,225,255,0.85))' : undefined,
                }}
              />

              {/* Animated triangle linking the 3 network cores */}
              <motion.path
                d="M 380 165 L 235 405 L 525 405 Z"
                fill="none"
                stroke="#00E5FF"
                strokeWidth="1.75"
                strokeDasharray="8 8"
                strokeOpacity="0.5"
                className="animate-dash-flow"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
              />

              {/* Live packets cycling between Li-Fi, Wi-Fi, and 5G / 6G */}
              <motion.circle
                r="5.5"
                fill="#FFFFFF"
                style={{ filter: 'drop-shadow(0 0 10px #00E5FF)' }}
                animate={{
                  cx: [380, 235, 525, 380],
                  cy: [165, 405, 405, 165],
                }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'linear' }}
              />
              <motion.circle
                r="4.5"
                fill="#00E5FF"
                style={{ filter: 'drop-shadow(0 0 10px #00E5FF)' }}
                animate={{
                  cx: [235, 525, 380, 235],
                  cy: [405, 405, 165, 405],
                }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'linear' }}
              />
              <motion.circle
                r="4.5"
                fill="#7CC4FF"
                style={{ filter: 'drop-shadow(0 0 10px #168BFF)' }}
                animate={{
                  cx: [525, 380, 235, 525],
                  cy: [405, 165, 405, 405],
                }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'linear' }}
              />

              {/* Glowing Intersection Synergy Core */}
              <motion.circle
                cx="380"
                cy="320"
                r="62"
                fill="url(#vCore)"
                animate={{
                  scale: focusedNetwork ? [0.95, 1.38, 0.95] : [0.85, 1.25, 0.85],
                  opacity: focusedNetwork ? [0.75, 1, 0.75] : [0.55, 0.95, 0.55],
                }}
                transition={{ duration: focusedNetwork ? 1.5 : 3, repeat: Infinity, ease: 'easeInOut' }}
                style={{ transformOrigin: '380px 320px' }}
              />
              <circle cx="380" cy="320" r="9" fill="#FFFFFF" style={{ filter: 'drop-shadow(0 0 12px #00E5FF)' }} />

              {/* Exact Labels */}
              <text
                x="380"
                y="148"
                textAnchor="middle"
                className="pointer-events-none font-display fill-white text-[42px] font-bold"
                style={{ filter: 'drop-shadow(0 2px 10px rgba(0,0,0,0.45))' }}
              >
                {SLIDE_11.diagramLabels.top}
              </text>
              <text
                x="212"
                y="438"
                textAnchor="middle"
                className="pointer-events-none font-display fill-white text-[38px] font-bold"
                style={{ filter: 'drop-shadow(0 2px 10px rgba(0,0,0,0.45))' }}
              >
                {SLIDE_11.diagramLabels.left}
              </text>
              <text
                x="548"
                y="438"
                textAnchor="middle"
                className="pointer-events-none font-display fill-white text-[38px] font-bold"
                style={{ filter: 'drop-shadow(0 2px 10px rgba(0,0,0,0.45))' }}
              >
                {SLIDE_11.diagramLabels.right}
              </text>
            </svg>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.85 }}
            className="mt-2 text-center font-display text-[28px] font-bold text-[#9BD8FF]"
          >
            {SLIDE_11.diagramCaption}
          </motion.p>
        </motion.div>
      </div>
    </SlideShell>
  );
}
