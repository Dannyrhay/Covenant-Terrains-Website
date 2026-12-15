import { FiExternalLink } from 'react-icons/fi';
import projectHero from '../assets/images/projects-hero.webp';
import projectHeroSmall from '../assets/images/projects-hero-800.webp';
import { Link, useSearchParams } from 'react-router-dom';
import { ranges, blockPlan, mediaUrl } from '../content/development';
import ProjectImage from '../components/ProjectImage';
import SEO from '../components/SEO';

export default function Listings() {
  const [params] = useSearchParams();
  const range = ranges.find(item => item.id === params.get('range'));
  const views = range?.views ?? [blockPlan];
  return <><SEO title="Obsidian | Projects" description="Browse the block plan and architectural visualisations for the Obsidian development." path="/listings" />
    <header className="ct-photo-hero">
      <img src={projectHero} srcSet={`${projectHeroSmall} 800w, ${projectHero} 2400w`} sizes="100vw" alt="A street of Midrange homes at Obsidian, architectural visualisation" fetchPriority="high" />
      <h1>Projects &amp; Properties</h1>
    </header>
    <section className="ct-section ct-gallery">
      <div className="ct-gallery-title"><h2>Obsidian</h2><p>Our first residential development</p></div>
      <nav className="ct-filter" aria-label="Development views">
        <Link preventScrollReset aria-current={!range ? 'page' : undefined} to="/listings">Block plan</Link>
        {ranges.map(item => <Link preventScrollReset key={item.id} aria-current={item === range ? 'page' : undefined} to={'/listings?range=' + item.id}>{item.name}</Link>)}
      </nav><div className="ct-detail-enter" key={range?.id ?? "plan"}><div className="ct-gallery-lead"><h3>{range?.name ?? 'The block plan'}</h3>
      <p>{range?.description ?? 'An aerial view of the proposed layout, showing the relationship between the homes, streets and open space.'}</p></div>
      <p className="ct-note">AI-generated architectural visualisations</p>
      <div className="ct-views">{views.map((view,i) => <figure key={view[0]}>
        <a href={mediaUrl(view[0], '.png')} target="_blank" rel="noreferrer" aria-label={'Open original PNG of ' + view[1] + ' in a new tab'}>
          <ProjectImage view={view} context={range?.name} eager={!i} sizes={i ? '(min-width: 800px) 47vw, 100vw' : '100vw'} /></a>
        <figcaption>{view[1]}<a href={mediaUrl(view[0], '.png')} target="_blank" rel="noreferrer">Full resolution <FiExternalLink aria-hidden="true" /></a></figcaption>
      </figure>)}</div></div>
    </section></>;
}
