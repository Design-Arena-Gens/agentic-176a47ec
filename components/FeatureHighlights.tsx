const HIGHLIGHTS = [
  {
    title: 'Consistent styling',
    description: 'Every composition shares a modern gradient aesthetic so your product feels instantly premium across touch points.'
  },
  {
    title: 'High-resolution SVGs',
    description: 'Scalable illustrations render sharply on retina displays and can be recolored or tweaked for any campaign.'
  },
  {
    title: 'Tailored focal points',
    description: 'Strategic lighting and framing place your product front-and-center for hero sections, ads and pitch decks.'
  }
];

export function FeatureHighlights() {
  return (
    <section className="mx-auto w-full max-w-5xl px-6 pb-12">
      <div className="grid gap-8 md:grid-cols-3">
        {HIGHLIGHTS.map((highlight) => (
          <article
            key={highlight.title}
            className="rounded-3xl border border-white/60 bg-white/70 p-6 text-left shadow-[0_14px_45px_rgba(90,105,255,0.12)] backdrop-blur"
          >
            <h3 className="font-display text-lg font-semibold text-slate-900">{highlight.title}</h3>
            <p className="mt-3 text-sm text-slate-600">{highlight.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
