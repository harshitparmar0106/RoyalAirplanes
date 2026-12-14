import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { formatPrice } from '../lib/format';
import { groupSpecs } from '../lib/specLabels';
import Modal from './ui/Modal';
import SmartImage from './ui/SmartImage';
import Badge, { StockBadge } from './ui/Badge';
import Button from './ui/Button';

export default function ProductModal({ product, onClose }) {
  const [currentImage, setCurrentImage] = useState(0);
  const images = product.images.length > 0 ? product.images : [''];
  const specs = groupSpecs(product.specs).flatMap((group) => group.items).slice(0, 6);

  return (
    <Modal title={product.name} description={`${product.brand} · ${product.category}`} onClose={onClose} size="xl">
      <div className="grid gap-8 p-6 md:grid-cols-2 md:p-8">
        <div>
          <div className="relative overflow-hidden rounded-2xl bg-stage">
            <SmartImage
              src={images[currentImage]}
              alt={`${product.name}, view ${currentImage + 1}`}
              className="aspect-[4/3] w-full"
              imgClassName="object-contain p-4"
              eager
            />
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setCurrentImage((index) => (index - 1 + images.length) % images.length)}
                  aria-label="Previous product image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/45 p-2 text-white hover:bg-black/65"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentImage((index) => (index + 1) % images.length)}
                  aria-label="Next product image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/45 p-2 text-white hover:bg-black/65"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>
          {images.length > 1 && (
            <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
              {images.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  onClick={() => setCurrentImage(index)}
                  aria-label={`Show image ${index + 1}`}
                  aria-pressed={currentImage === index}
                  className={`h-16 w-20 shrink-0 overflow-hidden rounded-lg border bg-stage ${
                    currentImage === index ? 'border-accent' : 'border-line'
                  }`}
                >
                  <SmartImage src={image} alt="" className="h-full w-full" imgClassName="object-contain p-1" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="accent">{product.category}</Badge>
            {product.buildType && <Badge tone="secondary">{product.buildType}</Badge>}
            <StockBadge availability={product.availability} />
          </div>

          <p className="mt-4 text-3xl font-bold text-ink">
            {product.price === null ? 'Ask about availability' : formatPrice(product.price)}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">{product.description}</p>

          {specs.length > 0 && (
            <dl className="mt-5 grid grid-cols-2 gap-2">
              {specs.map((spec) => (
                <div key={spec.key} className="rounded-xl border border-line bg-surface-2 px-3 py-2">
                  <dt className="text-[10px] uppercase tracking-wide text-muted">{spec.label}</dt>
                  <dd className="mt-0.5 text-xs font-semibold text-ink">{spec.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-auto flex flex-col gap-2 pt-6 sm:flex-row">
            <Button as={Link} to={`/planes/${product.slug}`} onClick={onClose} className="flex-1">
              View full details
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              as={Link}
              to={`/contact?product=${product.slug}`}
              onClick={onClose}
              variant="outline"
              className="flex-1"
            >
              Enquire
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
