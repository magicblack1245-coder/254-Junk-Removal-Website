import { useEffect, useMemo, useState } from 'react';
import { X, ChevronLeft, ChevronRight, MoveHorizontal } from 'lucide-react';
import PageHero from '@/components/PageHero';
import CtaBanner from '@/components/CtaBanner';
import { RevealGroup } from '@/components/ScrollFx';

interface GalleryItem {
  src: string;
  alt: string;
  category: string;
  beforeAfter?: [string, string];
}

const CATEGORIES = ['All', 'Junk Removal', 'Property Cleanouts', 'Furniture & Appliances', 'Debris Removal'];

const ITEMS: GalleryItem[] = [
  {
    src: '/images/work-loaded-truck.jpg',
    alt: 'Loaded junk removal truck filled with trash bags and household junk',
    category: 'Junk Removal',
  },
  {
    src: '/images/work-household-junk.jpg',
    alt: 'Household junk and boxes collected for removal',
    category: 'Junk Removal',
  },
  {
    src: '/images/work-sofa-outdoor.jpg',
    alt: 'Unwanted sofa set outside a property awaiting junk removal',
    category: 'Junk Removal',
  },
  {
    src: '/images/work-garage-cleanout.jpg',
    alt: 'Cluttered garage before a garage cleanout service',
    category: 'Property Cleanouts',
    beforeAfter: ['/images/work-garage-cleanout.jpg', '/images/work-clean-garage.jpg'],
  },
  {
    src: '/images/work-cluttered-room.jpg',
    alt: 'Cluttered room packed with belongings during a residential cleanout',
    category: 'Property Cleanouts',
  },
  {
    src: '/images/work-clean-garage.jpg',
    alt: 'Clean organized garage after a full cleanout',
    category: 'Property Cleanouts',
  },
  {
    src: '/images/work-furniture-removal.jpg',
    alt: 'Old furniture being carried out for removal',
    category: 'Furniture & Appliances',
  },
  {
    src: '/images/work-couch-carry.jpg',
    alt: 'Crew carrying a couch out during a furniture removal job',
    category: 'Furniture & Appliances',
  },
  {
    src: '/images/work-appliance-haul.jpg',
    alt: 'Old appliances hauled away for disposal',
    category: 'Furniture & Appliances',
  },
  {
    src: '/images/work-washer-dryer.jpg',
    alt: 'Washer and dryer being handled during appliance removal',
    category: 'Furniture & Appliances',
  },
  {
    src: '/images/work-debris-pile.jpg',
    alt: 'Pile of debris from a property cleanup project',
    category: 'Debris Removal',
  },
  {
    src: '/images/work-yard-debris.jpg',
    alt: 'Yard debris bagged and ready for hauling',
    category: 'Debris Removal',
  },
  {
    src: '/images/work-rubble-fence.jpg',
    alt: 'Rubble and construction debris collected for removal',
    category: 'Debris Removal',
  },
  {
    src: '/images/work-yard-bags.jpg',
    alt: 'Outdoor debris cleanup in progress',
    category: 'Debris Removal',
  },
];

function Lightbox({
  items,
  index,
  onClose,
}: {
  items: GalleryItem[];
  index: number;
  onClose: () => void;
}) {
  const [current, setCurrent] = useState(index);
  const item = items[current];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setCurrent((c) => (c + 1) % items.length);
      if (e.key === 'ArrowLeft') setCurrent((c) => (c - 1 + items.length) % items.length);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [items.length, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-[95] flex items-center justify-center bg-black/95 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Image lightbox"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close lightbox"
        className="absolute right-4 top-4 rounded-full border border-white/20 p-2.5 text-white transition-colors hover:border-brand-orange hover:text-brand-orange"
      >
        <X className="h-5 w-5" />
      </button>
      <button
        type="button"
        aria-label="Previous image"
        onClick={(e) => {
          e.stopPropagation();
          setCurrent((c) => (c - 1 + items.length) % items.length);
        }}
        className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full border border-white/20 p-2.5 text-white transition-colors hover:border-brand-orange hover:text-brand-orange sm:left-6"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        aria-label="Next image"
        onClick={(e) => {
          e.stopPropagation();
          setCurrent((c) => (c + 1) % items.length);
        }}
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full border border-white/20 p-2.5 text-white transition-colors hover:border-brand-orange hover:text-brand-orange sm:right-6"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
      <figure className="max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <img
          src={item.src}
          alt={item.alt}
          className="max-h-[80vh] w-auto rounded-[1.5rem] object-contain"
        />
        <figcaption className="mt-3 text-center text-sm text-white/70">{item.alt}</figcaption>
      </figure>
    </div>
  );
}

function BeforeAfter({ before, after, alt }: { before: string; after: string; alt: string }) {
  return (
    <div className="group relative aspect-[4/3] overflow-hidden rounded-[1.5rem] border border-white/10">
      <img
        src={before}
        alt={`${alt} — before`}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500 group-hover:opacity-0"
      />
      <img
        src={after}
        alt={`${alt} — after`}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 to-transparent p-3 text-xs font-bold uppercase tracking-wide">
        <span className="rounded bg-brand-orange px-2 py-1 text-white">Before</span>
        <MoveHorizontal className="h-4 w-4 text-white" />
        <span className="rounded bg-white px-2 py-1 text-brand-black">After</span>
      </div>
    </div>
  );
}

export default function Gallery() {
  const [active, setActive] = useState('All');
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = useMemo(
    () => (active === 'All' ? ITEMS : ITEMS.filter((i) => i.category === active)),
    [active]
  );

  return (
    <>
      <PageHero
        heading="See the Difference a Clean Space Makes"
        subheading="A look at the junk removal, cleanout, and hauling work we take on across Central Florida."
        image="/images/work-dump-truck.jpg"
        alt="Dump truck at a property cleanup site"
      />

      <section className="section-pad bg-brand-black">
        <RevealGroup className="container-x">
          <div data-reveal className="flex flex-wrap justify-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActive(cat)}
                aria-pressed={active === cat}
                className={`rounded-full px-5 py-2.5 text-sm font-bold transition-all ${
                  active === cat
                    ? 'bg-brand-orange text-white shadow-lg shadow-brand-orange/25'
                    : 'border border-white/20 text-white/70 hover:border-brand-orange hover:text-brand-orange'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, i) => (
              <figure key={item.src + item.alt} data-reveal className="group">
                <button
                  type="button"
                  onClick={() => setLightbox(i)}
                  className="block w-full overflow-hidden rounded-[1.5rem] border border-white/10 transition-all hover:border-brand-orange/60"
                  aria-label={`Open image: ${item.alt}`}
                >
                  {item.beforeAfter ? (
                    <BeforeAfter before={item.beforeAfter[0]} after={item.beforeAfter[1]} alt={item.alt} />
                  ) : (
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={item.src}
                        alt={item.alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    </div>
                  )}
                </button>
                <figcaption className="mt-3 px-1 text-sm text-white/60">
                  <span className="mr-2 inline-block rounded bg-brand-charcoal px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-brand-orange">
                    {item.category}
                  </span>
                  {item.alt}
                </figcaption>
              </figure>
            ))}
          </div>
          <p data-reveal className="mt-10 text-center text-xs text-white/40">
            Project photos shown are representative of our typical work. Genuine 254 Junk Removal job
            photos will replace these as they become available.
          </p>
        </RevealGroup>
      </section>

      {lightbox !== null && (
        <Lightbox items={filtered} index={lightbox} onClose={() => setLightbox(null)} />
      )}

      <CtaBanner heading="Let's Clear Your Space Next" />
    </>
  );
}
