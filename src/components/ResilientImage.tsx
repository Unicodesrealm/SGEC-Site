import { useState } from 'react';
import { Building2 } from 'lucide-react';
import { withBase } from '../utils/paths';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  loading?: 'eager' | 'lazy';
  fallbackLabel?: string;
}

const POSITION_CLASSES: Record<string, string> = {
  'center center': 'object-center',
  'center 35%': 'object-[center_35%]',
  'center 48%': 'object-[center_48%]',
  'center 50%': 'object-center',
  'center 52%': 'object-[center_52%]',
  'center 60%': 'object-[center_60%]',
  'center 62%': 'object-[center_62%]',
};

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  objectPosition,
  loading = 'lazy',
  fallbackLabel,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center gap-2 bg-slate-100 text-slate-500 p-6 text-center"
      >
        <Building2 className="w-7 h-7 text-slate-400" strokeWidth={1.5} aria-hidden="true" />
        <span className="text-xs font-medium text-slate-600 max-w-[22ch]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  const posClass = objectPosition ? (POSITION_CLASSES[objectPosition] ?? 'object-center') : '';
  const resolvedSrc = withBase(src);

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={posClass ? `${className} ${posClass}` : className}
    />
  );
}
