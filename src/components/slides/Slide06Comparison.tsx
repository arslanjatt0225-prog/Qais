import { useState } from 'react';
import { motion } from 'framer-motion';
import { SlideShell } from '../SlideShell';
import { Tilt3DCard } from '../Tilt3DCard';
import { SLIDE_6 } from '../../data/slides';

export function Slide06Comparison() {
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  return (
    <SlideShell slideNumber={6} kicker={SLIDE_6.kicker} title={SLIDE_6.title} accentShift="electric">
      <div className="flex h-full flex-col justify-between">
        {/* Futuristic Glass Comparison Table */}
        <Tilt3DCard
          maxTilt={2.5}
          hoverScale={1.008}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden rounded-[24px] border border-[#00E5FF]/24 bg-[#0B1F38]/75 shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
        >
          {/* Subtle animated beam sweeping across the table */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#00E5FF]/6 to-transparent animate-scan-sweep" />

          <table className="relative z-10 w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[#00E5FF]/25">
                <th className="w-[24%] bg-[#071426]/95 px-9 py-6 font-display text-[28px] font-bold text-white">
                  {SLIDE_6.headers[0]}
                </th>
                <th className="w-[38%] bg-gradient-to-r from-[#0E56A8] to-[#168BFF] px-9 py-6 text-center font-display text-[30px] font-bold text-white shadow-[inset_0_-2px_0_#00E5FF]">
                  {SLIDE_6.headers[1]}
                </th>
                <th className="w-[38%] bg-[#071426]/95 px-9 py-6 text-center font-display text-[28px] font-bold text-[#DCEBFF]">
                  {SLIDE_6.headers[2]}
                </th>
              </tr>
            </thead>
            <tbody>
              {SLIDE_6.rows.map((row, idx) => {
                const isAlt = idx % 2 === 1;
                const isActive = hoveredRow === idx;
                return (
                  <motion.tr
                    key={row.feature}
                    data-interactive="true"
                    onMouseEnter={() => setHoveredRow(idx)}
                    onMouseLeave={() => setHoveredRow(null)}
                    onClick={(e) => {
                      e.stopPropagation();
                      setHoveredRow(isActive ? null : idx);
                    }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.42,
                      delay: 0.25 + idx * 0.065,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`border-b border-white/10 last:border-b-0 transition-all duration-200 ${
                      isActive
                        ? 'bg-[#00E5FF]/14 shadow-[inset_0_0_24px_rgba(0,229,255,0.18)]'
                        : isAlt
                          ? 'bg-[#0F2B50]/55'
                          : 'bg-transparent'
                    }`}
                  >
                    <td className="px-9 py-[21px] font-display text-[24px] font-bold text-white">
                      {row.feature}
                    </td>
                    <td
                      className={`border-x border-[#00E5FF]/20 px-9 py-[21px] text-center font-sans text-[24px] font-semibold tabular-nums transition-colors ${
                        isActive ? 'bg-[#168BFF]/28 text-white' : 'bg-[#168BFF]/14 text-[#5EEBFF]'
                      }`}
                    >
                      {row.lifi}
                    </td>
                    <td className="px-9 py-[21px] text-center font-sans text-[24px] text-[#C8DAF0] tabular-nums">
                      {row.wifi}
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </Tilt3DCard>

        {/* Exact Footnote */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.85 }}
          className="mt-5 text-[22px] italic text-[#94B4D6]"
        >
          {SLIDE_6.footnote}
        </motion.p>
      </div>
    </SlideShell>
  );
}
