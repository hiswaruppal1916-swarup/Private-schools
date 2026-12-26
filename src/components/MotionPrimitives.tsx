import React from 'react';
import { motion } from 'framer-motion';

export const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export const EditorialReveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
  y = 24,
}) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 'some' }}
    transition={{ duration: 0.72, delay, ease: LUXURY_EASE }}
    className={className}
  >
    {children}
  </motion.div>
);

interface ImageRevealProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  delay?: number;
}

export const ClipImageReveal: React.FC<ImageRevealProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  delay = 0,
}) => (
  <motion.div
    initial={{ clipPath: 'inset(6% 0% 0% 0%)', opacity: 0.25 }}
    whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
    viewport={{ once: true, amount: 'some' }}
    transition={{ duration: 0.9, delay, ease: LUXURY_EASE }}
    className={`overflow-hidden ${className}`}
  >
    <motion.img
      src={src}
      alt={alt}
      loading="lazy"
      initial={{ scale: 1.06 }}
      whileInView={{ scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 1.1, delay, ease: LUXURY_EASE }}
      className={`h-full w-full object-cover ${imgClassName}`}
    />
  </motion.div>
);

interface EyebrowProps {
  children: React.ReactNode;
  light?: boolean;
  className?: string;
}

export const SectionEyebrow: React.FC<EyebrowProps> = ({
  children,
  light = false,
  className = '',
}) => (
  <div className={`inline-flex items-center gap-3 ${className}`}>
    <span className="gold-rule" />
    <span
      className={`text-[11px] font-medium uppercase tracking-eyebrow ${
        light ? 'text-gold-light' : 'text-gold-dark'
      }`}
    >
      {children}
    </span>
  </div>
);
