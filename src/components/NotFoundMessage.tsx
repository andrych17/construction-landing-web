/* eslint-disable @next/next/no-html-link-for-pages -- the 404 page has another root layout than the home pages, so these are plain links */
const link = 'border border-white/20 px-5 py-3 font-mono text-xs tracking-wider text-white transition-colors hover:border-amber-400 hover:text-amber-400';

/** Speaks both languages: an unknown address does not say which one the visitor reads. */
export function NotFoundMessage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="font-display text-3xl font-bold text-white sm:text-5xl">Halaman tidak ditemukan</h1>
      <p lang="en" className="text-neutral-400">This page could not be found.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <a href="/" className={link}>Ke beranda</a>
        <a href="/en" hrefLang="en" lang="en" className={link}>Go to the home page</a>
      </div>
    </main>
  );
}
