import { FiArrowUpRight } from 'react-icons/fi';
import { CONTACT, telHref } from '../content/contact';

const MapSection = () => (
  <section className="ct-section grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-center" aria-labelledby="location-heading">
    <div>
      <h2 id="location-heading">Visit us</h2>
      <p className="mt-4 text-forest/70">Our head office is in {CONTACT.place}.</p>
      <ul className="mt-6 space-y-2 text-forest/80">
        <li><a className="hover:text-brand underline underline-offset-4" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
        <li><a className="hover:text-brand underline underline-offset-4 tabular-nums" href={telHref(CONTACT.phone)}>{CONTACT.phone}</a></li>
      </ul>
      <a className="ct-text-action mt-4 text-[var(--ct-bronze)] underline" target="_blank" rel="noopener noreferrer"
        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.place)}`}>
        Get directions <FiArrowUpRight aria-hidden="true" />
      </a>
    </div>

    <div className="h-80 md:h-[28rem] rounded-2xl overflow-hidden">
      <iframe
        title={`Map of ${CONTACT.place}`}
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127066.69829098516!2d-0.2630934!3d5.5912134!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf9084b2b7a773%3A0xbed14ed8650e2dd3!2sAccra%2C%20Ghana!5e0!3m2!1sen!2sus!4v1640000000000!5m2!1sen!2sus"
        width="100%" height="100%" style={{ border: 0 }} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  </section>
);

export default MapSection;
