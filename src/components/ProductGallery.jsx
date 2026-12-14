import { useState } from 'react';
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import SmartImage from './ui/SmartImage';
import Lightbox from './Lightbox';

export default function ProductGallery({ product }) {
  const [index, setIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const images = product.images.length > 0 ? product.images : [''];

  return (
    <div className="min-w-0">
      <div className="relative overflow-hidden rounded-panel border border-line bg-stage">
        <SmartImage
          src={images[index]}
          alt={`${product.name}, view ${index + 1}`}
          className="aspect-[4/3] w-full"
          imgClassName="object-contain p-5"
          eager
          sizes="(max-width: 1024px) 100vw, 55vw"
        />

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label="Open image gallery"
          className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white/80 px-3 py-2 text-xs font-semibold text-black backdrop-blur transition-colors hover:bg-white"
        >
          <Expand className="h-3.5 w-3.5" aria-hidden="true" />
          Expand
        </button>

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => setIndex((current) => (current - 1 + images.length) % images.length)}
              aria-label="Previous product image"
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/45 p-2 text-white transition-colors hover:bg-black/65"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setIndex((current) => (current + 1) % images.length)}
              aria-label="Next product image"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/45 p-2 text-white transition-colors hover:bg-black/65"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {images.map((image, imageIndex) => (
            <button
              key={`${image}-${imageIndex}`}
              type="button"
              onClick={() => setIndex(imageIndex)}
              aria-label={`Show image ${imageIndex + 1} of ${images.length}`}
              aria-pressed={index === imageIndex}
              className={`h-20 w-24 shrink-0 overflow-hidden rounded-xl border bg-stage transition-colors ${
                index === imageIndex ? 'border-accent' : 'border-line hover:border-line-strong'
              }`}
            >
              <SmartImage src={image} alt="" className="h-full w-full" imgClassName="object-contain p-1.5" />
            </button>
          ))}
        </div>
      )}

      {lightboxOpen && (
        <Lightbox
          images={images}
          index={index}
          title={product.name}
          onIndexChange={setIndex}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </div>
  );
}
