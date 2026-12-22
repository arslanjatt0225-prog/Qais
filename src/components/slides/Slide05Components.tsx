import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Cpu, Disc, Laptop, ChevronDown } from 'lucide-react';
import { SlideShell } from '../SlideShell';
import { Tilt3DCard } from '../Tilt3DCard';
import { SLIDE_5 } from '../../data/slides';

const CARD_ICONS = [Lightbulb, Cpu, Disc, Laptop];
// Map signal path order -> card index for synced visual highlighting
const PATH_TO_CARD = [1, 0, 2, 3];

export function Slide05Components() {
  const [pulseNode, setPulseNode] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPulseNode((prev) => (prev + 1) % 4);
    }, 1250);
    return () => window.clearInterval(timer);
  }, []);

  const activeCardIdx = PATH_TO_CARD[pulseNode];

  return (
    <SlideShell slideNumber={5} kicker={SLIDE_5.kicker} title={SLIDE_5.title} accentShift="indigo">
      <div className="grid h-full grid-cols-12 gap-12 items-stretch">
        {/* Left Vertical Signal Path Flow Tower */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="glass-surface-strong col-span-4 flex flex-col items-center justify-between rounded-[28px] px-10 py-10"
        >
          <div className="font-display text-[28px] font-bold tracking-[0.02em] text-[#00E5FF]">
            {SLIDE_5.signalPathTitle}
          </div>

          <div className="relative flex w-full flex-1 flex-col items-center justify-center gap-0 py-4">
            {SLIDE_5.signalNodes.map((node, idx) => {
              const isActive = pulseNode === idx;
              const isLightGap = idx === 1;

              return (
                <div key={node} className="flex w-full flex-col items-center">
                  {/* Signal Node Pill Bar */}
                  <motion.button
                    type="button"
                    data-interactive="true"
                    onMouseEnter={() => setPulseNode(idx)}
                    onClick={(e) => {
                      e.stopPropagation();
                      setPulseNode(idx);
                    }}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{
                      opacity: 1,
                      scale: isActive ? 1.04 : 1,
                    }}
                    whileHover={{ scale: 1.06, x: 4 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ duration: 0.25 }}
                    className={`flex h-[88px] w-full cursor-pointer items-center justify-center rounded-full border-2 font-display text-[30px] font-bold transition-all duration-300 ${
                      isActive
                        ? 'border-[#00E5FF] bg-gradient-to-r from-[#168BFF] via-[#00C8FF] to-[#168BFF] text-[#071426] shadow-[0_0_32px_rgba(0,229,255,0.65)]'
                        : 'border-[#00E5FF]/30 bg-gradient-to-r from-[#0F3F82] to-[#1455A6] text-white hover:border-[#00E5FF]/70'
                    }`}
                  >
                    {node}
                  </motion.button>

                  {/* Connector between nodes */}
                  {idx < 3 && (
                    <div className="relative flex h-[78px] w-full items-center justify-center">
                      {isLightGap ? (
                        <>
                          {/* Dashed vertical optical beam with moving photon */}
                          <div className="relative flex h-full w-10 items-center justify-center">
                            <svg viewBox="0 0 20 80" className="h-full w-5" aria-hidden="true">
                              <line
                                x1="10"
                                y1="4"
                                x2="10"
                                y2="76"
                                stroke="#00E5FF"
                                strokeWidth="4"
                                strokeDasharray="10 9"
                                className="animate-dash-flow"
                              />
                            </svg>
                            <motion.span
                              className="absolute h-3.5 w-3.5 rounded-full bg-white shadow-[0_0_16px_#00E5FF]"
                              animate={{ y: [-30, 30], opacity: [0, 1, 1, 0] }}
                              transition={{ duration: 1.0, repeat: Infinity, ease: 'linear' }}
                            />
                          </div>
                          <span className="absolute left-[calc(50%+26px)] text-[22px] font-medium italic text-[#00E5FF]">
                            {SLIDE_5.signalLinkLabel}
                          </span>
                        </>
                      ) : (
                        <ChevronDown
                          className={`h-11 w-11 transition-colors duration-300 ${
                            pulseNode === idx || pulseNode === idx + 1
                              ? 'text-[#00E5FF] drop-shadow-[0_0_10px_rgba(0,229,255,0.8)]'
                              : 'text-[#168BFF]/70'
                          }`}
                          strokeWidth={3}
                        />
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Right 2×2 Component Cards Grid */}
        <div className="col-span-8 grid grid-cols-2 grid-rows-2 gap-8">
          {SLIDE_5.components.map((comp, idx) => {
            const Icon = CARD_ICONS[idx];
            const isHighlighted = activeCardIdx === idx;

            const mappedNode = PATH_TO_CARD.indexOf(idx);
            return (
              <Tilt3DCard
                key={comp.id}
                maxTilt={5.5}
                hoverScale={1.028}
                onClick={() => mappedNode !== -1 && setPulseNode(mappedNode)}
                onHoverChange={(h) => h && mappedNode !== -1 && setPulseNode(mappedNode)}
                initial={{ opacity: 0, y: 26, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.55,
                  delay: 0.25 + idx * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`flex flex-col justify-between overflow-hidden rounded-[26px] border p-10 transition-all duration-300 ${
                  isHighlighted
                    ? 'border-[#00E5FF] bg-gradient-to-br from-[#168BFF]/22 to-[#0B1F38]/92 shadow-[0_0_38px_rgba(0,229,255,0.22)]'
                    : 'border-[#00E5FF]/18 bg-[#0B1F38]/65 shadow-[0_14px_32px_rgba(0,0,0,0.35)]'
                }`}
              >
                <div className="relative z-10 flex items-center gap-6">
                  <div className="relative flex h-[96px] w-[96px] shrink-0 items-center justify-center">
                    {isHighlighted && (
                      <div className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#00E5FF]/65 animate-pulse-ring" />
                    )}
                    <div
                      className={`relative flex h-[96px] w-[96px] items-center justify-center rounded-full border-2 transition-all duration-300 ${
                        isHighlighted
                          ? 'border-white bg-gradient-to-b from-[#00E5FF] to-[#168BFF] shadow-[0_0_26px_rgba(0,229,255,0.65)]'
                          : 'border-[#00E5FF]/40 bg-gradient-to-b from-[#168BFF] to-[#0D56AC]'
                      }`}
                    >
                      <Icon
                        className={`h-11 w-11 text-white ${idx === 0 ? 'animate-led-soft' : ''}`}
                        strokeWidth={2.1}
                      />
                    </div>
                  </div>
                  <h2 className="font-display text-[36px] font-bold text-white">
                    {comp.title}
                  </h2>
                </div>

                <p className="relative z-10 mt-6 text-[25px] leading-[1.48] text-[#B3CEF0]">
                  {comp.description}
                </p>
              </Tilt3DCard>
            );
          })}
        </div>
      </div>
    </SlideShell>
  );
}
