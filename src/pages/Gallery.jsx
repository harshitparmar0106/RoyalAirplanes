import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { useGallery } from '../lib/hooks';
import Seo from '../components/Seo';
import PageHeader from '../components/ui/PageHeader';
import SmartImage from '../components/ui/SmartImage';
import FilterChips from '../components/ui/FilterChips';
import Lightbox from '../components/Lightbox';
import Button from '../components/ui/Button';

const FALLBACK_CATEGORY = 'aviation';

export default function Gallery() {
  const { gallery } = useGallery();
  const [category, setCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const categories = useMemo(
    () => [...new Set(gallery.map((item) => item.category || FALLBACK_CATEGORY))],
    [gallery],
  );

  const filtered = useMemo(
    () =>
      category === 'all'
        ? gallery
        : gallery.filter((item) => (item.category || FALLBACK_CATEGORY) === category),
    [gallery, category],
  );

  const options = [
    { value: 'all', label: 'All images', count: gallery.length },
    ...categories.map((entry) => ({
      value: entry,
      label: entry.charAt(0).toUpperCase() + entry.slice(1),
      count: gallery.filter((item) => (item.category || FALLBACK_CATEGORY) === entry).length,
    })),
  ];

  return (
    <>
      <Seo
        title="Aviation Gallery"
        description="Explore historic aircraft, modern fighters and aerobatic displays in the Royal Airplanes aviation gallery."
        path="/gallery"
      />
      <PageHeader
        eyebrow="Aviation, past and present"
        title="The gallery"
        description="Iconic aircraft, historic milestones and the precision of modern flight — a small collection of images that inspire the models we fly."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]}
      />

      <section className="py-10 md:py-14">
        <div className="container-page">
          {categories.length > 1 && (
            <FilterChips
              label="Browse by theme"
              options={options}
              value={category}
              onChange={setCategory}
              className="mb-10"
            />
          )}

          <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
            {filtered.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`Open ${item.title} in the gallery viewer`}
                className="group mb-5 block w-full break-inside-avoid overflow-hidden rounded-card border border-line bg-stage text-left"
              >
                <div className="relative">
                  <SmartImage
                    src={item.image}
                    alt={item.alt}
                    className={index % 3 === 0 ? 'aspect-[4/5]' : index % 3 === 1 ? 'aspect-square' : 'aspect-[4/3]'}
                    imgClassName="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent">
                      {item.category || FALLBACK_CATEGORY}
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-semibold">{item.title}</h2>
                    <p className="mt-1 line-clamp-2 text-xs text-white/70">{item.description}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-14 rounded-panel border border-line bg-surface-2/60 p-8 text-center">
            <p className="eyebrow text-accent-text">Inspired?</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-ink">
              Fly your own piece of aviation
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-muted">
              Browse the fleet or ask us which model is a good place to start.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button as={Link} to="/planes">
                Explore the fleet
              </Button>
              <a
                href="https://wa.me/919464394202?text=Hi%20Royal%20Airplanes%2C%20I%20would%20like%20some%20help%20choosing%20a%20model."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line-strong px-5 text-sm font-semibold text-ink transition-colors hover:bg-surface"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Ask on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {lightboxIndex !== null && (
        <Lightbox
          images={filtered.map((item) => item.image)}
          index={lightboxIndex}
          title={filtered[lightboxIndex]?.title ?? 'Gallery'}
          onIndexChange={setLightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </>
  );
}
