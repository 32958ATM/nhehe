import { useState } from 'react';
import { Compass } from 'lucide-react';
import type { VisualArtVariant } from '../data/hungYenData';

interface MediaVisualProps {
  src?: string;
  artVariant?: VisualArtVariant;
  alt: string;
  className?: string;
}

function HeritageVectorArtwork({ variant }: { variant: VisualArtVariant }) {
  switch (variant) {
    case 'xuan-quan':
      return (
        <div className="w-full h-full bg-gradient-to-br from-emerald-900 via-emerald-700 to-amber-600 relative overflow-hidden flex items-center justify-center">
          <svg
            viewBox="0 0 400 260"
            className="w-full h-full"
            aria-hidden="true"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <linearGradient id="xqSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#064e3b" />
                <stop offset="55%" stopColor="#047857" />
                <stop offset="100%" stopColor="#fef3c7" />
              </linearGradient>
            </defs>
            <rect width="400" height="260" fill="url(#xqSky)" />
            <circle cx="310" cy="65" r="28" fill="#fde68a" opacity="0.85" />
            <path
              d="M0 175 Q110 148 220 172 T400 165 L400 260 L0 260 Z"
              fill="#065f46"
              opacity="0.7"
            />
            <path
              d="M0 198 Q140 178 260 202 T400 192 L400 260 L0 260 Z"
              fill="#022c22"
            />
            {[45, 95, 145, 200, 255, 310, 355].map((cx, idx) => (
              <g key={cx} transform={`translate(${cx}, ${196 + (idx % 2) * 14})`}>
                <line x1="0" y1="0" x2="0" y2="28" stroke="#86efac" strokeWidth="2.5" />
                <circle
                  cx="0"
                  cy="-4"
                  r={idx % 2 === 0 ? 11 : 9}
                  fill={idx % 3 === 0 ? '#f59e0b' : idx % 3 === 1 ? '#fb7185' : '#fef08a'}
                />
                <circle cx="0" cy="-4" r="4" fill="#92400e" opacity="0.65" />
              </g>
            ))}
          </svg>
        </div>
      );

    case 'hai-trieu':
      return (
        <div className="w-full h-full bg-gradient-to-b from-teal-900 to-emerald-950 relative overflow-hidden">
          <svg
            viewBox="0 0 400 260"
            className="w-full h-full"
            aria-hidden="true"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <linearGradient id="htSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#134e4a" />
                <stop offset="60%" stopColor="#0f766e" />
                <stop offset="100%" stopColor="#fde68a" />
              </linearGradient>
            </defs>
            <rect width="400" height="165" fill="url(#htSky)" />
            <rect y="165" width="400" height="95" fill="#064e3b" />
            <circle cx="200" cy="112" r="36" fill="#fef3c7" opacity="0.3" />
            {/* Temple pavilion silhouette */}
            <path d="M135 165 L265 165 L265 135 L135 135 Z" fill="#1c1917" opacity="0.65" />
            <path d="M118 136 Q200 108 282 136 L252 118 L148 118 Z" fill="#7c2d12" />
            <path d="M140 118 Q200 94 260 118 L200 92 Z" fill="#9a3412" />
            {/* Lotus leaves & blooms */}
            {[65, 135, 225, 320].map((lx, idx) => (
              <g key={lx} transform={`translate(${lx}, ${205 + (idx % 2) * 18})`}>
                <ellipse cx="0" cy="6" rx="28" ry="8" fill="#15803d" />
                <path d="M-8 2 Q0 -16 8 2 Z" fill="#f472b6" />
                <path d="M-13 3 Q-4 -10 0 3 Z" fill="#fbcfe8" />
                <path d="M0 3 Q4 -10 13 3 Z" fill="#fbcfe8" />
              </g>
            ))}
          </svg>
        </div>
      );

    case 'ho-ban-nguyet':
      return (
        <div className="w-full h-full bg-gradient-to-b from-slate-900 via-amber-900 to-emerald-950 relative overflow-hidden">
          <svg
            viewBox="0 0 400 260"
            className="w-full h-full"
            aria-hidden="true"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <linearGradient id="bnSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="65%" stopColor="#92400e" />
                <stop offset="100%" stopColor="#fbbf24" />
              </linearGradient>
            </defs>
            <rect width="400" height="155" fill="url(#bnSky)" />
            <rect y="155" width="400" height="105" fill="#0f3d2e" />
            {/* Crescent moon & reflection */}
            <path
              d="M275 48 A22 22 0 1 0 296 76 A17 17 0 1 1 275 48 Z"
              fill="#fef3c7"
            />
            {/* Ancient banyan canopy */}
            <ellipse cx="115" cy="108" rx="64" ry="38" fill="#14532d" />
            <rect x="106" y="118" width="16" height="38" fill="#451a03" />
            {/* Temple & water shimmer */}
            <path d="M190 155 L290 155 L290 128 L190 128 Z" fill="#7f1d1d" />
            <path d="M175 129 Q240 105 305 129 Z" fill="#b45309" />
            {[180, 200, 222].map((yPos, idx) => (
              <line
                key={yPos}
                x1={155 + idx * 18}
                y1={yPos}
                x2={270 - idx * 14}
                y2={yPos}
                stroke="#fde68a"
                strokeWidth="2"
                opacity="0.45"
              />
            ))}
          </svg>
        </div>
      );

    case 'ga-dong-tao':
      return (
        <div className="w-full h-full bg-gradient-to-br from-amber-900 via-stone-800 to-amber-700 relative overflow-hidden">
          <svg
            viewBox="0 0 400 260"
            className="w-full h-full"
            aria-hidden="true"
            preserveAspectRatio="xMidYMid slice"
          >
            <rect width="400" height="260" fill="#292524" />
            <circle cx="200" cy="130" r="95" fill="#78350f" opacity="0.45" />
            {/* Ceramic platter with Dong Tao heritage motif */}
            <ellipse cx="200" cy="164" rx="122" ry="44" fill="#e7e5e4" />
            <ellipse cx="200" cy="160" rx="108" ry="36" fill="#f5f5f4" stroke="#0f766e" strokeWidth="2.5" strokeDasharray="6 4" />
            {/* Golden glazed portions + lime leaves */}
            <ellipse cx="185" cy="154" rx="46" ry="22" fill="#d97706" />
            <ellipse cx="222" cy="150" rx="34" ry="18" fill="#b45309" />
            <ellipse cx="152" cy="168" rx="18" ry="9" fill="#15803d" transform="rotate(-14 152 168)" />
            <ellipse cx="250" cy="166" rx="18" ry="9" fill="#166534" transform="rotate(18 250 166)" />
            {/* Dipping bowl */}
            <circle cx="290" cy="112" r="24" fill="#f5f5f4" stroke="#d97706" strokeWidth="2" />
            <circle cx="290" cy="112" r="16" fill="#fef08a" />
            <circle cx="290" cy="112" r="5" fill="#dc2626" />
          </svg>
        </div>
      );

    case 'tuong-ban':
      return (
        <div className="w-full h-full bg-gradient-to-br from-amber-950 via-amber-800 to-stone-900 relative overflow-hidden">
          <svg
            viewBox="0 0 400 260"
            className="w-full h-full"
            aria-hidden="true"
            preserveAspectRatio="xMidYMid slice"
          >
            <rect width="400" height="260" fill="#1c1917" />
            <circle cx="200" cy="128" r="100" fill="#b45309" opacity="0.32" />
            {/* Traditional earthen jar (chum sanh) */}
            <ellipse cx="150" cy="196" rx="54" ry="14" fill="#0c0a09" opacity="0.5" />
            <path d="M110 112 Q95 162 122 195 L178 195 Q205 162 190 112 Z" fill="#7c2d12" />
            <ellipse cx="150" cy="112" rx="40" ry="12" fill="#9a3412" stroke="#d97706" strokeWidth="2" />
            <ellipse cx="150" cy="112" rx="31" ry="8" fill="#d97706" />
            {/* Golden bowl of Tuong Ban sauce */}
            <ellipse cx="268" cy="184" rx="48" ry="16" fill="#e7e5e4" />
            <ellipse cx="268" cy="176" rx="44" ry="14" fill="#f5f5f4" />
            <ellipse cx="268" cy="176" rx="35" ry="10" fill="#d97706" />
            <circle cx="264" cy="176" r="4" fill="#b91c1c" />
            {/* Sunbeams symbolizing traditional sun-fermentation */}
            <circle cx="315" cy="58" r="22" fill="#fbbf24" opacity="0.85" />
          </svg>
        </div>
      );
  }
}

export function MediaVisual({ src, artVariant, alt, className = '' }: MediaVisualProps) {
  const [hasError, setHasError] = useState(false);

  if (src && !hasError) {
    return (
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  if (artVariant) {
    return (
      <div className={`w-full h-full ${className}`} role="img" aria-label={alt}>
        <HeritageVectorArtwork variant={artVariant} />
      </div>
    );
  }

  return (
    <div
      className={`w-full h-full bg-gradient-to-br from-emerald-900 via-emerald-800 to-amber-700 flex flex-col items-center justify-center text-white/90 p-6 text-center ${className}`}
      role="img"
      aria-label={alt}
    >
      <Compass className="w-8 h-8 text-amber-300 mb-2" />
      <span className="text-sm font-semibold">{alt}</span>
    </div>
  );
}
