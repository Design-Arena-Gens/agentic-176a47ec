'use client';

import Image from 'next/image';
import { useState } from 'react';

type ImageCardProps = {
  title: string;
  description: string;
  file: string;
  accent?: string;
};

export function ImageCard({ title, description, file, accent = '#5C6CFF' }: ImageCardProps) {
  const [isHovering, setHovering] = useState(false);

  return (
    <article
      className="group relative overflow-hidden rounded-3xl border border-white/60 bg-white/70 p-6 shadow-[0_18px_60px_rgba(126,139,255,0.18)] backdrop-blur-md transition-transform duration-500 hover:-translate-y-2 hover:shadow-[0_24px_80px_rgba(100,115,255,0.24)]"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <div
        className="absolute inset-x-0 top-0 h-1 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: accent }}
      />
      <div className="relative mb-6 overflow-hidden rounded-2xl bg-gradient-to-br from-brand-primary/10 via-white to-brand-accent/10">
        <Image
          src={`/images/${file}`}
          alt={title}
          width={960}
          height={640}
          priority
          className="h-full w-full origin-center rounded-2xl object-cover object-center transition-transform duration-[750ms] group-hover:scale-[1.04]"
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500"
          style={{
            background: 'radial-gradient(circle at top right, rgba(255,255,255,0.65), transparent 55%)'
          }}
        />
      </div>
      <h3 className="font-display text-xl font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm text-slate-600">{description}</p>
      <div className="mt-6 flex items-center gap-3">
        <a
          href={`/images/${file}`}
          download
          className="relative flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-transform duration-300 hover:-translate-y-0.5"
          style={{ boxShadow: `0 16px 40px ${accent}33` }}
        >
          <span className="inline-flex h-2 w-2 rounded-full" style={{ backgroundColor: accent }} />
          Download
        </a>
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.28em] text-slate-500">
          <span className={`transition-opacity duration-500 ${isHovering ? 'opacity-90' : 'opacity-30'}`}>SVG</span>
          <span className="h-px w-6 bg-slate-300" />
          <span>3000 x 2000</span>
        </div>
      </div>
    </article>
  );
}
