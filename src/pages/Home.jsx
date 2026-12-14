import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import MissionSection from '../components/MissionSection';
import ConsultingCta from '../components/ConsultingCta';
import MapSection from '../components/MapSection';
import SEO from '../components/SEO';
import ProjectImage from '../components/ProjectImage';
import { ranges } from '../content/development';

export default function Home() {
  return <><SEO title="Home" description="Explore Obsidian, the first Covenant Terrains residential development." path="/" />
    <Hero />
    <section className="ct-section ct-feature-chapter" id="home-designs" aria-labelledby="home-designs-heading"><div className="ct-intro"><h2 id="home-designs-heading">Obsidian</h2>
      <Link className="ct-text-action" to="/listings">View the block plan <FiArrowRight aria-hidden="true" /></Link></div>
      <p className="ct-lede">Our first residential development. Explore the three home designs through architectural visualisations.</p>
      <div className="ct-range-grid">{ranges.map(range =>
        <Link key={range.id} className="ct-range" to={'/listings?range=' + range.id}>
          <ProjectImage view={range.views[0]} context={range.name} sizes="(min-width: 800px) 31vw, 100vw" />
          <h3>{range.name}<FiArrowUpRight aria-hidden="true" /></h3>
        </Link>)}</div>
    </section><MissionSection /><ConsultingCta /><MapSection /></>;
}
