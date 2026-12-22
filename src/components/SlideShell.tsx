import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { AmbientBackdrop } from './AmbientBackdrop';

interface SlideShellProps {
  slideNumber: number;
  kicker: string;
  title: string;
  accentShift?: 'cyan' | 'electric' | 'indigo' | 'teal';
  children: ReactNode;
}

export function SlideShell({
  slideNumber,
  kicker,
  title,
  accentShift = 'cyan',
  children,
}: SlideShellProps) {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <AmbientBackdrop variant="content" accentShift={accentShift} />

      <div className="relative z-10 flex h-full w-full flex-col px-24 pt-14 pb-12">
        {/* Consistent Slide Header */}
        <header className="mb-10 shrink-0">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 flex items-center gap-4"
          >
            <span className="h-[2px] w-10 rounded-full bg-gradient-to-r from-[#00E5FF] to-[#168BFF]" />
            <span className="font-mono-tabular text-[19px] font-semibold tracking-[0.22em] text-[#00E5FF]">
              {kicker}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[68px] font-bold leading-[1.06] tracking-[-0.025em] text-white"
            style={{ textWrap: 'balance' }}
          >
            {title}
          </motion.h1>
        </header>

        {/* Main Content Canvas — strictly contained with no scrolling */}
        <main className="relative flex min-h-0 flex-1 flex-col">{children}</main>

        {/* Minimal Footer */}
        <footer className="mt-6 flex shrink-0 items-center justify-between border-t border-white/10 pt-4">
          <span className="text-[19px] font-medium tracking-[0.02em] text-[#94B4D6]">
            Li-Fi Internet Technology
          </span>
          <span className="font-mono-tabular text-[19px] font-semibold text-[#00E5FF]/90">
            {slideNumber}
          </span>
        </footer>
      </div>
    </div>
  );
}
