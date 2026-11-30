import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-dark-surface-container-high via-dark-surface-container to-dark-secondary-container/40 text-dark-on-surface-variant p-6 text-center ${className}`}
      >
        <span
          className="material-symbols-outlined text-3xl text-dark-primary"
          aria-hidden="true"
        >
          eco
        </span>
        <span className="font-mono text-xs tracking-wide text-dark-on-surface-variant">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
