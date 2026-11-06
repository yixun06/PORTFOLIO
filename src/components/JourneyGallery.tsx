import { useCallback, useRef, useState } from 'react';
import { ArrowUpRight, Images } from 'lucide-react';
import JourneyLightbox, { type JourneyItem } from './JourneyLightbox';

type JourneyGalleryProps = {
  items: JourneyItem[];
};

export default function JourneyGallery({ items }: JourneyGalleryProps) {
  const [selectedItem, setSelectedItem] = useState<JourneyItem | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeLightbox = useCallback(() => {
    setSelectedItem(null);
    requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  return (
    <section
      aria-labelledby="smart-pocket-journey-title"
      className="mt-8 overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-950/40 p-5 sm:p-8 lg:p-10"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5 border-b border-slate-800 pb-6">
        <div>
          <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
            <Images size={16} aria-hidden="true" />
            Project Journal
          </div>
          <h3 id="smart-pocket-journey-title" className="text-2xl font-black tracking-tight text-white sm:text-3xl">
            The Journey Behind Smart Pocket.
          </h3>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            From months of research and refinement to a proud exhibition finish. More milestones will join this living project journal over time.
          </p>
        </div>
        <span className="text-xs font-medium text-slate-400">Select a photo to view it larger</span>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
        {items.map((item, index) => (
          <article key={item.image} className="min-w-0">
            <button
              type="button"
              onClick={(event) => { triggerRef.current = event.currentTarget; setSelectedItem(item); }}
              aria-label={`View larger photo: ${item.title}`}
              className="group relative flex aspect-[4/5] w-full cursor-pointer items-center justify-center overflow-hidden rounded-2xl border border-slate-700/70 bg-slate-900/80 p-3 transition-colors hover:border-amber-400/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 sm:p-4"
            >
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="h-full w-full object-contain"
              />
              <span className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-slate-950/80 text-white transition-colors group-hover:bg-amber-300 group-hover:text-slate-950" aria-hidden="true">
                <ArrowUpRight size={20} />
              </span>
            </button>

            <div className="flex gap-4 pt-5">
              <span aria-hidden="true" className="pt-1 font-mono text-xs text-amber-400/80">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-300">{item.stage} <span className="text-slate-400">· {item.date}</span></p>
                <h4 className="mt-2 text-xl font-bold tracking-tight text-white">{item.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">{item.description}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <JourneyLightbox item={selectedItem} onClose={closeLightbox} />
    </section>
  );
}
