import { mediaUrl } from '../content/development';

export default function ProjectImage({ view, context = '', sizes = '100vw', eager = false }) {
  const [id, caption] = view;
  return <img src={mediaUrl(id, '-1440.webp')}
    srcSet={mediaUrl(id, '-640.webp') + ' 640w, ' + mediaUrl(id, '-1440.webp') + ' 1440w'}
    sizes={sizes} loading={eager ? 'eager' : 'lazy'} decoding="async"
    alt={[context, caption, 'architectural visualisation'].filter(Boolean).join(' · ')} />;
}
