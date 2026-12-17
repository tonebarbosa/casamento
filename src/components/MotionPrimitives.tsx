'use client';

import React from 'react';
import { motion } from 'motion/react';

interface EditorialRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Gentle, editorial scroll/mount reveal using physical easing.
 */
export function EditorialReveal({ children, delay = 0, className = '' }: EditorialRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

/**
 * Refero-inspired editorial page header with hairline separator and tight display tracking.
 */
export function PageHeader({ eyebrow, title, description, className = '' }: PageHeaderProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`text-center max-w-2xl mx-auto mb-14 sm:mb-16 ${className}`}
    >
      <span className="text-[11px] uppercase tracking-[0.25em] text-[#7E9062] font-medium block mb-3">
        {eyebrow}
      </span>
      <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#1D211C] tracking-[-0.02em] leading-[1.06] font-normal">
        {title}
      </h1>
      <div className="w-14 h-px bg-[#1D211C]/20 mx-auto my-6" />
      {description && (
        <p className="text-sm sm:text-base text-[#5F635B] font-light leading-relaxed">
          {description}
        </p>
      )}
    </motion.header>
  );
}

/**
 * Cult UI-inspired animated SVG seal for confirmation states (replaces confetti).
 */
export function AnimatedCheckSeal({ className = '' }: { className?: string }) {
  return (
    <div
      className={`w-16 h-16 rounded-full border border-[#153B1D]/25 bg-[#E4E9DC]/50 flex items-center justify-center mx-auto ${className}`}
    >
      <svg
        viewBox="0 0 36 36"
        className="w-8 h-8 text-[#153B1D]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <motion.path
          d="M9 18.5L15 24.5L27 11.5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </div>
  );
}

