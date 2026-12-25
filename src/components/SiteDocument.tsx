import localFont from 'next/font/local';
import '@/app/globals.css';

const plusJakartaSans = localFont({
  src: '../fonts/plus-jakarta-sans-latin.woff2',
  variable: '--font-sans',
  display: 'swap',
});

/** <html> and <body>, shared by the root layouts: src/app/[lang], src/app/(admin) and the 404 page. */
export function SiteDocument({ lang, head, children }: { lang: string; head?: React.ReactNode; children: React.ReactNode }) {
  return (
    <html lang={lang} className="dark bg-[#030303]" suppressHydrationWarning>
      {/* eslint-disable-next-line @next/next/no-head-element -- part of the root layouts */}
      <head>{head}</head>
      <body
        className={`${plusJakartaSans.variable} font-sans bg-[#030303] text-neutral-100 antialiased selection:bg-amber-400 selection:text-black min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
