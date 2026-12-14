import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion as Motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  ChevronRight,
  Headset,
  Mail,
  MessageCircle,
  Pause,
  Play,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { useGallery, useProducts, useSliderImages } from '../lib/hooks';
import { CATEGORY_META, categoryLabel, pluralize } from '../lib/format';
import Seo from './Seo';
import FeaturedFleetScroller from './FeaturedFleetScroller';
import ProductModal from './ProductModal';
import SectionHeading from './ui/SectionHeading';
import SmartImage from './ui/SmartImage';
import Button from './ui/Button';
import Reveal from './ui/Reveal';

const FEATURES = [
  {
    icon: ShieldCheck,
    title: 'Tested & tuned',
    description: 'Every model in the fleet is checked for quality and reliability before it reaches you.',
  },
  {
    icon: Headset,
    title: 'Guidance before you fly',
    description: 'Talk to us about skill level, batteries and radio gear before choosing your model.',
  },
  {
    icon: Truck,
    title: 'Pan-India delivery',
    description: 'We ship across India and help you plan the batteries and accessories you will need.',
  },
  {
    icon: BadgeCheck,
    title: 'Direct support',
    description: 'Questions after purchase? Reach the same team on WhatsApp, phone or email.',
  },
];

export default function Home() {
  const { products } = useProducts();
  const { sliderImages } = useSliderImages();
  const { gallery } = useGallery();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [quickView, setQuickView] = useState(null);
  const reduceMotion = useReducedMotion();

  const slides = sliderImages.length > 0 ? sliderImages : [];
  const activeSlide = slides.length > 0 ? currentIndex % slides.length : 0;

  useEffect(() => {
    if (paused || reduceMotion || slides.length < 2) return undefined;
    const interval = window.setInterval(() => {
      setCurrentIndex((index) => (index + 1) % slides.length);
    }, 5500);
    return () => window.clearInterval(interval);
  }, [paused, reduceMotion, slides.length]);

  const brands = useMemo(
    () => [...new Set(products.map((product) => product.brand))].filter(Boolean),
    [products],
  );

  const categories = useMemo(
    () =>
      Object.keys(CATEGORY_META).map((category) => {
        const items = products.filter((product) => product.category === category);
        return {
          key: category,
          label: categoryLabel(category, true),
          description: CATEGORY_META[category].description,
          count: items.length,
          image: items[0]?.images[0],
        };
      }),
    [products],
  );

  const featured = useMemo(() => {
    const flagged = products.filter((product) => product.featured);
    return (flagged.length > 0 ? flagged : products).slice(0, 8);
  }, [products]);

  const galleryPreview = gallery.slice(0, 4);
  const statItems = [
    { value: products.length, label: 'models in the fleet' },
    { value: brands.length, label: 'brands stocked' },
    { value: categories.filter((category) => category.count > 0).length, label: 'aircraft categories' },
  ];

  return (
    <>
      <Seo
        title="Premium RC Aircraft & Helicopters"
        description="Explore the Royal Airplanes fleet of RC planes, jets, gliders and helicopters. Tested models, expert guidance and delivery across India."
        path="/"
      />

      <section
        className="relative flex min-h-[88vh] items-end overflow-hidden bg-ink text-white"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        aria-roledescription="carousel"
        aria-label="Featured aircraft"
      >
        <div className="absolute inset-0">
          {slides.map((slide, index) => (
            <img
              key={slide.id}
              src={slide.image}
              alt={slide.alt}
              loading={index === 0 ? 'eager' : 'lazy'}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
                index === activeSlide ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-[#050b12]/95 via-[#050b12]/70 to-[#050b12]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050b12]/80 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-noise opacity-40" aria-hidden="true" />
        </div>

        <div className="container-page relative z-10 grid gap-12 pb-20 pt-40 md:pb-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <Motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <p className="eyebrow text-accent">Royal Airplanes · Jaipur, India</p>
            <h1 className="mt-5 font-display text-5xl font-semibold leading-[0.98] text-white sm:text-6xl lg:text-7xl">
              Explore the art of flight
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
              A curated fleet of RC planes, jets, gliders and helicopters — chosen for how they fly,
              not just how they look.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button as={Link} to="/planes" size="lg">
                Explore the fleet
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <a
                href="https://wa.me/919464394202?text=Hi%20Royal%20Airplanes%2C%20I%20would%20like%20some%20help%20choosing%20a%20model."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 text-base font-semibold text-white backdrop-blur transition-colors hover:bg-white/20"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp us
              </a>
            </div>
          </Motion.div>

          <div className="flex flex-col gap-6 lg:items-end">
            <div className="w-full max-w-sm rounded-panel border border-white/15 bg-white/10 p-5 backdrop-blur-xl">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">
                    Now showing
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {slides[activeSlide]?.caption || `Fleet highlight ${activeSlide + 1}`}
                  </p>
                </div>
                <span className="font-display text-3xl text-accent">
                  {String(activeSlide + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="mt-5 flex items-center justify-between">
                <div className="flex gap-1.5">
                  {slides.map((slide, index) => (
                    <button
                      key={slide.id}
                      type="button"
                      aria-label={`Show slide ${index + 1}`}
                      aria-pressed={index === activeSlide}
                      onClick={() => setCurrentIndex(index)}
                      className={`h-1.5 rounded-full transition-all ${
                        index === activeSlide ? 'w-7 bg-accent' : 'w-3 bg-white/30 hover:bg-white/60'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setPaused((value) => !value)}
                  aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10"
                >
                  {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Fleet statistics" className="relative z-10 -mt-10">
        <div className="container-page">
          <div className="grid gap-px overflow-hidden rounded-panel border border-line bg-line shadow-lg sm:grid-cols-3">
            {statItems.map((stat) => (
              <div key={stat.label} className="bg-surface px-6 py-6 text-center sm:text-left">
                <p className="font-display text-4xl font-semibold text-ink">{stat.value}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line py-8" aria-label="Brands stocked">
        <div className="container-page">
          <p className="eyebrow text-center text-muted">Brands in the fleet</p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
            {brands.map((brand) => (
              <span key={brand} className="font-display text-xl font-semibold text-muted">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Find your category"
            title="A fleet for every kind of flight"
            description="From slow trainers to fast EDF jets, start with the kind of flying you want to do."
            action={
              <Button as={Link} to="/planes" variant="outline">
                View all models
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            }
          />

          <div className="mt-10 grid gap-4 md:grid-cols-6">
            {categories.map((category, index) => (
              <Reveal
                key={category.key}
                delay={index * 0.05}
                className={index < 3 ? 'md:col-span-2' : 'md:col-span-3'}
              >
                <Link
                  to={`/planes?category=${category.key}`}
                  className="group relative flex h-56 items-end overflow-hidden rounded-card border border-line bg-ink p-5 text-white"
                >
                  {category.image && (
                    <SmartImage
                      src={category.image}
                      alt=""
                      className="absolute inset-0 h-full w-full opacity-90 transition-transform duration-700 group-hover:scale-105"
                      imgClassName="object-contain p-2 border-radius-2xl"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050b12] via-[#050b12]/55 to-transparent" />
                  <div className="relative z-10 flex w-full items-end justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent">
                        {pluralize(category.count, 'model')}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-semibold">{category.label}</h3>
                      <p className="mt-1 max-w-xs text-xs text-white/65">{category.description}</p>
                    </div>
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 transition-colors group-hover:bg-white/15">
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-surface-2/50 py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Featured fleet"
            title="Models worth a closer look"
            description="A handful of aircraft our customers ask about most. Every model can be discussed on WhatsApp before you buy."
            action={
              <Button as={Link} to="/planes" variant="outline">
                See the full fleet
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            }
          />
          <div className="mt-10">
            <FeaturedFleetScroller products={featured} onQuickView={setQuickView} />
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Why Royal Airplanes"
            title="Guidance that starts before take-off"
            description="We are enthusiasts first. The goal is to help you choose a model you will actually enjoy flying."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 0.06}>
                <div className="h-full rounded-card border border-line bg-surface p-6">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent/10 text-accent-text">
                    <feature.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-base font-semibold text-ink">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{feature.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="From the gallery"
            title="Aviation, past and present"
            action={
              <Button as={Link} to="/gallery" variant="outline">
                Open gallery
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            }
          />
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {galleryPreview.map((item, index) => (
              <Link
                key={item.id}
                to="/gallery"
                className={`group relative overflow-hidden rounded-card border border-line bg-stage ${
                  index === 0 ? 'sm:col-span-2 sm:row-span-2' : ''
                }`}
              >
                <SmartImage
                  src={item.image}
                  alt={item.alt}
                  className={index === 0 ? 'aspect-square h-full' : 'aspect-[4/3]'}
                  imgClassName="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-4">
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-panel bg-ink px-6 py-14 text-center text-white md:px-16">
            <div className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-accent/20 blur-3xl" aria-hidden="true" />
            <div className="absolute -bottom-24 -right-10 h-72 w-72 rounded-full bg-secondary/20 blur-3xl" aria-hidden="true" />
            <div className="relative z-10 mx-auto max-w-2xl">
              <p className="eyebrow text-accent">Ready for take-off?</p>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight md:text-5xl">
                Not sure which model is right for you?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/70 md:text-base">
                Tell us how you want to fly and we will shortlist the right aircraft, batteries and
                radio gear for your experience level.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a
                  href="https://wa.me/919464394202?text=Hi%20Royal%20Airplanes%2C%20I%20need%20help%20choosing%20a%20model."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-on-accent transition-opacity hover:opacity-90"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
                <a
                  href="mailto:royalairplanes@gmail.com"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/25 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Email us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {quickView && <ProductModal product={quickView} onClose={() => setQuickView(null)} />}
    </>
  );
}
