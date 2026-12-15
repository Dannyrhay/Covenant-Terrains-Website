import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowUp } from 'react-icons/fi';
import { NAV_ITEMS } from '../content/navigation';
import { CONTACT, SOCIAL_LINKS, telHref } from '../content/contact';

const linkClass = 'text-white/70 hover:text-[#d2b07f] transition-colors';
const headingClass = 'text-[13px] font-medium text-white/50 mb-4';

const Footer = () => {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const checkScrollTop = () => setShowScroll(window.scrollY > 400);
    window.addEventListener('scroll', checkScrollTop);
    return () => window.removeEventListener('scroll', checkScrollTop);
  }, []);

  return (
    <>
      <footer className="relative bg-forest text-white">
        {/* Signature: the logo's terrain bands rising into the footer */}
        <svg className="absolute bottom-full left-0 w-full h-12 md:h-16" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
          <path fill="#c99a63" d="M0 44C200 14 380 8 560 30S900 36 1080 22S1340 20 1440 30V80H0Z" />
          <path fill="#10453b" d="M0 60C240 34 460 40 700 56S1120 36 1440 44V80H0Z" />
          <path fill="#0f1f1a" d="M0 74C300 62 640 78 900 72S1300 64 1440 68V80H0Z" />
        </svg>

        <div className="container mx-auto px-6 md:px-8 lg:px-16 pt-16 pb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-12">
            <div>
              <Link to="/" className="inline-flex items-center gap-4">
                <img src="/brand/emblem.svg" alt="" width="260" height="300" className="h-14 w-auto" />
                <span>
                  <span className="block font-display text-2xl font-semibold leading-tight">Covenant Terrains</span>
                  <span className="block text-sm text-white/60 mt-1">Building wealth from the ground up</span>
                </span>
              </Link>
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">
                Homes and land in planned developments across Ghana, starting with Obsidian.
              </p>
            </div>

            <nav aria-label="Footer">
              <h2 className={headingClass}>Explore</h2>
              <ul className="space-y-3 text-sm">
                {NAV_ITEMS.map(item => <li key={item.path}><Link to={item.path} className={linkClass}>{item.name}</Link></li>)}
              </ul>
            </nav>

            <div>
              <h2 className={headingClass}>Contact</h2>
              <ul className="space-y-3 text-sm">
                <li className="text-white/70">{CONTACT.place}</li>
                <li><a href={`mailto:${CONTACT.email}`} className={linkClass}>{CONTACT.email}</a></li>
                <li><a href={telHref(CONTACT.phone)} className={`${linkClass} tabular-nums`}>{CONTACT.phone}</a></li>
              </ul>
            </div>

            <div>
              <h2 className={headingClass}>Follow</h2>
              <ul className="space-y-3 text-sm">
                {SOCIAL_LINKS.map(([name, url]) =>
                  <li key={name}><a href={url} target="_blank" rel="noopener noreferrer" className={linkClass}>{name}</a></li>)}
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="container mx-auto px-6 md:px-8 lg:px-16 py-6 flex flex-wrap justify-between gap-4 text-[13px] text-white/50">
            <p>&copy; {new Date().getFullYear()} Covenant Terrains. All rights reserved</p>
            <Link to="/privacy" className="hover:text-[#d2b07f] transition-colors">Privacy policy</Link>
          </div>
        </div>
      </footer>

      {showScroll && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}
          className="fixed bottom-6 right-6 z-50 size-12 rounded-full bg-sand text-forest flex items-center justify-center shadow-lg hover:bg-[#c09a6c] transition-colors"
          aria-label="Scroll to top"
        >
          <FiArrowUp className="size-5" />
        </button>
      )}
    </>
  );
};

export default Footer;
