import SEO from '../components/SEO';
import { CONTACT } from '../content/contact';

// Describes what the site does today. Update it when analytics, cookies or new forms are added.
const UPDATED = '14 December 2026';

const Section = ({ title, children }) => (
  <section className="mt-10">
    <h2 className="font-serif text-2xl md:text-3xl text-forest">{title}</h2>
    <div className="mt-3 space-y-3 leading-relaxed text-forest/75">{children}</div>
  </section>
);

export default function Privacy() {
  const email = <a className="underline underline-offset-4 hover:text-brand" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>;
  return (
    <article className="container mx-auto px-6 md:px-8 lg:px-16 pt-32 pb-20 max-w-3xl">
      <SEO title="Privacy policy" description="How Covenant Terrains collects and uses personal information through this website." path="/privacy" />
      <h1 className="font-serif text-4xl md:text-6xl text-forest">Privacy policy</h1>
      <p className="mt-4 text-sm text-forest/50">Last updated {UPDATED}</p>

      <Section title="Who we are">
        <p>Covenant Terrains is a real estate company based in {CONTACT.place}. We are responsible for the personal information collected through this website. You can reach us at {email}.</p>
      </Section>

      <Section title="What we collect">
        <p>When you use the contact form we receive your name, your email address and your message. If you email or call us, we receive the details you share.</p>
        <p>We do not use analytics or advertising cookies, and we do not ask for payment details on this website.</p>
      </Section>

      <Section title="How we use it">
        <p>We use your details only to reply to your enquiry and to follow up on it. We do not sell your information or share it for marketing.</p>
      </Section>

      <Section title="Services that handle your data">
        <ul className="list-disc pl-5 space-y-2">
          <li><strong className="font-medium text-forest">Netlify</strong> hosts this website and stores contact form messages. Like most web hosts, it records technical data such as IP addresses to deliver the site and keep it secure.</li>
          <li><strong className="font-medium text-forest">Google Fonts</strong> supplies the typefaces, so your browser connects to Google when a page loads.</li>
          <li><strong className="font-medium text-forest">Google Maps</strong> shows our location on the home and contact pages. Google may set cookies when the map loads.</li>
          <li><strong className="font-medium text-forest">Cloudinary</strong> delivers some images.</li>
        </ul>
        <p>These providers may process data outside Ghana. Each has its own privacy policy.</p>
      </Section>

      <Section title="How long we keep it">
        <p>We keep enquiries for as long as we need them to respond and follow up, then delete them.</p>
      </Section>

      <Section title="Your rights">
        <p>Under Ghana&apos;s Data Protection Act, 2012 (Act 843) you can ask to see the personal information we hold about you, ask us to correct or delete it, and object to how we use it. Email {email} and we will respond.</p>
        <p>If you are not satisfied with our answer, you can complain to the Data Protection Commission of Ghana.</p>
      </Section>

      <Section title="Changes">
        <p>We will update this page if the way we handle personal information changes, and change the date at the top.</p>
      </Section>
    </article>
  );
}
