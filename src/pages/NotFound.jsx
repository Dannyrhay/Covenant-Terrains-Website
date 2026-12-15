import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

export default function NotFound() {
  return <section className="ct-section min-h-[60svh] flex flex-col justify-center">
    <SEO title="Page not found" description="This page does not exist on the Covenant Terrains website." path="/404" />
    <p className="text-sm text-forest/70">Error 404</p>
    <h1 className="mt-2 font-serif text-4xl md:text-6xl text-forest">This plot is still empty</h1>
    <p className="mt-4 max-w-prose text-forest/70">The page you were looking for does not exist or has moved.</p>
    <div className="mt-8 flex flex-wrap gap-3">
      <Link to="/" className="inline-flex items-center h-12 px-6 rounded-full bg-forest text-paper font-medium hover:bg-brand transition-colors">Back to home</Link>
      <Link to="/listings" className="inline-flex items-center h-12 px-6 rounded-full border border-forest/20 text-forest font-medium hover:bg-forest/5 transition-colors">View Obsidian</Link>
    </div>
  </section>;
}
