'use client';

import React, { useState, useEffect, useRef, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';
import { WW_LOGO_PATH } from '@/components/ui/ModernWwLogo';
import { barePath } from '@/lib/locale';

const COLUMNS = 6;

function ShutterColumns({ lifted }: { lifted: boolean }) {
  return (
    <div aria-hidden="true" className="absolute inset-0 flex">
      {Array.from({ length: COLUMNS }, (_, i) => (
        <div
          key={i}
          style={{ transitionDelay: `${i * 30}ms` }}
          className={`relative h-full flex-1 bg-[#060606] border-r border-white/[0.05] last:border-r-0 transition-transform duration-[450ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
            lifted ? '-translate-y-full' : ''
          }`}
        >
          <span className="absolute inset-x-0 top-0 h-px bg-amber-400/70" />
          <span className="absolute inset-x-0 bottom-0 h-px bg-amber-400/70" />
        </div>
      ))}
    </div>
  );
}

// The intro is CSS and inline SVG, so it starts with the first paint, before any script has loaded.
// Holding the page back longer than about 1.5 s hurts a first visit.
const INTRO_MS = 1500; // the light has passed over the emblem (.intro-sheen in globals.css)
const CURTAIN_MS = 450; // 6 kolom terangkat
const SKIP_EVENTS = ['pointerdown', 'keydown', 'wheel', 'touchstart'] as const;

const STORAGE_KEY = 'ww_preloaded';

// The left half of the emblem as lines that start at the ground; the right half is mirrored.
// They only mask the emblem, so they are wider than its lines and need not match exactly.
const GROWTH_LINES = [
  { d: 'M116 520V205C116 172 145 152 192 146', delay: 0 },
  { d: 'M165 505H125C95 490 67 462 67 430V70C67 40 35 8 -8 2', delay: 80 },
  { d: 'M225 508C205 498 166 475 166 440V88C166 66 200 50 238 26', delay: 160 },
];

// Dust: zero-length strokes with round caps draw as dots. The seed is fixed so server and browser agree.
const DUST = (() => {
  let seed = 20261226;
  const next = (max: number) => {
    seed = (seed * 48271) % 2147483647;
    return Math.floor((seed / 2147483647) * max);
  };
  return [
    { count: 90, size: 2, opacity: 0.5 },
    { count: 45, size: 3.5, opacity: 0.4 },
    { count: 14, size: 9, opacity: 0.1 },
  ].map(({ count, ...look }) => ({
    ...look,
    d: Array.from({ length: count }, () => `M${next(1600)} ${next(900)}h0`).join(''),
  }));
})();

/** A dark studio with drifting dust: the silver emblem is drawn, then a warm light from the left passes over it. */
function EmblemScene() {
  const lines = GROWTH_LINES.map(({ d, delay }) => (
    <path key={d} d={d} pathLength={1} className="intro-grow" style={{ animationDelay: `${delay}ms` }} />
  ));
  return (
    <>
      <div className="intro-light absolute inset-0" />
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        className="intro-dust absolute inset-0 h-full w-full"
      >
        <g stroke="#fff" strokeLinecap="round">
          {DUST.map(({ d, size, opacity }) => (
            <path key={size} d={d} strokeWidth={size} strokeOpacity={opacity} />
          ))}
        </g>
      </svg>
      <svg viewBox="0 0 378 512" fill="none" className="intro-emblem relative h-[36svh] w-auto">
        <defs>
          <path id="ww-shape" d={WW_LOGO_PATH} fillRule="evenodd" clipRule="evenodd" />
          <clipPath id="ww-clip">
            <use href="#ww-shape" />
          </clipPath>
          <linearGradient id="ww-silver" x2="0" y2="1">
            <stop stopColor="#f2f2f0" />
            <stop offset="0.55" stopColor="#d2d2d0" />
            <stop offset="1" stopColor="#9b9b99" />
          </linearGradient>
          <linearGradient id="ww-sheen">
            <stop stopColor="#ffb648" stopOpacity="0" />
            <stop offset="0.45" stopColor="#ffc25e" />
            <stop offset="0.55" stopColor="#fff3dc" />
            <stop offset="1" stopColor="#ffb648" stopOpacity="0" />
          </linearGradient>
          <mask id="ww-growth" maskUnits="userSpaceOnUse" x="0" y="0" width="378" height="512">
            <g stroke="#fff" strokeWidth="48">
              {lines}
              <g transform="matrix(-1 0 0 1 378 0)">{lines}</g>
            </g>
          </mask>
        </defs>
        <use href="#ww-shape" fill="url(#ww-silver)" mask="url(#ww-growth)" />
        <g clipPath="url(#ww-clip)">
          <path d="M-270 0H-10L-70 512H-330Z" fill="url(#ww-sheen)" className="intro-sheen" />
        </g>
      </svg>
    </>
  );
}

// Melepas jeda animasi masuk hero (lihat html[data-curtain] di globals.css).
const releaseCurtain = () => delete document.documentElement.dataset.curtain;

// Skrip inline di layout sudah memasang class ini untuk sesi yang pernah melihat
// preloader, halaman selain beranda, dan prefers-reduced-motion. Snapshot server = false
// supaya hidrasi cocok dengan HTML server, lalu React langsung render ulang.
const noopSubscribe = () => () => {};
const readSkipped = () =>
  document.documentElement.classList.contains('ww-preloaded') ||
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const serverSkipped = () => false;

export default function ArchitecturalPreloader() {
  const isNotHome = barePath(usePathname()) !== '/';
  const [isDone, setIsDone] = useState(false);
  const [unmounted, setUnmounted] = useState(false);
  const skipped = useSyncExternalStore(noopSubscribe, readSkipped, serverSkipped);
  const introRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (skipped || isNotHome) {
      releaseCurtain();
      return;
    }

    let timer: ReturnType<typeof setTimeout>;

    const markComplete = () => {
      setUnmounted(true);
      try {
        sessionStorage.setItem(STORAGE_KEY, '1');
        document.documentElement.classList.add('ww-preloaded');
      } catch {}
    };

    // Dipanggil sekali: oleh timer, atau lebih awal saat pengunjung klik / tap /
    // scroll / tekan tombol — bumper tidak boleh menahan orang yang ingin masuk.
    const lift = () => {
      SKIP_EVENTS.forEach((ev) => window.removeEventListener(ev, lift));
      clearTimeout(timer);
      releaseCurtain();
      setIsDone(true);
      timer = setTimeout(markComplete, CURTAIN_MS);
    };

    SKIP_EVENTS.forEach((ev) => window.addEventListener(ev, lift, { passive: true }));
    // Wait only for what is left: on a slow phone the drawing is already done when React starts.
    const played = Number(introRef.current?.getAnimations({ subtree: true })[0]?.currentTime ?? 0);
    timer = setTimeout(lift, Math.max(0, INTRO_MS - played));

    return () => {
      SKIP_EVENTS.forEach((ev) => window.removeEventListener(ev, lift));
      clearTimeout(timer);
    };
  }, [skipped, isNotHome]);

  if (skipped || unmounted || isNotHome) return null;

  return (
    <div
      id="ww-architectural-preloader"
      className={`fixed inset-0 z-[9999] overflow-hidden ${
        isDone ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
      role="status"
      aria-live="polite"
      aria-label="Memuat Wonderful Works Construction"
    >
      {/* Kolom struktural yang sama dengan transisi antar-halaman: terangkat bertahap. */}
      <ShutterColumns lifted={isDone} />

      <div
        ref={introRef}
        aria-hidden="true"
        className={`intro-studio absolute inset-0 flex items-center justify-center transition-opacity duration-[350ms] ease-expo ${
          isDone ? 'opacity-0' : ''
        }`}
      >
        <EmblemScene />
      </div>
    </div>
  );
}
