import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Compass, Home, Plane, Search } from 'lucide-react';
import Seo from '../components/Seo';
import Button from '../components/ui/Button';

export default function NoPage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const handleSearch = (event) => {
    event.preventDefault();
    const trimmed = query.trim();
    navigate(trimmed ? `/planes?q=${encodeURIComponent(trimmed)}` : '/planes');
  };

  return (
    <>
      <Seo
        title="Page not found"
        description="The page you were looking for could not be found."
        path="/404"
        noindex
      />
      <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-ink text-white">
        <div className="absolute inset-0 bg-grid opacity-20" aria-hidden="true" />
        <div className="absolute -right-24 top-10 h-72 w-72 rounded-full bg-accent/20 blur-3xl" aria-hidden="true" />
        <div className="container-page relative z-10 py-24">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-white/10">
              <Plane className="h-7 w-7 text-accent" aria-hidden="true" />
            </span>
            <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.24em] text-accent">
              404 · Flight path lost
            </p>
            <h1 className="mt-3 font-display text-5xl font-semibold leading-tight md:text-6xl">
              This page is not on the flight plan
            </h1>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-white/70">
              The link may be old, or the page may have moved. Search the fleet or head back to the
              runway.
            </p>

            <form onSubmit={handleSearch} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
              <label className="relative flex-1">
                <span className="sr-only">Search the fleet</span>
                <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search models or brands"
                  aria-label="Search models or brands"
                  className="h-12 w-full rounded-full border border-white/20 bg-white/10 pl-11 pr-4 text-sm text-white placeholder:text-white/50 backdrop-blur focus:border-accent focus:outline-none"
                />
              </label>
              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-on-accent transition-opacity hover:opacity-90"
              >
                Search
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link
                to="/"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                <Home className="h-4 w-4" aria-hidden="true" />
                Home
              </Link>
              <Link
                to="/planes"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                Our Fleet
              </Link>
              <Button as={Link} to="/contact" className="h-11">
                Contact us
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
