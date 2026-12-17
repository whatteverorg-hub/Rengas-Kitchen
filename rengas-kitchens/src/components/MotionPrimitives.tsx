import { type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  yOffset = 24,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  light = false,
}: SectionHeaderProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <Reveal className={`max-w-2xl ${alignClass}`}>
      <p
        className={`text-[11px] font-medium uppercase tracking-[0.26em] ${
          light ? 'text-[#C6A76E]' : 'text-[#A5864F]'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-4 font-serif text-4xl font-normal leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.35rem] ${
          light ? 'text-[#F8F6F2]' : 'text-[#141413]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-5 text-base leading-relaxed sm:text-lg ${
            light ? 'text-[#D6CFC3]' : 'text-[#6E685F]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
