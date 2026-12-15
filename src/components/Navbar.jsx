import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import { NAV_ITEMS } from "../content/navigation";

const logoImage = '/brand/emblem.svg';

const HERO_PATHS = ["/", "/about", "/services", "/listings", "/contact"];

const OVER_HERO = {
  header: 'bg-transparent border-transparent',
  brand: 'text-white',
  tagline: 'text-white/70',
  link: 'text-white/80 hover:text-white',
  active: 'bg-white/20 text-white',
  pill: 'bg-white/10 border-white/15 backdrop-blur-md',
  menu: 'bg-white/10 border-white/20',
  menuLink: 'text-white/80 hover:bg-white/10 hover:text-white',
  menuActive: 'bg-white/20 text-white',
};

const ON_PAPER = {
  // No backdrop blur here: it would stop the glass menu below from blurring the page.
  header: 'bg-paper/95 border-forest/10',
  brand: 'text-forest',
  tagline: 'text-forest/70',
  link: 'text-forest/70 hover:text-forest',
  active: 'bg-forest text-paper',
  pill: 'bg-forest/5 border-forest/10',
  menu: 'bg-white/60 border-forest/10',
  menuLink: 'text-forest/75 hover:bg-forest/5 hover:text-forest',
  menuActive: 'bg-forest text-paper',
};

const BookCallButton = ({ className = '', onClick }) => (
  <NavLink to="/contact" onClick={onClick}
    className={`items-center justify-center gap-2 h-10 px-5 rounded-full bg-sand text-forest text-sm font-medium hover:bg-[#c09a6c] transition-colors ${className}`}>
    Book a call <FiArrowUpRight className="size-4" aria-hidden="true" />
  </NavLink>
);

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const hasFullScreenHero = HERO_PATHS.includes(location.pathname);
  const colors = hasFullScreenHero && !isScrolled ? OVER_HERO : ON_PAPER;
  const position = hasFullScreenHero ? 'fixed' : 'sticky';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    if (hasFullScreenHero) {
      handleScroll();
      window.addEventListener("scroll", handleScroll);
    } else {
      setIsScrolled(false);
    }
    return () => window.removeEventListener("scroll", handleScroll);
  }, [hasFullScreenHero]);

  return (
    <header className={`${position} top-0 z-50 w-full px-6 py-4 border-b transition-colors duration-300 ${colors.header}`}>
      <nav className="container mx-auto flex justify-between items-center gap-6">
        <NavLink to="/" aria-label="Covenant Terrains home" className="flex items-center gap-3 shrink-0">
          <img src={logoImage} alt="" width="260" height="300" className="h-10 w-auto" />
          <span className="hidden sm:block">
            <span className={`block font-display text-lg font-semibold leading-tight ${colors.brand}`}>Covenant Terrains</span>
            <span className={`block text-xs ${colors.tagline}`}>Building wealth from the ground up</span>
          </span>
        </NavLink>

        <div className={`hidden lg:flex items-center gap-1 p-1 rounded-full border transition-colors duration-300 ${colors.pill}`}>
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.path} to={item.path} end
              className={({ isActive }) => `px-5 py-2 rounded-full text-sm transition-colors ${isActive
                ? `${colors.active} font-medium`
                : colors.link}`}>
              {item.name}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <BookCallButton className="hidden lg:inline-flex" />
          <button
            aria-label={showMenu ? "Close navigation" : "Open navigation"}
            aria-expanded={showMenu}
            aria-controls="ct-mobile-navigation"
            onClick={() => setShowMenu((prev) => !prev)}
            className={`lg:hidden p-2 ${colors.brand}`}
          >
            {showMenu ? <FiX className="size-6" /> : <FiMenu className="size-6" />}
          </button>
        </div>
      </nav>

      <div id="ct-mobile-navigation" inert={!showMenu}
        className={`lg:hidden absolute inset-x-4 top-full mt-2 rounded-xl border p-4 shadow-lg backdrop-blur-xl backdrop-saturate-150 transition-[opacity,transform] duration-200 ${colors.menu} ${
          showMenu ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-1 pointer-events-none'
        }`}
      >
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.path} to={item.path} end onClick={() => setShowMenu(false)}
            className={({ isActive }) => `block rounded-full px-4 py-3 text-center text-sm transition-colors ${isActive
              ? `${colors.menuActive} font-medium` : colors.menuLink}`}>
            {item.name}
          </NavLink>
        ))}
        <BookCallButton onClick={() => setShowMenu(false)} className="flex w-full mt-4" />
      </div>
    </header>
  );
};

export default Navbar;
