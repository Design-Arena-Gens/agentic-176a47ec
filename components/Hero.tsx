import Link from 'next/link';

export function Hero() {
  return (
    <section className="relative mx-auto flex w-full max-w-6xl flex-col items-center gap-10 px-6 pb-16 pt-24 text-center md:pt-28">
      <div className="absolute inset-0 -z-10 flex items-center justify-center">
        <div className="h-[420px] w-[420px] rounded-full bg-brand-accent/20 blur-3xl" />
      </div>
      <span className="rounded-full border border-brand-primary/30 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-brand-primary/80 shadow-[0_8px_30px_rgba(92,108,255,0.15)]">
        Instant visual identity kit
      </span>
      <h1 className="max-w-3xl font-display text-4xl font-semibold leading-tight text-slate-900 md:text-6xl">
        Stunning ready-to-launch product imagery in a single drop
      </h1>
      <p className="max-w-2xl text-base text-slate-600 md:text-lg">
        Give your brand a polished look without the studio session. Download a coordinated set of hero, lifestyle, packaging and collage visuals crafted for modern product launches.
      </p>
      <div className="flex flex-col items-center gap-4 sm:flex-row">
        <Link
          className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold uppercase tracking-[0.22em] text-white transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(16,18,38,0.32)]"
          href="#gallery"
        >
          View the collection
        </Link>
        <a
          href="mailto:hello@example.com"
          className="rounded-full border border-slate-900/20 bg-white/80 px-6 py-3 text-sm font-semibold uppercase tracking-[0.22em] text-slate-700 transition-transform duration-300 hover:-translate-y-0.5"
        >
          Request custom set
        </a>
      </div>
    </section>
  );
}
