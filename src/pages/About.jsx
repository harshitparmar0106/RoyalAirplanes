import { Link } from 'react-router-dom';
import { ArrowRight, HeartHandshake, Plane, ShieldCheck, Sparkles } from 'lucide-react';
import Seo from '../components/Seo';
import PageHeader from '../components/ui/PageHeader';
import SmartImage from '../components/ui/SmartImage';
import Button from '../components/ui/Button';
import Reveal from '../components/ui/Reveal';
import gliderImage from '../assets/FMS_2300MM_GLIDER2.jpg';
import huskyImage from '../assets/Arrows_Husky.jpg';

const VALUES = [
  {
    icon: ShieldCheck,
    title: 'Tried and tested',
    description:
      'Every model we offer is checked for quality and reliability before it is added to the fleet.',
  },
  {
    icon: HeartHandshake,
    title: 'Enthusiast first',
    description:
      'We fly too. Advice comes from experience with the models, not from a sales script.',
  },
  {
    icon: Sparkles,
    title: 'Accessible flying',
    description:
      'We choose models that make the hobby approachable without compromising on how they fly.',
  },
];

export default function About() {
  return (
    <>
      <Seo
        title="About Us"
        description="The story behind Royal Airplanes — a Jaipur-based RC aviation venture founded by Sanjana Singh Chauhan."
        path="/about"
      />
      <PageHeader
        eyebrow="Our story"
        title="Making the skies accessible"
        description="Royal Airplanes is a Jaipur-based venture built around a simple idea: the thrill of flight should be within reach of anyone who is curious about it."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
      />

      <section className="py-16 md:py-20">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="overflow-hidden rounded-panel border border-line bg-stage">
              <SmartImage
                src={gliderImage}
                alt="A large RC glider in flight"
                className="aspect-[4/3] w-full"
                imgClassName="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow text-accent-text">Why we exist</p>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-tight text-ink md:text-5xl">
              Any aeroplane in the sky starts a conversation.
            </h2>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted md:text-base">
              <p>
                Remote-controlled planes are the next best thing to sitting in the cockpit. Flying
                them brings the same focus, adrenaline and satisfaction as any adventure sport.
              </p>
              <p>
                Modern foam airframes, brushless power systems and reliable electronics have made
                the hobby lighter, easier to handle and more affordable than ever. Royal Airplanes
                exists to make that hobby accessible in India at a fair price.
              </p>
              <p>
                The venture is the idea of <span className="font-semibold text-ink">Sanjana Singh Chauhan</span>,
                wife of a fighter pilot and an RC plane enthusiast herself.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-surface-2/50 py-16 md:py-20">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="eyebrow text-accent-text">What we stand for</p>
              <h2 className="mt-3 font-display text-4xl font-semibold text-ink md:text-5xl">
                Small fleet. Careful choices.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted md:text-base">
                We would rather stock a model we understand than a catalogue of aircraft nobody has
                flown. Every product page is written to help you decide, not just to sell.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {VALUES.map((value, index) => (
                <Reveal key={value.title} delay={index * 0.06}>
                  <div className="h-full rounded-card border border-line bg-surface p-5">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent-text">
                      <value.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-sm font-semibold text-ink">{value.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted">{value.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <p className="eyebrow text-accent-text">The founder</p>
            <blockquote className="mt-4 font-display text-3xl font-semibold leading-snug text-ink md:text-4xl">
              “Flying an RC plane gives you a thrill that is hard to compare with anything else.”
            </blockquote>
            <p className="mt-5 text-sm font-semibold text-ink">Sanjana Singh Chauhan</p>
            <p className="text-xs uppercase tracking-[0.16em] text-muted">Founder, Royal Airplanes</p>
            <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted">
              Royal Airplanes grew from a personal passion for flight into a small, hands-on venture.
              The goal is not to be the biggest store, but the one that gives enthusiasts honest
              advice and models they can trust.
            </p>
            <Button as={Link} to="/contact" className="mt-7">
              Talk to us
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
          <Reveal className="order-1 lg:order-2">
            <div className="overflow-hidden rounded-panel border border-line bg-stage">
              <SmartImage
                src={huskyImage}
                alt="A Royal Airplanes RC model on display"
                className="aspect-[4/3] w-full"
                imgClassName="object-contain p-8"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-panel bg-ink px-6 py-14 text-center text-white md:px-16">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-accent/20 blur-3xl" aria-hidden="true" />
            <div className="relative z-10 mx-auto max-w-2xl">
              <Plane className="mx-auto h-8 w-8 text-accent" aria-hidden="true" />
              <h2 className="mt-5 font-display text-4xl font-semibold md:text-5xl">
                Come fly with us
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/70">
                Start with a trainer, a glider or a small helicopter. We will help you choose the
                right first model and the gear that goes with it.
              </p>
              <Button as={Link} to="/planes" className="mt-7">
                Explore the fleet
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
