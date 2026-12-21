'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Heart, ArrowRight, RotateCcw } from 'lucide-react';
import Countdown from '@/components/Countdown';
import { EditorialReveal } from '@/components/MotionPrimitives';

export interface EditorialOpeningConfig {
  /** Single-letter partner initials used in the wax seal & metadata */
  partner1Initial: string;
  partner2Initial: string;
  /** Path to custom monogram crest image */
  monogramSrc?: string;
  monogramAlt: string;

  /** Background pattern image and wax seal for the gatefold paper invitation */
  invitationPatternSrc: string;
  waxSealSrc: string;

  /** Hero background photo, names, pill badge, and date/location */
  heroPhotoSrc: string;
  heroPhotoAlt: string;
  heroBadgeText: string;
  coupleNames: string;
  weddingDateLocation: string;

  /** Gatefold opening screen copy (in Portuguese) */
  envelopePrompt: string;

  /** Split invitation block copy & couple portrait */
  invitationEyebrow: string;
  invitationTitle: string;
  invitationBody: string;
  invitationHighlight: string;
  couplePhotoSrc: string;
  couplePhotoAlt: string;
  couplePhotoCaption: string;

  /** Hero actions */
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
}

export const DEFAULT_OPENING_CONFIG: EditorialOpeningConfig = {
  partner1Initial: 'I',
  partner2Initial: 'A',
  monogramSrc: '/images/monograma.png',
  monogramAlt: 'Monograma Inês & António',
  invitationPatternSrc: '/images/tras.jpg',
  waxSealSrc: '/images/lacre.png',
  //heroPhotoSrc: '/images/back-2.jpg',
  //heroPhotoSrc: '/video/back.mp4',
  heroPhotoSrc: '/videos/clip-gq.mp4',
  heroPhotoAlt: 'Casamento Inês & António',
  heroBadgeText: 'Juntem-se a nós neste grande dia',
  coupleNames: 'Inês & António',
  weddingDateLocation: '22 de maio de 2027 • Senhora da Hora & Freamunde',
  envelopePrompt: 'Clique ou toque para abrir o convite',
  invitationEyebrow: 'Convite de Casamento',
  invitationTitle: 'Estão Convidados!',
  invitationBody:
    'É com enorme alegria que vos convidamos para celebrarem connosco o dia em que dizemos «sim» e em que nasce a nossa nova família. Ter-vos por perto é o melhor presente que podemos pedir para tornar este dia verdadeiramente inesquecível.',
  invitationHighlight: 'Sábado, 22 de maio de 2027 • Cerimónia às 13:00 • Copo de Água às 15:30',
  couplePhotoSrc: '/images/back-2.jpg',
  couplePhotoAlt: 'Inês & António',
  couplePhotoCaption: 'Inês & António • 22.05.2027',
  primaryCtaLabel: 'Confirmar Presença (RSVP)',
  primaryCtaHref: '/rsvp',
  secondaryCtaLabel: 'Ver Programa',
  secondaryCtaHref: '#programa',
};

interface EditorialOpeningProps {
  config?: Partial<EditorialOpeningConfig>;
  children?: React.ReactNode;
}

