import { mediaUrl } from '../content/development';

export default function ProjectImage({ view, context = '', sizes = '100vw', eager = false }) {
  const [id, caption] = view;
  return <img src={mediaUrl(id, '-1440.webp')}
    srcSet={[640, 960, 1440].map(w => mediaUrl(id, `-${w}.webp`) + ` ${w}w`).join(', ')}
    sizes={sizes} loading={eager ? 'eager' : 'lazy'} decoding="async"
    alt={[context, caption, 'architectural visualisation'].filter(Boolean).join(' · ')} />;
}
