import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import SEO from '../components/SEO';
import servicesHero from '../assets/images/stock/services-hero.webp';
import servicesHeroSmall from '../assets/images/stock/services-hero-800.webp';
import valuationImage from '../assets/images/stock/valuation.webp';
import valuationSmall from '../assets/images/stock/valuation-720.webp';
import advisoryImage from '../assets/images/stock/advisory.webp';
import advisorySmall from '../assets/images/stock/advisory-720.webp';
import relocationImage from '../assets/images/stock/relocation.webp';
import relocationSmall from '../assets/images/stock/relocation-720.webp';
import landBankingImage from '../assets/images/stock/land-banking.webp';
import landBankingSmall from '../assets/images/stock/land-banking-720.webp';

const services = [
  {
    title: 'Property valuation',
    description: "An assessment of what your property is worth and how the local market is moving, so you can decide whether to buy, sell or hold.",
    image: valuationImage,
    small: valuationSmall,
  },
  {
    title: 'Investment advisory',
    description: 'We look for opportunities that fit your goals, weigh the likely returns and guide you through each step of the investment.',
    image: advisoryImage,
    small: advisorySmall,
  },
  {
    title: 'Relocation services',
    description: 'Help finding a new home and settling into the community, from the property search to the move itself.',
    image: relocationImage,
    small: relocationSmall,
  },
  {
    title: 'Land banking',
    description: 'We help you acquire land across Ghana for future development, with proper documentation and legal checks at every stage.',
    image: landBankingImage,
    small: landBankingSmall,
  },
];

const Services = () => (
  <div className="bg-paper">
    <SEO
      title="Services"
      description="Property valuation, investment advisory, relocation support and land banking in Ghana from Covenant Terrains."
      path="/services"
    />

    <header className="ct-photo-hero">
      <img src={servicesHero} srcSet={`${servicesHeroSmall} 800w, ${servicesHero} 2000w`} sizes="100vw" alt="" fetchPriority="high" />
      <h1>Our services</h1>
    </header>

    <section className="container mx-auto px-6 md:px-8 lg:px-16 py-16 md:py-24">
      <p className="ct-lede text-lg">Four ways we help you buy, hold and settle into property in Ghana.</p>

      <ol>
        {services.map((service, i) => (
          <li key={service.title} className="grid gap-6 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-12 md:items-center border-t border-forest/10 py-10 md:py-14">
            <img src={service.image} srcSet={`${service.small} 720w, ${service.image} 1200w`} sizes="(min-width: 768px) 42vw, calc(100vw - 3rem)" alt="" loading="lazy" decoding="async" className="w-full aspect-[3/2] object-cover rounded-2xl" />
            <div>
              <p className="text-sm text-forest/70 tabular-nums">{String(i + 1).padStart(2, '0')}</p>
              <h2 className="mt-2 font-serif text-3xl md:text-4xl text-forest">{service.title}</h2>
              <p className="mt-4 max-w-prose leading-relaxed text-forest/70">{service.description}</p>
              <Link to="/contact" className="ct-text-action mt-4 text-[var(--ct-bronze)] underline">
                Ask about {service.title.toLowerCase()} <FiArrowRight aria-hidden="true" />
              </Link>
            </div>
          </li>
        ))}
      </ol>
    </section>
  </div>
);

export default Services;
