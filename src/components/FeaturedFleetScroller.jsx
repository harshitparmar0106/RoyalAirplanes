import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from './ProductCard';

export default function FeaturedFleetScroller({ products, onQuickView }) {
  const scrollRef = useRef(null);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(true);

  const checkScroll = () => {
    const element = scrollRef.current;
    if (!element) return;
    setShowLeft(element.scrollLeft > 8);
    setShowRight(element.scrollLeft + element.clientWidth < element.scrollWidth - 8);
  };

  useEffect(() => {
    const element = scrollRef.current;
    if (!element) return undefined;
    checkScroll();
    element.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll);
    return () => {
      element.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [products.length]);

  const scroll = (direction) => {
    const element = scrollRef.current;
    if (!element) return;
    element.scrollBy({
      left: direction === 'left' ? -element.clientWidth * 0.7 : element.clientWidth * 0.7,
      behavior: 'smooth',
    });
  };

  return (
    <div className="relative">
      <div
        ref={scrollRef}
        className="scrollbar-hide flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
      >
        {products.map((product, index) => (
          <div
            key={product.id}
            className="w-[82vw] shrink-0 snap-start sm:w-[340px] lg:w-[calc((100%-4rem)/3)]"
          >
            <ProductCard product={product} onQuickView={onQuickView} eager={index < 2} />
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => scroll('left')}
          disabled={!showLeft}
          aria-label="Scroll fleet left"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:bg-surface-2 disabled:opacity-35"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => scroll('right')}
          disabled={!showRight}
          aria-label="Scroll fleet right"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:bg-surface-2 disabled:opacity-35"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
