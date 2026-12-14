import { Link } from 'react-router-dom';
import { mediaUrl } from '../content/development';

export default function MissionSection() {
  return <section className="ct-section ct-mission">
    <figure><img src={mediaUrl('block-plan', '-1440.webp')} alt="Aerial visualisation of the proposed street layout at Obsidian" loading="lazy" />
      <figcaption>Obsidian block plan</figcaption></figure>
    <div><h2>Our mission</h2><p>At Covenant Terrains, we start with the land. Obsidian, our first residential project, brings three home designs together around a shared street layout.</p>
      <Link className="ct-text-action" to="/about">About Covenant Terrains</Link></div>
  </section>;
}
