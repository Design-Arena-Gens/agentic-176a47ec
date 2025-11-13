import { Hero } from '@/components/Hero';
import { FeatureHighlights } from '@/components/FeatureHighlights';
import { ImageCard } from '@/components/ImageCard';

const IMAGE_PRESETS = [
  {
    title: 'Flagship Hero',
    description: 'Gradient spotlight with premium bottle silhouette, perfect for landing page hero sections.',
    file: 'product-hero.svg',
    accent: '#5C6CFF'
  },
  {
    title: 'Lifestyle Scene',
    description: 'Soft studio environment with props and balanced lighting ideal for campaigns and ads.',
    file: 'product-lifestyle.svg',
    accent: '#FF7B9C'
  },
  {
    title: 'Packaging Reveal',
    description: 'Art-directed unboxing moment showcasing labels and custom packaging inserts.',
    file: 'product-packaging.svg',
    accent: '#5968F7'
  },
  {
    title: 'Collage Mosaic',
    description: 'Modular layout for presentations, lookbooks and social carousels with layered panels.',
    file: 'product-collage.svg',
    accent: '#FF88AE'
  }
];

export default function Page() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center">
      <Hero />
      <FeatureHighlights />
      <section id="gallery" className="relative w-full bg-white/40 py-20">
        <div className="absolute inset-x-12 top-12 -z-10 h-72 rounded-3xl bg-gradient-to-r from-brand-muted via-white to-rose-100/60 blur-2xl" />
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 md:grid-cols-2">
          {IMAGE_PRESETS.map((preset) => (
            <ImageCard key={preset.file} {...preset} />
          ))}
        </div>
      </section>
      <footer className="w-full max-w-5xl px-6 pb-16 text-center text-sm text-slate-500">
        Ready for launch. Use these visuals freely or reach out for custom tailoring.
      </footer>
    </main>
  );
}
