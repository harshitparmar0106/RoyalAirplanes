import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Plane } from 'lucide-react';
import logo from '../assets/logo.png';
import ThemeToggle from '../theme/ThemeToggle';
import Drawer from './ui/Drawer';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/planes', label: 'Fleet' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const transparent = isHome && !scrolled;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        transparent
          ? 'bg-transparent text-white'
          : 'border-b border-line bg-surface/90 text-ink shadow-sm backdrop-blur-xl'
      }`}
    >
      <div className="container-page flex h-20 items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-2.5 sm:gap-3" aria-label="Royal Airplanes home">
          <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-white/95 shadow-sm sm:h-12 sm:w-12">
            <img src={logo} alt="" className="h-10 w-10 object-contain sm:h-11 sm:w-11" />
          </span>
          <span className="flex flex-col leading-none">
            <span
              className={`whitespace-nowrap font-display text-base font-semibold tracking-wide sm:text-lg ${
                transparent ? 'text-white' : 'text-ink'
              }`}
            >
              The Royal Airplanes
            </span>
            <span
              className={`mt-1 hidden whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.22em] sm:block ${
                transparent ? 'text-white/70' : 'text-muted'
              }`}
            >
              by Sanjana Singh Chauhan
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? transparent
                      ? 'bg-white/15 text-white'
                      : 'bg-surface-2 text-ink'
                    : transparent
                      ? 'text-white/75 hover:text-white'
                      : 'text-muted hover:text-ink'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/planes"
            className="hidden items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent transition-opacity hover:opacity-90 sm:inline-flex"
          >
            <Plane className="h-4 w-4" aria-hidden="true" />
            Explore Fleet
          </Link>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden ${
              transparent
                ? 'border-white/20 bg-white/10 text-white hover:bg-white/20'
                : 'border-line bg-surface text-ink hover:bg-surface-2'
            }`}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <Drawer title="Navigation" onClose={() => setMobileOpen(false)} side="right">
          <nav aria-label="Mobile primary" className="flex flex-col gap-2">
            {LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                    isActive ? 'bg-surface-2 text-ink' : 'text-muted hover:bg-surface-2 hover:text-ink'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <Link
            to="/planes"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-on-accent"
          >
            <Plane className="h-4 w-4" aria-hidden="true" />
            Explore the Fleet
          </Link>
          <div className="mt-8 rounded-2xl border border-line bg-surface p-4">
            <p className="eyebrow text-accent-text">Need advice?</p>
            <p className="mt-2 text-sm text-muted">
              Talk to us before choosing your first model. We are happy to help.
            </p>
            <a href="tel:+919464394202" className="mt-3 inline-block text-sm font-semibold text-secondary">
              +91 94643 94202
            </a>
          </div>
        </Drawer>
      )}
    </header>
  );
}
