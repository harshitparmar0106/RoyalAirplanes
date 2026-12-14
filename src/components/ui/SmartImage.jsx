import { useEffect, useState } from 'react';
import { ImageOff } from 'lucide-react';
import Skeleton from './Skeleton';

export default function SmartImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  eager = false,
  sizes,
  fallbackLabel = 'Image unavailable',
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(!src);

  useEffect(() => {
    setLoaded(false);
    setFailed(!src);
  }, [src]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {!loaded && !failed && <Skeleton className="absolute inset-0 rounded-none" />}
      {failed ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-stage text-muted">
          <ImageOff className="h-7 w-7" aria-hidden="true" />
          <span className="text-xs font-medium">{fallbackLabel}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          sizes={sizes}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full ${loaded ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
        />
      )}
    </div>
  );
}
