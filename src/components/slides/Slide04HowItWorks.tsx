import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Server,
  Cpu,
  Lightbulb,
  CircleDot,
  Laptop,
  ChevronRight,
  Eye,
} from 'lucide-react';
import { SlideShell } from '../SlideShell';
import { Tilt3DCard } from '../Tilt3DCard';
import { SLIDE_4 } from '../../data/slides';

const STEP_ICONS = [Server, Cpu, Lightbulb, CircleDot, Laptop];

export function Slide04HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);
  const [activeBit, setActiveBit] = useState(0);

  useEffect(() => {
    const stepTimer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 5);
    }, 1100);
    const bitTimer = window.setInterval(() => {
      setActiveBit((prev) => (prev + 1) % SLIDE_4.bits.length);
    }, 520);
    return () => {
      window.clearInterval(stepTimer);
      window.clearInterval(bitTimer);
    };
  }, []);

  return (
    <SlideShell slideNumber={4} kicker={SLIDE_4.kicker} title={SLIDE_4.title}>
      <div className="flex h-full flex-col justify-between">
        {/* 5-Step Animated Signal Flow Pipeline */}
        <div className="relative flex flex-1 items-center justify-between gap-2 py-4">
          {SLIDE_4.steps.map((step, idx) => {
            const Icon = STEP_ICONS[idx];
            const isActive = activeStep === idx;
            const isLedStep = idx === 2;

            return (
              <div key={step.number} className="flex flex-1 items-center">
                <Tilt3DCard
                  maxTilt={6}
                  hoverScale={1.032}
                  onClick={() => setActiveStep(idx)}
                  onHoverChange={(h) => h && setActiveStep(idx)}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.2 + idx * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`flex h-[400px] w-full flex-col items-center justify-between overflow-hidden rounded-[26px] border px-6 py-9 text-center transition-all duration-300 ${
                    isActive
                      ? 'border-[#00E5FF] bg-gradient-to-b from-[#168BFF]/26 to-[#0B1F38]/92 shadow-[0_0_40px_rgba(0,229,255,0.28)]'
                      : 'border-[#00E5FF]/18 bg-[#0B1F38]/65 shadow-[0_14px_34px_rgba(0,0,0,0.35)]'
                  }`}
                >
                  {/* Step Number Circle */}
                  <div
                    className={`absolute left-5 top-5 z-10 flex h-[48px] w-[48px] items-center justify-center rounded-full font-mono-tabular text-[22px] font-bold transition-colors ${
                      isActive
                        ? 'bg-[#00E5FF] text-[#071426] shadow-[0_0_18px_rgba(0,229,255,0.75)]'
                        : 'bg-[#123764] text-[#7BD4FF]'
                    }`}
                  >
                    {step.number}
                  </div>

                  {/* Step Icon */}
                  <div
                    className={`relative z-10 mt-6 flex h-[126px] w-[126px] items-center justify-center rounded-full border-2 transition-all duration-300 ${
                      isActive
                        ? 'border-white bg-gradient-to-b from-[#00E5FF] to-[#168BFF] shadow-[0_0_32px_rgba(0,229,255,0.6)]'
                        : 'border-[#00E5FF]/40 bg-gradient-to-b from-[#168BFF] to-[#0D56AC]'
                    }`}
                  >
                    <Icon
                      className={`h-[58px] w-[58px] text-white ${
                        isLedStep ? 'animate-led-soft' : ''
                      }`}
                      strokeWidth={2}
                    />
                  </div>

                  {/* Step Text */}
                  <div className="relative z-10 mt-4">
                    <h2 className="font-display text-[29px] font-bold text-white">
                      {step.title}
                    </h2>
                    <p className="mt-3 text-[21px] leading-[1.42] text-[#A9C7E8]">
                      {step.description}
                    </p>
                  </div>
                </Tilt3DCard>

                {/* Animated Connector Chevron between steps */}
                {idx < 4 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.35 + idx * 0.1 }}
                    className="mx-2 flex shrink-0 items-center justify-center"
                  >
                    <ChevronRight
                      className={`h-11 w-11 transition-all duration-300 ${
                        activeStep === idx || activeStep === idx + 1
                          ? 'translate-x-1 text-[#00E5FF] drop-shadow-[0_0_12px_rgba(0,229,255,0.9)]'
                          : 'text-[#168BFF]/55'
                      }`}
                      strokeWidth={2.8}
                    />
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Binary Encoding Demonstration & Explanation Callout */}
        <div className="mt-8 grid grid-cols-12 gap-10 items-end">
          {/* Binary blocks */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.65 }}
            className="col-span-7"
          >
            <div className="mb-4 font-display text-[28px] font-bold text-white">
              <span className="border-b-2 border-[#00E5FF] pb-0.5">
                {SLIDE_4.binaryLabelPrefix}
              </span>
              {SLIDE_4.binaryLabelRest}
            </div>

            <div className="flex items-center gap-3">
              {SLIDE_4.bits.map((bit, i) => {
                const isOne = bit === 1;
                const isCurrent = activeBit === i;
                return (
                  <motion.button
                    type="button"
                    key={i}
                    data-interactive="true"
                    onMouseEnter={() => setActiveBit(i)}
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveBit(i);
                    }}
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{
                      opacity: 1,
                      scale: isCurrent ? 1.12 : 1,
                    }}
                    whileHover={{ scale: 1.16, y: -4 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{ duration: 0.2 }}
                    className={`flex h-[84px] flex-1 cursor-pointer items-center justify-center rounded-[14px] border font-mono-tabular text-[34px] font-bold transition-all duration-200 ${
                      isOne
                        ? isCurrent
                          ? 'border-white bg-[#00E5FF] text-[#071426] shadow-[0_0_26px_rgba(0,229,255,0.9)]'
                          : 'border-[#00E5FF]/60 bg-gradient-to-b from-[#33D6FF] to-[#168BFF] text-[#071426]'
                        : isCurrent
                          ? 'border-[#00E5FF] bg-[#0F2A4D] text-[#00E5FF]'
                          : 'border-white/15 bg-[#0A1A30] text-white/90 hover:border-[#00E5FF]/60'
                    }`}
                  >
                    {bit}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>

          {/* Eye Callout Card with Live LED-Synced Indicator */}
          <Tilt3DCard
            maxTilt={4.5}
            hoverScale={1.02}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.75 }}
            className="glass-surface col-span-5 flex items-center gap-6 overflow-hidden rounded-[22px] px-8 py-6"
          >
            <div
              className={`relative z-10 flex h-[78px] w-[78px] shrink-0 items-center justify-center rounded-full border-2 transition-all duration-150 ${
                SLIDE_4.bits[activeBit] === 1
                  ? 'border-white bg-[#00E5FF] text-[#071426] shadow-[0_0_30px_rgba(0,229,255,0.9)]'
                  : 'border-[#00E5FF]/35 bg-[#0A1A30] text-[#5EB8E5]'
              }`}
            >
              <Eye className="h-10 w-10" strokeWidth={2.2} />
            </div>
            <p className="relative z-10 text-[24px] leading-[1.45] text-white/92">
              <strong className="font-bold text-[#00E5FF]">{SLIDE_4.calloutBold}</strong>
              {SLIDE_4.calloutRest}
            </p>
          </Tilt3DCard>
        </div>
      </div>
    </SlideShell>
  );
}
