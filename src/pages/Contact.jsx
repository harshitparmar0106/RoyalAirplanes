import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { useProducts } from '../lib/hooks';
import Seo from '../components/Seo';
import PageHeader from '../components/ui/PageHeader';
import { Input, Textarea } from '../components/ui/Field';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import SmartImage from '../components/ui/SmartImage';

const EMPTY_FORM = { name: '', email: '', phone: '', message: '' };

function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = 'Please tell us your name.';
  if (!form.email.trim()) {
    errors.email = 'Please add an email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!form.message.trim()) errors.message = 'Please add a short message.';
  return errors;
}

export default function Contact() {
  const [searchParams] = useSearchParams();
  const { products } = useProducts();
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');

  const product = useMemo(() => {
    const key = searchParams.get('product');
    if (!key) return null;
    return products.find((item) => item.slug === key || item.id === key) ?? null;
  }, [products, searchParams]);

  useEffect(() => {
    if (!product) return;
    setForm((current) => ({
      ...current,
      message:
        current.message ||
        `Hi Royal Airplanes, I would like to know more about the ${product.name} and what I need to fly it.`,
    }));
  }, [product]);

  const setField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const buildMessage = () => {
    const lines = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      form.phone ? `Phone: ${form.phone}` : null,
      product ? `Model: ${product.name}` : null,
      '',
      form.message,
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus('');
      return;
    }

    const href = `https://wa.me/919464394202?text=${encodeURIComponent(buildMessage())}`;
    window.open(href, '_blank', 'noopener,noreferrer');
    setStatus('WhatsApp is opening in a new tab. You can also send the same message by email below.');
  };

  const mailto = `mailto:royalairplanes@gmail.com?subject=${encodeURIComponent(
    product ? `Enquiry: ${product.name}` : 'Royal Airplanes enquiry',
  )}&body=${encodeURIComponent(buildMessage())}`;

  return (
    <>
      <Seo
        title="Contact Us"
        description="Contact Royal Airplanes for RC model advice, availability, pricing and support. Reach us on WhatsApp, phone or email."
        path="/contact"
      />
      <PageHeader
        eyebrow="Talk to us"
        title="Get in touch"
        description="Questions about a model, batteries, radio gear or your first flight? Send us a message and we will help you work it out."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      />

      <section className="py-12 md:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-5">
            <div className="rounded-panel border border-line bg-surface p-6">
              <h2 className="font-display text-2xl font-semibold text-ink">Direct channels</h2>
              <ul className="mt-5 space-y-4 text-sm">
                <li>
                  <a href="tel:+919464394202" className="flex items-start gap-3 text-muted hover:text-ink">
                    <Phone className="mt-0.5 h-5 w-5 text-accent-text" aria-hidden="true" />
                    <span>
                      <span className="block font-semibold text-ink">Call us</span>
                      +91 94643 94202
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/919464394202"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 text-muted hover:text-ink"
                  >
                    <MessageCircle className="mt-0.5 h-5 w-5 text-accent-text" aria-hidden="true" />
                    <span>
                      <span className="block font-semibold text-ink">WhatsApp</span>
                      Fastest way to reach us
                    </span>
                  </a>
                </li>
                <li>
                  <a href="mailto:royalairplanes@gmail.com" className="flex items-start gap-3 text-muted hover:text-ink">
                    <Mail className="mt-0.5 h-5 w-5 text-accent-text" aria-hidden="true" />
                    <span>
                      <span className="block font-semibold text-ink">Email</span>
                      royalairplanes@gmail.com
                    </span>
                  </a>
                </li>
                <li className="flex items-start gap-3 text-muted">
                  <MapPin className="mt-0.5 h-5 w-5 text-accent-text" aria-hidden="true" />
                  <span>
                    <span className="block font-semibold text-ink">Based in</span>
                    Jaipur, Rajasthan, India
                  </span>
                </li>
              </ul>
            </div>

            {product && (
              <div className="rounded-panel border border-accent/30 bg-accent/5 p-5">
                <p className="eyebrow text-accent-text">Enquiring about</p>
                <div className="mt-3 flex items-center gap-4">
                  <SmartImage
                    src={product.images[0]}
                    alt={product.name}
                    className="h-20 w-24 shrink-0 rounded-xl bg-stage"
                    imgClassName="object-contain p-1.5"
                  />
                  <div>
                    <Badge tone="accent">{product.category}</Badge>
                    <p className="mt-2 line-clamp-2 text-sm font-semibold text-ink">{product.name}</p>
                    <Link to={`/planes/${product.slug}`} className="mt-1 inline-block text-xs font-semibold text-secondary">
                      View model
                    </Link>
                  </div>
                </div>
              </div>
            )}

            <div className="rounded-panel border border-line bg-surface-2/60 p-6 text-sm leading-relaxed text-muted">
              <p className="font-semibold text-ink">Before you write</p>
              <p className="mt-2">
                Tell us your experience level, where you plan to fly and whether you already own a
                transmitter. That helps us recommend the right model and electronics.
              </p>
            </div>
          </div>

          <div className="rounded-panel border border-line bg-surface p-6 md:p-8">
            <h2 className="font-display text-3xl font-semibold text-ink">Send an enquiry</h2>
            <p className="mt-2 text-sm text-muted">
              This form opens WhatsApp with your message ready to send. You can also use the email
              option after filling it in.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Input
                  label="Name"
                  value={form.name}
                  onChange={(event) => setField('name', event.target.value)}
                  error={errors.name}
                  autoComplete="name"
                  placeholder="Your name"
                />
                <Input
                  label="Email"
                  type="email"
                  value={form.email}
                  onChange={(event) => setField('email', event.target.value)}
                  error={errors.email}
                  autoComplete="email"
                  placeholder="you@example.com"
                />
              </div>
              <Input
                label="Phone (optional)"
                type="tel"
                value={form.phone}
                onChange={(event) => setField('phone', event.target.value)}
                autoComplete="tel"
                placeholder="+91 XXXXX XXXXX"
              />
              <Textarea
                label="Message"
                value={form.message}
                onChange={(event) => setField('message', event.target.value)}
                error={errors.message}
                rows={6}
                placeholder="Tell us what you are looking for, where you fly and what gear you already have."
              />

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button type="submit" className="flex-1">
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Send on WhatsApp
                </Button>
                <Button as="a" href={mailto} variant="outline" className="flex-1">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Send by email
                </Button>
              </div>
            </form>

            {status && (
              <div
                role="status"
                className="mt-5 flex items-start gap-2 rounded-xl border border-success/30 bg-success/10 px-4 py-3 text-sm text-ink"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                {status}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
