import { Link } from 'react-router-dom';
import { Mail, MessageCircle, Phone, Plane } from 'lucide-react';
import logo from '../assets/logo.png';
import { CATEGORY_ORDER, categoryLabel } from '../lib/format';

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="max-w-sm">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Royal Airplanes" className="h-12 w-12 object-contain" />
            <div>
              <p className="font-display text-xl font-semibold text-ink">The Royal Airplanes</p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">
                by Sanjana Singh Chauhan
              </p>
            </div>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-muted">
            High-quality, tested RC aircraft for enthusiasts across India. We share your passion for
            flight and help you choose the right model.
          </p>
        </div>

        <div>
          <h2 className="eyebrow text-accent-text">Explore</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {[
              { to: '/', label: 'Home' },
              { to: '/planes', label: 'Our Fleet' },
              { to: '/gallery', label: 'Gallery' },
              { to: '/about', label: 'About Us' },
              { to: '/contact', label: 'Contact' },
            ].map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-muted transition-colors hover:text-ink">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="eyebrow text-accent-text">Categories</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {CATEGORY_ORDER.map((category) => (
              <li key={category}>
                <Link
                  to={`/planes?category=${category}`}
                  className="text-muted transition-colors hover:text-ink"
                >
                  {categoryLabel(category, true)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="eyebrow text-accent-text">Talk to us</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href="tel:+919464394202" className="flex items-center gap-3 text-muted hover:text-ink">
                <Phone className="h-4 w-4 text-secondary" aria-hidden="true" />
                +91 94643 94202
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/919464394202"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-muted hover:text-ink"
              >
                <MessageCircle className="h-4 w-4 text-secondary" aria-hidden="true" />
                WhatsApp us
              </a>
            </li>
            <li>
              <a
                href="mailto:royalairplanes@gmail.com"
                className="flex items-center gap-3 text-muted hover:text-ink"
              >
                <Mail className="h-4 w-4 text-secondary" aria-hidden="true" />
                royalairplanes@gmail.com
              </a>
            </li>
          </ul>
          <Link
            to="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-xs font-semibold text-ink transition-colors hover:bg-surface-2"
          >
            <Plane className="h-3.5 w-3.5" aria-hidden="true" />
            Enquire about a model
          </Link>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-5 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} The Royal Airplanes. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <span>Jaipur, India</span>
            <Link to="/admin" className="transition-colors hover:text-ink">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
