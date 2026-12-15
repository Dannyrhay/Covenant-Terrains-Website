import { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { CONTACT, telHref } from '../content/contact';
import contactHero from '../assets/images/contact-hero.webp';
import contactHeroSmall from '../assets/images/contact-hero-800.webp';


const fieldClass = 'w-full rounded-xl border border-forest/15 bg-white px-4 py-3 text-forest placeholder:text-forest/40 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 transition-colors';

const Contact = () => {
  const [status, setStatus] = useState('idle');

  // Netlify Forms: the hidden twin of this form in index.html lets Netlify detect it at deploy time.
  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString(),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return (
    <div className="bg-paper">
      <SEO title="Contact" description="Get in touch with Covenant Terrains about Obsidian, land or our property services." path="/contact" />

      <header className="ct-photo-hero">
        {/* Original contact image, self-hosted: a separate image host was slowing first paint on phones */}
        <img src={contactHero} srcSet={`${contactHeroSmall} 800w, ${contactHero} 1920w`} sizes="100vw" alt="" fetchPriority="high" />
        {/* The photo already reads "Contact us"; keep the heading for screen readers and search only */}
        <h1 className="sr-only">Contact us</h1>
      </header>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6 md:px-8 lg:px-16 grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-12 lg:gap-16">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl text-forest">Send us a message</h2>
            <p className="mt-3 max-w-prose text-forest/70">Ask about Obsidian, a plot of land or any of our services. We reply by email.</p>

            <form name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={handleSubmit} className="mt-8 space-y-5">
              <input type="hidden" name="form-name" value="contact" />
              <p hidden><label>Leave this empty <input name="bot-field" /></label></p>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-forest mb-2">Full name</label>
                <input id="name" name="name" type="text" autoComplete="name" required className={fieldClass} />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-forest mb-2">Email</label>
                <input id="email" name="email" type="email" autoComplete="email" required className={fieldClass} />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-forest mb-2">Message</label>
                <textarea id="message" name="message" rows="6" required className={`${fieldClass} resize-y`} />
              </div>
              <button type="submit" disabled={status === 'sending'}
                className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-forest text-paper font-medium hover:bg-brand disabled:opacity-60 transition-colors">
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>
              <p className="text-sm text-forest/70">We use your details only to reply. See our <Link className="underline underline-offset-4 hover:text-brand" to="/privacy">privacy policy</Link>.</p>
              <p role="status" className="text-sm min-h-5">
                {status === 'sent' && <span className="text-brand">Thank you, your message has been sent. We will reply by email.</span>}
                {status === 'error' && <span className="text-red-700">Your message could not be sent. Please email us at <a className="underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.</span>}
              </p>
            </form>
          </div>

          <aside className="space-y-8">
            <div>
              <h2 className="font-serif text-2xl text-forest">Visit or call</h2>
              <dl className="mt-4 space-y-3 text-forest/80">
                <div><dt className="text-sm text-forest/70">Office</dt><dd>{CONTACT.place}</dd></div>
                <div><dt className="text-sm text-forest/70">Email</dt><dd><a className="hover:text-brand underline underline-offset-4" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></dd></div>
                <div><dt className="text-sm text-forest/70">Phone</dt><dd><a className="hover:text-brand underline underline-offset-4 tabular-nums" href={telHref(CONTACT.phone)}>{CONTACT.phone}</a></dd></div>
              </dl>
            </div>
            <div className="h-56 md:h-64 rounded-2xl overflow-hidden">
              <iframe
                title="Map of Accra, Ghana"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127066.69829098516!2d-0.2630934!3d5.5912134!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf9084b2b7a773%3A0xbed14ed8650e2dd3!2sAccra%2C%20Ghana!5e0!3m2!1sen!2sus!4v1640000000000!5m2!1sen!2sus"
                width="100%" height="100%" style={{ border: 0 }} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};

export default Contact;
