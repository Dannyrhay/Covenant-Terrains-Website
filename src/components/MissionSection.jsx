import { Link } from 'react-router-dom';
import { mediaUrl } from '../content/development';
import { MISSION } from '../content/about';

export default function MissionSection() {
  return <section className="ct-section ct-mission">
    <figure><img src={mediaUrl('block-plan', '-1440.webp')} alt="Aerial visualisation of the proposed street layout at Obsidian" loading="lazy"
      srcSet={[640, 960, 1440].map(w => mediaUrl('block-plan', `-${w}.webp`) + ` ${w}w`).join(', ')} sizes="(min-width: 651px) 58vw, 100vw" />
      <figcaption>Obsidian block plan</figcaption></figure>
    <div><h2>Our mission</h2><p>{MISSION}</p>
      <Link className="ct-text-action" to="/about">About Covenant Terrains</Link></div>
  </section>;
}
