import { useState } from 'react';
import type { ProductCategoryId } from '../data/products';
import { assetUrl } from '../lib/assetUrl';

interface MediaFrameProps {
  src: string | null;
  alt: string;
  aspectClass?: string;
  imageFit?: 'cover' | 'contain';
  imagePosition?: string;
  cropBottomWatermark?: boolean;
  category?: Exclude<ProductCategoryId, 'all'>;
  placeholderSlot?: string;
  className?: string;
}

function PlaceholderIllustration({
  category,
}: {
  category?: Exclude<ProductCategoryId, 'all'>;
}) {
  if (category === 'homogenizers') {
    return (
      <svg
        viewBox="0 0 120 96"
        className="w-24 h-20 text-navy-800/45"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="46" y="10" width="28" height="18" rx="2" />
        <line x1="60" y1="28" x2="60" y2="58" />
        <rect x="30" y="38" width="60" height="36" rx="4" />
        <path d="M30 56h60" strokeDasharray="3 3" />
        <circle cx="60" cy="60" r="7" />
        <line x1="36" y1="74" x2="32" y2="86" />
        <line x1="84" y1="74" x2="88" y2="86" />
      </svg>
    );
  }

  if (category === 'pipelines') {
    return (
      <svg
        viewBox="0 0 120 96"
        className="w-24 h-20 text-navy-800/45"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 34h36a8 8 0 0 1 8 8v12a8 8 0 0 0 8 8h44" />
        <path d="M12 44h32a4 4 0 0 1 4 4v12a12 12 0 0 0 12 12h48" />
        <line x1="28" y1="29" x2="28" y2="49" />
        <line x1="90" y1="57" x2="90" y2="77" />
        <rect x="52" y="18" width="16" height="8" rx="1" />
        <line x1="60" y1="26" x2="60" y2="38" />
      </svg>
    );
  }

  if (category === 'furniture') {
    return (
      <svg
        viewBox="0 0 120 96"
        className="w-24 h-20 text-navy-800/45"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="16" y="28" width="88" height="8" rx="1" />
        <line x1="22" y1="36" x2="22" y2="80" />
        <line x1="98" y1="36" x2="98" y2="80" />
        <line x1="22" y1="64" x2="98" y2="64" />
        <rect x="16" y="22" width="10" height="6" rx="1" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 120 96"
      className="w-24 h-20 text-navy-800/45"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M36 22h48v42L60 76 36 64V22Z" />
      <ellipse cx="60" cy="22" rx="24" ry="6" />
      <line x1="40" y1="66" x2="36" y2="84" />
      <line x1="80" y1="66" x2="84" y2="84" />
      <line x1="60" y1="76" x2="60" y2="84" />
    </svg>
  );
}

export function MediaFrame({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  imageFit = 'cover',
  imagePosition = 'object-center',
  cropBottomWatermark = false,
  category,
  placeholderSlot,
  className = '',
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);
  const resolvedSrc = assetUrl(src);

  if (!resolvedSrc || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden drafting-grid flex flex-col items-center justify-center p-6 text-center ${aspectClass} ${className}`}
      >
        <PlaceholderIllustration category={category} />
        <p className="mt-3 text-sm font-medium text-navy-900">
          Photo placeholder
        </p>
        <p className="mt-1 text-xs text-steel-500 max-w-[26ch]">
          Add studio photo or SolidWorks CAD render when ready
        </p>
        {placeholderSlot && (
          <p className="mt-2 font-mono text-[11px] text-steel-500/90 break-all max-w-full">
            {placeholderSlot}
          </p>
        )}
      </div>
    );
  }

  const isContain = imageFit === 'contain';

  return (
    <div
      className={`relative overflow-hidden ${
        isContain ? 'bg-white p-4 sm:p-5 flex items-center justify-center' : 'bg-steel-100'
      } ${aspectClass} ${className}`}
    >
      <img
        src={resolvedSrc}
        alt={alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full transition-transform duration-500 ease-out ${
          isContain
            ? 'object-contain group-hover:scale-[1.03]'
            : `object-cover ${imagePosition} ${
                cropBottomWatermark
                  ? 'scale-[1.15] origin-top group-hover:scale-[1.18]'
                  : 'group-hover:scale-[1.03]'
              }`
        }`}
      />
    </div>
  );
}
