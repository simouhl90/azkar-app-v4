'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { CalendarIcon } from './Icons';

function getHijriDate() {
  try {
    const now = new Date();
    const intl = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
    return intl.format(now);
  } catch {
    return '';
  }
}

function getGregorianDate() {
  const now = new Date();
  const intl = new Intl.DateTimeFormat('ar-EG', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  return intl.format(now);
}

export function HeroSection() {
  const hijriDate = useMemo(() => getHijriDate(), []);
  const gregDate = useMemo(() => getGregorianDate(), []);

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="relative overflow-hidden rounded-3xl -mx-4"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{ backgroundImage: "url('/hero-bg.webp')" }}
      />

      {/* Gradient overlay - top to bottom opacity */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D3B2E]/[0.70] via-[#0D3B2E]/[0.50] to-[#0D3B2E]/[0.85] dark:from-[#020805]/[0.80] dark:via-[#0a1a12]/[0.55] dark:to-[#0D3B2E]/[0.92]" />

      {/* Extra bottom fade for seamless blend into page */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#FDF8F0] to-transparent dark:from-[#0a0f0d] dark:to-transparent" />

      {/* Bismillah watermark */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/[0.05] text-[140px] leading-none select-none pointer-events-none"
        style={{ fontFamily: "'Amiri', serif" }}
      >
        بسم الله
      </div>

      {/* Subtle light particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-[#C5A356]/30"
            style={{
              left: `${15 + i * 18}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              opacity: [0, 0.6, 0],
              y: [0, -20, -40],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 3 + i * 0.7,
              repeat: Infinity,
              delay: i * 0.8,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 px-6 py-10">
        {/* App Title */}
        <motion.h1
          className="text-4xl font-bold text-white leading-tight mb-1"
          style={{ fontFamily: "'Amiri', serif" }}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.25 }}
        >
          أذكار المسلم
        </motion.h1>

        <motion.p
          className="text-[#C5A356]/90 text-lg mb-5"
          style={{ fontFamily: "'Amiri', serif" }}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.25 }}
        >
          حصّن نفسك بذكر الله
        </motion.p>

        {/* Date badges */}
        <motion.div
          className="flex flex-col gap-2"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.25 }}
        >
          {/* Hijri date pill */}
          <div className="inline-flex self-start bg-white/[0.08] backdrop-blur-md rounded-full px-4 py-1.5 border border-white/[0.10]">
            <CalendarIcon className="w-3.5 h-3.5 text-[#E8D5A3]/90 inline ml-2 mt-0.5" />
            <span className="text-xs text-white/80" style={{ fontFamily: "'Noto Kufi Arabic', sans-serif" }}>
              {hijriDate}
            </span>
          </div>
          <p className="text-[11px] text-white/40" style={{ fontFamily: "'Noto Kufi Arabic', sans-serif" }}>
            {gregDate}
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