export default function EditorialOpening({ config: overrides, children }: EditorialOpeningProps) {
  const config: EditorialOpeningConfig = { ...DEFAULT_OPENING_CONFIG, ...overrides };
  const shouldReduceMotion = useReducedMotion();
  const [isOpened, setIsOpened] = useState(false);
  const touchStartYRef = useRef<number | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.7;
    }
  }, []);

  const openInvitation = useCallback(() => {
    setIsOpened(true);
  }, []);

  const replayInvitation = useCallback(() => {
    window.scrollTo({ top: 0, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    setIsOpened(false);
  }, [shouldReduceMotion]);

  // Lock body scroll while sealed and support keyboard Enter/Space/Escape + wheel/scroll intent
  useEffect(() => {
    if (isOpened) {
      document.body.style.overflow = '';
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape' || e.key === 'ArrowDown') {
        e.preventDefault();
        openInvitation();
      }
    };

    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > 18) {
        openInvitation();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('wheel', handleWheel, { passive: true });

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('wheel', handleWheel);
    };
  }, [isOpened, openInvitation]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartYRef.current = e.touches[0]?.clientY ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartYRef.current === null) return;
    const endY = e.changedTouches[0]?.clientY ?? touchStartYRef.current;
    if (touchStartYRef.current - endY > 28) {
      openInvitation();
    }
    touchStartYRef.current = null;
  };

  const doorPatternStyle: React.CSSProperties = {
    backgroundImage: `url(${config.invitationPatternSrc})`,
    backgroundRepeat: 'repeat-x',
    backgroundSize: 'auto 100%',
    backgroundPosition: 'center',
  };

  return (
    <>
      {/* 1. Full-Screen Gatefold Paper Invitation */}
      <AnimatePresence>
        {!isOpened && (
          <motion.div
            key="gatefold-invitation"
            role="button"
            tabIndex={0}
            aria-label={`${config.coupleNames} — ${config.envelopePrompt}`}
            onClick={openInvitation}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            initial={{ opacity: 1 }}
            exit={{ opacity: 1, transition: { duration: shouldReduceMotion ? 0.25 : 2.1 } }}
            className="fixed inset-0 z-[60] flex items-center justify-center cursor-pointer select-none overflow-hidden focus:outline-none [perspective:1800px]"
          >
            {/* Left Gatefold Door */}
            <motion.div
              initial={{ x: 0, rotateY: 0, opacity: 1 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0, transition: { duration: 0.25 } }
                  : {
                    x: '-100%',
                    rotateY: -55,
                    opacity: 0.85,
                    transition: { duration: 1.8, delay: 0.25, ease: [0.25, 0.1, 0.25, 1] },
                  }
              }
              style={{ ...doorPatternStyle, transformOrigin: 'left center' }}
              className="absolute inset-y-0 left-0 w-1/2 bg-[#FAF8F5] shadow-[inset_-12px_0_24px_-16px_rgba(29,33,28,0.35)] border-r border-[#1D211C]/15"
            >
              <div className="paper-grain absolute inset-0 opacity-[0.05] pointer-events-none" />
            </motion.div>

            {/* Right Gatefold Door */}
            <motion.div
              initial={{ x: 0, rotateY: 0, opacity: 1 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0, transition: { duration: 0.25 } }
                  : {
                    x: '100%',
                    rotateY: 55,
                    opacity: 0.85,
                    transition: { duration: 1.8, delay: 0.25, ease: [0.25, 0.1, 0.25, 1] },
                  }
              }
              style={{ ...doorPatternStyle, transformOrigin: 'right center' }}
              className="absolute inset-y-0 right-0 w-1/2 bg-[#FAF8F5] shadow-[inset_12px_0_24px_-16px_rgba(29,33,28,0.22)] border-l border-white/70"
            >
              <div className="paper-grain absolute inset-0 opacity-[0.05] pointer-events-none" />
            </motion.div>

            {/* Translucent Organza Ribbon + Twine + Wax Seal (fades & unclasps first) */}
            <motion.div
              initial={{ opacity: 1, scale: 1 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0, transition: { duration: 0.2 } }
                  : {
                    opacity: 0,
                    scale: 0.95,
                    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
                  }
              }
              className="relative z-10 w-full flex flex-col items-center justify-center pointer-events-none"
            >
              {/* Sheer White Organza Ribbon */}
              <div className="relative w-full h-16 sm:h-20 bg-white/55 backdrop-blur-[2px] border-y border-white/80 shadow-[0_4px_20px_rgba(29,33,28,0.08)] flex items-center justify-center">
                {/* Rustic Twine Strands */}
                <div className="absolute inset-x-0 top-1/2 -translate-y-[3px] h-[2px] bg-gradient-to-r from-[#8D6E48]/70 via-[#A88961]/85 to-[#8D6E48]/70 shadow-[0_1px_2px_rgba(0,0,0,0.25)]" />
                <div className="absolute inset-x-0 top-1/2 translate-y-[2px] h-[1.5px] bg-gradient-to-r from-[#7A5E3B]/60 via-[#9C7D55]/80 to-[#7A5E3B]/60 shadow-[0_1px_2px_rgba(0,0,0,0.2)]" />

                {/* Baby's Breath (Gypsophila) Floral Sprig + Forest-Green IA Wax Seal */}
                <div className="relative flex items-center justify-center">
                  {/* Tiny white floral sprig behind top-left of wax seal */}
                  <svg
                    viewBox="0 0 64 64"
                    className="absolute -top-11 -left-5 w-14 h-14 pointer-events-none drop-shadow-xs"
                    aria-hidden="true"
                  >
                    <path
                      d="M36 52 C32 40, 28 28, 22 18 M34 44 C37 33, 41 24, 43 15 M32 36 C26 30, 20 26, 15 24"
                      stroke="#4E6B42"
                      strokeWidth="1.4"
                      fill="none"
                      strokeLinecap="round"
                    />
                    <circle cx="21" cy="16" r="3.4" fill="#FAF8F5" stroke="#E5E1D8" strokeWidth="0.6" />
                    <circle cx="27" cy="12" r="2.8" fill="#FFFFFF" stroke="#E5E1D8" strokeWidth="0.6" />
                    <circle cx="43" cy="14" r="3.2" fill="#FAF8F5" stroke="#E5E1D8" strokeWidth="0.6" />
                    <circle cx="35" cy="17" r="2.6" fill="#FFFFFF" stroke="#E5E1D8" strokeWidth="0.6" />
                    <circle cx="14" cy="23" r="2.9" fill="#FAF8F5" stroke="#E5E1D8" strokeWidth="0.6" />
                    <circle cx="28" cy="24" r="2.4" fill="#FFFFFF" stroke="#E5E1D8" strokeWidth="0.6" />
                  </svg>

                  {/* Twine Bow Tails */}
                  <svg
                    viewBox="0 0 180 60"
                    className="absolute w-44 sm:w-52 h-16 pointer-events-none"
                    aria-hidden="true"
                  >
                    <path
                      d="M62 30 C44 26, 26 20, 10 18 M62 32 C42 36, 24 44, 12 48"
                      stroke="#9B7B53"
                      strokeWidth="2.2"
                      fill="none"
                      strokeLinecap="round"
                    />
                    <path
                      d="M118 30 C136 27, 154 24, 170 22 M118 33 C136 39, 150 48, 162 54"
                      stroke="#9B7B53"
                      strokeWidth="2.2"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </svg>

                  {/* Forest-Green IA Wax Seal */}
                  <div className="relative w-28 h-28 sm:w-32 sm:h-32">
                    <Image
                      src={config.waxSealSrc}
                      alt={config.monogramAlt}
                      fill
                      preload
                      unoptimized
                      sizes="250px"
                      className="object-contain drop-shadow-[0_12px_24px_rgba(12,32,16,0.38)]"
                    />
                  </div>
                </div>
              </div>

              {/* Tap/Click Prompt Pill below the ribbon */}
              <div className="mt-10 sm:mt-12 px-5 py-2 rounded-full bg-[#FAF8F5]/92 backdrop-blur-sm border border-[#1D211C]/12 shadow-sm">
                <p className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#1D211C] font-medium">
                  {config.envelopePrompt}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Interior Hero Section (Unchanged: back-2.jpg + Dark Overlay + Frosted Countdown) */}
      <div className="flex flex-col w-full">
        <section className="relative min-h-[92vh] sm:min-h-screen flex items-center justify-center text-center px-4 pt-20 pb-16 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <video
              ref={videoRef}
              src={config.heroPhotoSrc}
              aria-label={config.heroPhotoAlt}
              autoPlay
              loop
              muted
              playsInline
              onLoadedMetadata={(e) => {
                e.currentTarget.playbackRate = 0.8;
              }}
              className="w-full h-full object-cover object-[center_65%] transform scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-b from-stone-950/45 via-stone-900/20 to-[#FAF8F5]" />
            <div className="absolute inset-0 bg-radial-at-c from-transparent via-stone-900/15 to-stone-950/45" />
          </div>

          <motion.div
            initial={false}
            animate={
              isOpened || shouldReduceMotion
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0.4, y: 8, scale: 0.99 }
            }
            transition={{ duration: 1.2, delay: isOpened ? 0.55 : 0, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-white pt-4 sm:pt-6"
          >
            <div className="-mt-2 sm:-mt-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[11px] sm:text-xs tracking-widest uppercase mb-5 shadow-sm">
              <Heart className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
              <span className="text-amber-100/90 font-light">{config.heroBadgeText}</span>
            </div>

            <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl tracking-[-0.02em] font-light mb-3 drop-shadow-lg text-white">
              {config.coupleNames}
            </h1>

            <p className="font-serif text-xl sm:text-3xl font-light tracking-widest uppercase text-amber-300 mt-2 mb-8 drop-shadow-md">
              {config.weddingDateLocation}
            </p>

            {/* Countdown */}
            <div className="w-full max-w-2xl mb-10">
              <Countdown />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link
                href={config.primaryCtaHref}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full text-xs uppercase tracking-[0.16em] font-medium bg-[#FAF8F5] text-[#1D211C] hover:bg-white transition-all shadow-lg"
              >
                <span>{config.primaryCtaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={config.secondaryCtaHref}
                className="px-8 py-3.5 rounded-full text-xs uppercase tracking-[0.16em] font-medium bg-white/15 backdrop-blur-md border border-white/40 text-white hover:bg-white/25 transition-all"
              >
                {config.secondaryCtaLabel}
              </a>
            </div>
          </motion.div>
        </section>

        {/* 3. Split Invitation Block + Couple Photo */}
        <section className="py-20 sm:py-28 bg-[#FAF8F5]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <EditorialReveal className="lg:col-span-6 space-y-6">
                <span className="text-[11px] uppercase tracking-[0.25em] text-[#7E9062] font-medium block">
                  {config.invitationEyebrow}
                </span>

                <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#1D211C] tracking-[-0.02em] leading-[1.06] font-normal">
                  {config.invitationTitle}
                </h2>

                <div className="w-14 h-px bg-[#1D211C]/20" />

                <p className="text-base sm:text-lg text-[#5F635B] font-light leading-relaxed">
                  {config.invitationBody}
                </p>

                <p className="text-xs uppercase tracking-[0.18em] text-[#153B1D] font-medium pt-2 border-t border-[#1D211C]/10">
                  {config.invitationHighlight}
                </p>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Link href="/rsvp" className="btn-editorial">
                    <span>Confirmar Presença</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link href="/faq" className="btn-outline-editorial">
                    <span>Perguntas Frequentes</span>
                  </Link>
                </div>
              </EditorialReveal>

              <EditorialReveal delay={0.1} className="lg:col-span-6">
                <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden border border-[#1D211C]/12 bg-[#F2EEE7]">
                  <Image
                    src={config.couplePhotoSrc}
                    alt={config.couplePhotoAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center"
                  />
                </div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#8C9086] mt-3 text-right">
                  {config.couplePhotoCaption}
                </p>
              </EditorialReveal>
            </div>
          </div>
        </section>

        {/* Remaining Wedding Page Sections */}
        {children}
      </div>
    </>
  );
}
