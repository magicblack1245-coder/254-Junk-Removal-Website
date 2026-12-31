import { Star, Quote } from 'lucide-react';
import { RevealGroup } from './ScrollFx';
import Accent from './Accent';

const TESTIMONIALS = [
  {
    quote:
      'Called in the morning about an old couch and a pile of boxes, and the crew had it loaded up that same day. Easy, no-fuss service.',
    name: 'Marcus T.',
    location: 'Ocala, FL',
  },
  {
    quote:
      'Our garage had become a storage dump. The cleanout team cleared everything out in an afternoon and I finally have my garage back.',
    name: 'Denise R.',
    location: 'Gainesville, FL',
  },
  {
    quote:
      'Fair pricing, on time, and friendly. They hauled off a washing machine and old debris from our backyard project without a scratch on the walls.',
    name: 'Carlos M.',
    location: 'Lecanto, FL',
  },
];

/**
 * Example testimonial layout using placeholder content. Replace with genuine
 * customer reviews before publishing — do not present placeholder names as real customers.
 */
export default function Testimonials() {
  return (
    <section className="section-pad bg-brand-black">
      <RevealGroup className="container-x">
        <div data-reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
          <span className="accent-bar" />
          <h2 className="heading-lg mt-4">
              <Accent>What Customers Say</Accent>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-white/70">
            Feedback from property owners we have helped across Central Florida.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <figure
              key={t.name}
              data-reveal
              className="relative flex flex-col panel p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-orange/50 hover:shadow-xl hover:shadow-brand-orange/10"
            >
              <Quote className="h-8 w-8 text-brand-orange/40" />
              <div className="mt-4 flex gap-0.5" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="h-4 w-4 fill-brand-orange text-brand-orange" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-white/80">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-6 border-t border-white/10 pt-4">
                <p className="text-sm font-bold text-white">{t.name}</p>
                <p className="text-xs text-white/50">{t.location}</p>
              </figcaption>
              <span className="absolute -top-3 right-6 rounded-full bg-brand-orange px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                {i === 0 ? 'Sample' : i === 1 ? 'Sample' : 'Sample'}
              </span>
            </figure>
          ))}
        </div>
        <p data-reveal className="mt-8 text-center text-xs text-white/40">
          Sample testimonials shown for layout purposes. Genuine customer reviews will replace these
          before launch.
        </p>
      </RevealGroup>
    </section>
  );
}
