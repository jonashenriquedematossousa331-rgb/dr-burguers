import { useState } from 'react';
import { MenuItem } from '../types';

interface ProductVisualProps {
  imageUrl?: string;
  visualType?: MenuItem['visualType'];
  alt: string;
  className?: string;
}

export function ProductVisual({
  imageUrl,
  visualType = 'classic',
  alt,
  className = '',
}: ProductVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imageUrl && !imgFailed) {
    return (
      <img
        src={imageUrl}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgFailed(true)}
        className={`h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] ${className}`}
      />
    );
  }

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#1C1C1C] via-[#151515] to-[#0D0D0D] ${className}`}
      role="img"
      aria-label={alt}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 45%, rgba(255, 191, 63, 0.16), transparent 65%)',
        }}
      />
      {visualType === 'fries' && (
        <svg
          viewBox="0 0 160 120"
          className="h-28 w-36 text-[#FFBF3F]"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M42 54L52 104H108L118 54H42Z"
            fill="#1E1E1E"
            stroke="#E6392F"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <rect x="52" y="22" width="10" height="34" rx="2" fill="#FFBF3F" />
          <rect x="66" y="14" width="10" height="42" rx="2" fill="#F5B025" />
          <rect x="80" y="18" width="10" height="38" rx="2" fill="#FFBF3F" />
          <rect x="94" y="25" width="10" height="31" rx="2" fill="#E5A220" />
          <rect x="59" y="29" width="9" height="27" rx="2" fill="#FFD166" />
          <rect x="87" y="28" width="9" height="28" rx="2" fill="#FFD166" />
          <path d="M56 76H104" stroke="rgba(255,255,255,0.16)" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )}
      {visualType === 'drink' && (
        <svg
          viewBox="0 0 160 120"
          className="h-28 w-36"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M92 14L84 36"
            stroke="#E6392F"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <rect
            x="58"
            y="34"
            width="44"
            height="70"
            rx="6"
            fill="#1D1D1D"
            stroke="rgba(245,245,245,0.28)"
            strokeWidth="2.5"
          />
          <rect x="62" y="48" width="36" height="48" rx="3" fill="#2A1210" />
          <circle cx="72" cy="64" r="3" fill="#FFBF3F" opacity="0.6" />
          <circle cx="86" cy="76" r="2.5" fill="#FFBF3F" opacity="0.5" />
          <circle cx="75" cy="85" r="2" fill="#FFBF3F" opacity="0.45" />
          <path d="M54 34H106" stroke="#F5F5F5" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )}
      {visualType === 'dessert' && (
        <svg
          viewBox="0 0 160 120"
          className="h-28 w-36"
          fill="none"
          aria-hidden="true"
        >
          <ellipse cx="80" cy="96" rx="46" ry="10" fill="#1F1F1F" stroke="rgba(255,255,255,0.15)" />
          <path
            d="M46 60C46 54 51 50 57 50H103C109 50 114 54 114 60V88C114 91 111 94 108 94H52C49 94 46 91 46 88V60Z"
            fill="#2C1812"
            stroke="#593326"
            strokeWidth="2.5"
          />
          <path
            d="M46 60C54 66 63 60 71 66C79 72 88 61 96 66C104 71 110 64 114 60"
            stroke="#FFBF3F"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx="80" cy="40" r="8" fill="#E6392F" />
        </svg>
      )}
      {visualType === 'pastel' && (
        <svg
          viewBox="0 0 160 120"
          className="h-28 w-36"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="34"
            y="34"
            width="92"
            height="54"
            rx="6"
            transform="rotate(-4 80 61)"
            fill="#C98A2E"
            stroke="#FFBF3F"
            strokeWidth="2.5"
            strokeDasharray="4 3"
          />
          <rect
            x="44"
            y="43"
            width="72"
            height="36"
            rx="3"
            transform="rotate(-4 80 61)"
            fill="#DF9F3B"
            opacity="0.7"
          />
        </svg>
      )}
      {(visualType === 'classic' || visualType === 'special' || visualType === 'premium') && (
        <svg
          viewBox="0 0 160 120"
          className="h-28 w-36"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M40 52C40 34 58 24 80 24C102 24 120 34 120 52H40Z"
            fill="#D48C3B"
          />
          <rect x="36" y="56" width="88" height="14" rx="7" fill="#5A2B1D" />
          <path
            d="M38 56L54 64L70 56L88 64L104 56L122 62"
            stroke="#FFBF3F"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="42" y="74" width="76" height="14" rx="6" fill="#C47A2C" />
        </svg>
      )}
    </div>
  );
}
