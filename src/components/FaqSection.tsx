import { FAQS } from '@/lib/site';
import Accent from './Accent';
import FaqAccordion from './FaqAccordion';
import FaqSchema from './FaqSchema';

export default function FaqSection() {
  return (
    <section className="section-pad bg-brand-black">
      <div className="container-x grid items-start gap-10 lg:grid-cols-[1fr_1.6fr]">
        <div className="lg:sticky lg:top-28">
          <span className="accent-bar" />
          <h2 className="heading-lg mt-5">
            <Accent>Frequently Asked Questions</Accent>
          </h2>
        </div>
        <div>
          <FaqSchema items={FAQS} />
          <FaqAccordion items={FAQS} />
        </div>
      </div>
    </section>
  );
}
