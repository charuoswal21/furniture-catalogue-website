import { useState } from 'react';

interface SafeImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  title?: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  showAltOverlay?: boolean;
}

export function SafeImage({
  src,
  fallbackSrc,
  alt,
  title,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
  showAltOverlay = true,
}: SafeImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [failed, setFailed] = useState(false);

  // Sync if parent updates src (e.g. thumbnail switcher or navigation between items)
  const [prevPropSrc, setPrevPropSrc] = useState(src);
  if (src !== prevPropSrc) {
    setPrevPropSrc(src);
    setCurrentSrc(src);
    setFailed(false);
  }

  const handleError = () => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
    } else {
      setFailed(true);
    }
  };

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-light-surface-container to-light-surface-container-high flex flex-col items-center justify-center p-6 text-center gap-2"
      >
        <svg
          width="32"
          height="32"
          viewBox="0 0 28 28"
          fill="none"
          aria-hidden="true"
          className="text-light-primary/60"
        >
          <rect x="2" y="2" width="24" height="24" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M8 26V13C8 9.68629 10.6863 7 14 7C17.3137 7 20 9.68629 20 13V26"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <line x1="14" y1="7" x2="14" y2="26" stroke="#914C18" strokeWidth="1.2" />
        </svg>
        <span className="font-headline text-headline-sm text-light-on-surface">{alt}</span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden group/img">
      <img
        src={currentSrc}
        alt={alt}
        title={title}
        loading={loading}
        decoding="async"
        fetchPriority={loading === 'eager' ? 'high' : 'auto'}
        referrerPolicy="no-referrer"
        onError={handleError}
        className={className}
      />
      {showAltOverlay && alt && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-black/75 backdrop-blur-[2px] px-3 py-2 text-white font-body text-xs leading-snug opacity-0 translate-y-1 transition-all duration-300 ease-out group-hover/img:opacity-100 group-hover/img:translate-y-0 group-focus-within/img:opacity-100 group-focus-within/img:translate-y-0"
        >
          {alt}
        </div>
      )}
    </div>
  );
}
