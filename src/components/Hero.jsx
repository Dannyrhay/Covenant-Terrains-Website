import { FiArrowUpRight, FiPause, FiPlay } from 'react-icons/fi';
import { useEstateIntro } from './SplashPage';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { mediaUrl } from '../content/development';

const portraitQuery = '(max-aspect-ratio: 1/1)';

export default function Hero() {
  const { open: intro } = useEstateIntro();
  const player = useRef(null);
  const [portrait, setPortrait] = useState(() => window.matchMedia(portraitQuery).matches);
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [failed, setFailed] = useState(false);
  const cut = portrait ? 'hero-portrait' : 'hero-landscape';

  useEffect(() => {
    const layout = window.matchMedia(portraitQuery);
    const update = () => setPortrait(layout.matches);
    layout.addEventListener('change', update);
    return () => layout.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const video = player.current;
    if (intro) {
      video.pause();
      return;
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = true;
    // Loops while on screen; stays still for reduced motion, data saver, a hidden tab or a manual pause.
    const sync = () => {
      const still = reduced.matches || navigator.connection?.saveData;
      video.poster = mediaUrl(cut, still ? '-still.jpg' : '-first.jpg');
      if (still || userPaused || !visible || document.hidden) video.pause();
      else video.play().catch(() => {});
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(video);
    reduced.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      reduced.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, [cut, intro, userPaused]);

  return <section className="ct-hero" aria-labelledby="estate-film-title">
    <h1 className="sr-only" id="estate-film-title">Obsidian by Covenant Terrains</h1>
    <video ref={player} muted loop playsInline preload="none" aria-hidden="true"
      onLoadedMetadata={() => setFailed(false)} onError={() => setFailed(true)}
      onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
      poster={mediaUrl(cut, '-first.jpg')} src={mediaUrl(cut, '.mp4')} />
    <div className="ct-cinema-footer">
      <div><p>Obsidian &middot; From the ground up</p>
        <Link className="ct-cinema-link" to="/listings">Explore Obsidian <FiArrowUpRight aria-hidden="true" /></Link></div>
      {!intro && !failed && <div className="ct-cinema-controls">
        <button type="button" className="ct-film-toggle" onClick={() => setUserPaused(playing)}
          aria-label={playing ? 'Pause film' : 'Play film'}>
          {playing ? <FiPause aria-hidden="true" /> : <FiPlay aria-hidden="true" />}
        </button>
      </div>}
    </div>
  </section>;
}
