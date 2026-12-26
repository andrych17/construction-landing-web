'use client';

import React, { useState, useEffect, useRef, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';
import { WwLogoMark } from '@/components/ui/ModernWwLogo';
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

// Logo di video sudah utuh sejak ±0.4s; sisanya hanya kilau cahaya. Bumper yang
// menahan konten lebih dari ±2s merugikan kunjungan pertama, jadi cukup 1.6s.
// Klip logo-intro-720.mp4 adalah potongan 2.4s tanpa audio dari logo.mp4 (2.7MB → 145KB). Cloudflare
// menyimpan /videos/ 30 hari, jadi klip baru harus memakai nama file baru.
const COUNT_MS = 900;
const HOLD_MS = 100; // jeda singkat sebelum kolom terangkat
const CURTAIN_MS = 450; // 6 kolom terangkat
const SKIP_EVENTS = ['pointerdown', 'keydown', 'wheel', 'touchstart'] as const;

const STORAGE_KEY = 'ww_preloaded';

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
  const [videoError, setVideoError] = useState(false);
  const skipped = useSyncExternalStore(noopSubscribe, readSkipped, serverSkipped);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Video sengaja tanpa autoPlay dan preload="none": elemen ini ikut ter-render
  // di HTML server untuk semua kunjungan, dan autoPlay membuat browser
  // mengunduhnya bahkan saat preloader disembunyikan CSS (sesi yang sudah
  // pernah melihatnya). Baca DOM langsung, bukan `skipped`, karena render
  // hidrasi pertama selalu memakai snapshot server (false).
  useEffect(() => {
    if (!readSkipped() && !isNotHome) videoRef.current?.play().catch(() => setVideoError(true));
  }, [isNotHome]);

  useEffect(() => {
    if (skipped || isNotHome) {
      releaseCurtain();
      return;
    }

    let timer: ReturnType<typeof setTimeout>;

    const markComplete = () => {
      setUnmounted(true);
      if (videoRef.current) {
        try {
          videoRef.current.pause();
          videoRef.current.src = '';
          videoRef.current.load();
        } catch {}
      }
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
    timer = setTimeout(lift, COUNT_MS + HOLD_MS);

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

      {/* Fullscreen Video Bumper Solid Tanpa Garis atau Celah */}
      <div
        className={`absolute inset-0 bg-[#030303] flex items-center justify-center overflow-hidden transition-opacity duration-[350ms] ease-expo ${
          isDone ? 'opacity-0' : ''
        }`}
      >
        {!videoError ? (
          <video
            src="/videos/logo-intro-720.mp4"
            ref={videoRef}
            muted
            playsInline
            preload="none"
            className="w-full h-full object-cover object-center bg-[#030303]"
            onError={() => setVideoError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-[#030303]">
            <WwLogoMark className="w-24 h-24 text-white/90 logo-wipe" />
          </div>
        )}
      </div>
    </div>
  );
}
