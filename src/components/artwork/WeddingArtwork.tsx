import React from 'react';
import { WEDDING_CONFIG } from '../../config/wedding';

interface ArtworkProps {
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Custom MD Monogram Crest using the couple's uploaded MD logo
 * (dark black + gold ribbon on ivory, luminous ivory + gold ribbon on maroon).
 */
export function MonogramCrest({
  className = '',
  variant = 'ivory',
  size = 112,
}: {
  className?: string;
  variant?: 'ivory' | 'maroon' | 'gold';
  size?: number;
}) {
  const isLightOnDark = variant === 'maroon' || variant === 'gold';
  const src = isLightOnDark
    ? WEDDING_CONFIG.assets.mdLogoLight
    : WEDDING_CONFIG.assets.mdLogoDark;

  if (variant === 'ivory') {
    return (
      <img
        src={src}
        alt={`${WEDDING_CONFIG.monogram} wedding monogram`}
        width={size}
        height={Math.round(size * 0.66)}
        className={`md-logo-img ${className}`}
        style={{
          width: size,
          height: 'auto',
          display: 'block',
          objectFit: 'contain',
        }}
      />
    );
  }

  return (
    <div
      className={`md-crest-medallion ${className}`}
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: Math.round(size * 0.14),
        background:
          variant === 'gold'
            ? 'rgba(9, 54, 58, 0.72)'
            : 'linear-gradient(145deg, #16656b 0%, #09363a 100%)',
        border: `1.5px solid ${variant === 'gold' ? '#E9BEA3' : '#C88A6B'}`,
        boxShadow:
          variant === 'gold'
            ? '0 0 0 5px rgba(233, 190, 163, 0.16), 0 12px 32px rgba(4, 24, 27, 0.42)'
            : '0 0 0 5px rgba(200, 138, 107, 0.14), 0 12px 30px rgba(14, 77, 82, 0.2)',
      }}
    >
      <img
        src={src}
        alt={`${WEDDING_CONFIG.monogram} wedding monogram`}
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          objectFit: 'contain',
        }}
      />
    </div>
  );
}

/**
 * Refined Tamil Kolam-inspired horizontal ornamental rule
 */
export function KolamDivider({
  className = '',
  color = '#C88A6B',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 320 28"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path d="M8 14 H122 M198 14 H312" stroke={color} strokeWidth="0.9" strokeOpacity="0.75" />
      <circle cx="132" cy="14" r="1.6" fill={color} fillOpacity="0.7" />
      <circle cx="188" cy="14" r="1.6" fill={color} fillOpacity="0.7" />
      {/* Interlocking sikku-inspired lotus knot */}
      <path
        d="M142 14 C147 6, 155 6, 160 14 C165 22, 173 22, 178 14 C173 6, 165 6, 160 14 C155 22, 147 22, 142 14 Z"
        stroke={color}
        strokeWidth="1.1"
        fill="none"
      />
      <path
        d="M160 3 L167.5 14 L160 25 L152.5 14 Z"
        stroke={color}
        strokeWidth="0.9"
        fill={color}
        fillOpacity="0.14"
      />
      <circle cx="160" cy="14" r="2.2" fill={color} />
    </svg>
  );
}

/**
 * Subtle geometric Pulli Kolam medallion motif (used as low-opacity architectural watermark)
 */
export function KolamMedallion({ className = '', style }: ArtworkProps) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="0.85">
        {[0, 45, 90, 135].map((rot) => (
          <ellipse
            key={rot}
            cx="120"
            cy="120"
            rx="94"
            ry="32"
            transform={`rotate(${rot} 120 120)`}
            opacity="0.7"
          />
        ))}
        {[0, 30, 60, 90, 120, 150].map((rot) => (
          <ellipse
            key={`inner-${rot}`}
            cx="120"
            cy="120"
            rx="56"
            ry="18"
            transform={`rotate(${rot} 120 120)`}
            opacity="0.55"
          />
        ))}
        <circle cx="120" cy="120" r="108" strokeDasharray="3 5" opacity="0.5" />
        <circle cx="120" cy="120" r="18" opacity="0.8" />
        <circle cx="120" cy="120" r="4" fill="currentColor" />
      </g>
      {/* Pulli dots */}
      <g fill="currentColor" opacity="0.75">
        {[-68, -34, 34, 68].map((dx) =>
          [-34, 0, 34].map((dy) => {
            if (Math.hypot(dx, dy) > 88) return null;
            return <circle key={`${dx}-${dy}`} cx={120 + dx} cy={120 + dy} r="1.5" />;
          }),
        )}
      </g>
    </svg>
  );
}

/**
 * Editorial botanical Jasmine spray (mallipoo buds, subtle dusty rose buds, sage leaves).
 * Layered shading and organic curves provide a refined botanical stationery illustration.
 */
export function JasmineSpray({
  className = '',
  style,
  flip = false,
}: ArtworkProps & { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 280 180"
      fill="none"
      className={className}
      style={{
        transform: flip ? 'scaleX(-1)' : undefined,
        ...style,
      }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="md-sage-leaf" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9AA68B" />
          <stop offset="55%" stopColor="#89967A" />
          <stop offset="100%" stopColor="#616E54" />
        </linearGradient>
        <radialGradient id="md-jasmine-petal" cx="38%" cy="32%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="68%" stopColor="#FAF2E4" />
          <stop offset="100%" stopColor="#E5D4BD" />
        </radialGradient>
        <radialGradient id="md-rose-bud" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#F1CECE" />
          <stop offset="55%" stopColor="#D9A6A6" />
          <stop offset="100%" stopColor="#AE747A" />
        </radialGradient>
        <linearGradient id="md-stem" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6B775C" />
          <stop offset="100%" stopColor="#89967A" />
        </linearGradient>
      </defs>

      {/* Graceful arching stem */}
      <path
        d="M8 158 C56 126, 118 82, 224 44"
        stroke="url(#md-stem)"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.88"
      />
      <path
        d="M72 114 C96 124, 132 132, 174 128"
        stroke="url(#md-stem)"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.78"
      />

      {/* Sage leaves */}
      <path
        d="M34 136 C24 102, 48 76, 78 90 C62 118, 48 130, 34 136 Z"
        fill="url(#md-sage-leaf)"
      />
      <path
        d="M90 102 C104 66, 140 50, 154 74 C128 96, 108 100, 90 102 Z"
        fill="url(#md-sage-leaf)"
        opacity="0.92"
      />
      <path
        d="M116 120 C134 148, 168 152, 182 132 C158 118, 136 116, 116 120 Z"
        fill="url(#md-sage-leaf)"
        opacity="0.88"
      />
      <path
        d="M168 62 C188 32, 222 24, 232 46 C208 62, 188 64, 168 62 Z"
        fill="url(#md-sage-leaf)"
        opacity="0.85"
      />
      {/* Leaf veins */}
      <path
        d="M38 132 C48 116, 58 104, 72 92 M96 98 C114 84, 130 76, 148 74 M124 124 C142 132, 158 136, 174 132"
        stroke="#FFF8EE"
        strokeWidth="0.6"
        strokeOpacity="0.45"
        strokeLinecap="round"
      />

      {/* Subtle dusty rose accent buds */}
      <g transform="translate(56 96) rotate(-24)">
        <ellipse cx="0" cy="0" rx="10" ry="7" fill="url(#md-rose-bud)" />
        <path d="M-8 0 C-3 -5, 4 -5, 8 0" stroke="#FFF8EE" strokeWidth="0.6" strokeOpacity="0.55" />
      </g>
      <g transform="translate(154 114) rotate(18)">
        <ellipse cx="0" cy="0" rx="9" ry="6.5" fill="url(#md-rose-bud)" opacity="0.92" />
      </g>

      {/* Open Madurai Jasmine blossom cluster 1 */}
      <g transform="translate(88 94)">
        {[0, 52, 104, 156, 208, 260, 312].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-13"
            rx="6.2"
            ry="13"
            fill="url(#md-jasmine-petal)"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="4.2" fill="#E6C98B" />
        <circle cx="0" cy="0" r="2" fill="#B89555" />
      </g>

      {/* Open Jasmine blossom cluster 2 */}
      <g transform="translate(132 76) scale(0.82)">
        {[20, 72, 124, 176, 228, 280, 332].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-12.5"
            rx="5.8"
            ry="12.5"
            fill="url(#md-jasmine-petal)"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="3.8" fill="#E6C98B" />
        <circle cx="0" cy="0" r="1.8" fill="#B89555" />
      </g>

      {/* Trailing jasmine teardrop buds (mallipoo) */}
      <g transform="translate(178 60) rotate(56)">
        <path d="M0 -14 C6 -6, 6 6, 0 12 C-6 6, -6 -6, 0 -14 Z" fill="url(#md-jasmine-petal)" />
        <path d="M-3.5 9 L0 14 L3.5 9" fill="#6F7D61" />
      </g>
      <g transform="translate(212 46) rotate(72)">
        <path d="M0 -13 C5.5 -5, 5.5 5, 0 11 C-5.5 5, -5.5 -5, 0 -13 Z" fill="url(#md-jasmine-petal)" />
        <path d="M-3 8 L0 13 L3 8" fill="#6F7D61" />
      </g>
      <g transform="translate(242 36) rotate(82)">
        <path d="M0 -11 C4.5 -4, 4.5 4, 0 9 C-4.5 4, -4.5 -4, 0 -11 Z" fill="url(#md-jasmine-petal)" />
        <path d="M-2.5 6.5 L0 11 L2.5 6.5" fill="#6F7D61" />
      </g>
      <g transform="translate(116 126) rotate(122)">
        <path d="M0 -12 C5 -4.5, 5 4.5, 0 10 C-5 4.5, -5 -4.5, 0 -12 Z" fill="url(#md-jasmine-petal)" />
        <path d="M-3 7.5 L0 12 L3 7.5" fill="#6F7D61" />
      </g>
      <g transform="translate(178 128) rotate(102)">
        <path d="M0 -11 C4.8 -4.2, 4.8 4.2, 0 9.5 C-4.8 4.2, -4.8 -4.2, 0 -11 Z" fill="url(#md-jasmine-petal)" />
        <path d="M-2.6 7 L0 11.5 L2.6 7" fill="#6F7D61" />
      </g>
    </svg>
  );
}

/**
 * Traditional South Indian Antique Brass Kuthuvilakku Lamp with animated warm glow
 */
export function KuthuvilakkuLamp({ className = '', style }: ArtworkProps) {
  return (
    <svg
      viewBox="0 0 140 280"
      fill="none"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="md-brass" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6E5225" />
          <stop offset="28%" stopColor="#D7B776" />
          <stop offset="52%" stopColor="#F0D89F" />
          <stop offset="76%" stopColor="#A68243" />
          <stop offset="100%" stopColor="#5D441E" />
        </linearGradient>
        <radialGradient id="md-flame-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE9A8" stopOpacity="0.82" />
          <stop offset="40%" stopColor="#E6B25E" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#E6B25E" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="md-flame-core" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF2" />
          <stop offset="50%" stopColor="#FFD26A" />
          <stop offset="100%" stopColor="#C97324" />
        </linearGradient>
      </defs>

      {/* Ambient warm flame halo */}
      <circle cx="70" cy="48" r="46" fill="url(#md-flame-halo)" className="kuthu-halo" />

      {/* Living flame */}
      <g className="kuthu-flame">
        <path
          d="M70 16 C78 34, 82 47, 70 60 C58 47, 62 34, 70 16 Z"
          fill="url(#md-flame-core)"
        />
        <path
          d="M70 29 C74 39, 76 46, 70 54 C64 46, 66 39, 70 29 Z"
          fill="#FFFDF5"
          opacity="0.92"
        />
      </g>

      {/* Top kalasam finial */}
      <path d="M64 74 C64 66, 76 66, 76 74 L73 84 H67 Z" fill="url(#md-brass)" />
      <circle cx="70" cy="67" r="4" fill="url(#md-brass)" />

      {/* Five-wick oil bowl (agal) */}
      <path
        d="M30 88 C42 98, 98 98, 110 88 C105 106, 90 112, 70 112 C50 112, 35 106, 30 88 Z"
        fill="url(#md-brass)"
      />
      <ellipse cx="70" cy="88" rx="40" ry="6.5" fill="#9A763B" stroke="#E5C88B" strokeWidth="1" />
      <ellipse cx="70" cy="88" rx="30" ry="3.5" fill="#5A3F1A" />
      {/* Secondary tiny edge flames */}
      <path d="M40 82 C42 75, 44 79, 41 85 C39 84, 39 83, 40 82 Z" fill="#FFD575" opacity="0.88" className="kuthu-flame-side" />
      <path d="M100 82 C102 75, 104 79, 101 85 C99 84, 99 83, 100 82 Z" fill="#FFD575" opacity="0.88" className="kuthu-flame-side" />

      {/* Sculpted stem (thandhu) */}
      <path
        d="M62 112 H78 L75 130 H65 Z"
        fill="url(#md-brass)"
      />
      <ellipse cx="70" cy="134" rx="13" ry="5" fill="url(#md-brass)" />
      <rect x="65" y="138" width="10" height="36" rx="2" fill="url(#md-brass)" />
      <ellipse cx="70" cy="156" rx="11" ry="4" fill="url(#md-brass)" />
      <ellipse cx="70" cy="178" rx="16" ry="5.5" fill="url(#md-brass)" />
      <rect x="64" y="182" width="12" height="42" rx="2" fill="url(#md-brass)" />
      <ellipse cx="70" cy="204" rx="12" ry="4.2" fill="url(#md-brass)" />

      {/* Flared lotus pedestal base */}
      <path
        d="M52 224 H88 C94 236, 106 248, 114 256 H26 C34 248, 46 236, 52 224 Z"
        fill="url(#md-brass)"
      />
      <rect x="20" y="256" width="100" height="9" rx="4" fill="url(#md-brass)" />
      {/* Jasmine garland ring around pedestal */}
      <g fill="#FFF8EE" stroke="#E2CEB0" strokeWidth="0.4">
        <circle cx="48" cy="244" r="4" />
        <circle cx="56" cy="248" r="4.3" />
        <circle cx="65" cy="250" r="4.5" />
        <circle cx="75" cy="250" r="4.5" />
        <circle cx="84" cy="248" r="4.3" />
        <circle cx="92" cy="244" r="4" />
      </g>
    </svg>
  );
}

/**
 * Interlocked Antique 22k Gold Wedding Rings
 */
export function GoldRingsEmblem({ className = '', style }: ArtworkProps) {
  return (
    <svg
      viewBox="0 0 220 120"
      fill="none"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="md-ring-gold-1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9A7638" />
          <stop offset="28%" stopColor="#EAD095" />
          <stop offset="52%" stopColor="#B89555" />
          <stop offset="78%" stopColor="#F4E0AE" />
          <stop offset="100%" stopColor="#81612C" />
        </linearGradient>
        <linearGradient id="md-ring-gold-2" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#8C6A31" />
          <stop offset="30%" stopColor="#F0D79D" />
          <stop offset="58%" stopColor="#B89555" />
          <stop offset="85%" stopColor="#E6C783" />
          <stop offset="100%" stopColor="#705121" />
        </linearGradient>
      </defs>

      {/* Soft ground shadow */}
      <ellipse cx="110" cy="102" rx="68" ry="6" fill="#382820" fillOpacity="0.1" />

      {/* Left ring (full back) */}
      <circle
        cx="84"
        cy="60"
        r="34"
        stroke="url(#md-ring-gold-1)"
        strokeWidth="8.5"
        fill="none"
      />
      <circle
        cx="84"
        cy="60"
        r="37.5"
        stroke="#FFF8EE"
        strokeWidth="0.8"
        strokeOpacity="0.45"
        fill="none"
      />

      {/* Right ring */}
      <circle
        cx="136"
        cy="60"
        r="34"
        stroke="url(#md-ring-gold-2)"
        strokeWidth="8.5"
        fill="none"
      />
      <circle
        cx="136"
        cy="60"
        r="37.5"
        stroke="#FFF8EE"
        strokeWidth="0.8"
        strokeOpacity="0.4"
        fill="none"
      />

      {/* Interlock arc segment (top crossing from left ring over right ring) */}
      <path
        d="M108 36 A34 34 0 0 1 118 60"
        stroke="url(#md-ring-gold-1)"
        strokeWidth="8.5"
        strokeLinecap="butt"
        fill="none"
      />
      {/* Delicate solitaire diamond glint on right ring */}
      <g transform="translate(159 35)">
        <path d="M0 -8 L5 0 L0 8 L-5 0 Z" fill="#FFFDF8" stroke="#B89555" strokeWidth="0.7" />
        <path d="M0 -13 V-9 M0 9 V13 M-10 0 H-6 M6 0 H10" stroke="#EAD095" strokeWidth="0.9" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/**
 * Architectural fine-line South Indian Dravidian Temple Gopuram silhouette
 */
export function TempleGopuramArch({ className = '', style }: ArtworkProps) {
  return (
    <svg
      viewBox="0 0 560 220"
      fill="none"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1" strokeOpacity="0.72">
        {/* Baseline */}
        <path d="M20 210 H540" strokeWidth="1.2" />
        {/* Tiered Gopuram center tower */}
        <path d="M180 210 V174 H380 V210" />
        <path d="M196 174 V142 H364 V174" />
        <path d="M214 142 V112 H346 V142" />
        <path d="M230 112 V86 H330 V112" />
        <path d="M244 86 V64 H316 V86" />
        {/* Barrel-vaulted shala roof */}
        <path d="M238 64 C244 38, 316 38, 322 64 Z" />
        {/* Five golden kalasams */}
        {[254, 267, 280, 293, 306].map((kx) => (
          <g key={kx}>
            <path d={`M${kx} 40 V31`} strokeWidth="1.2" />
            <circle cx={kx} cy="29" r="2" fill="currentColor" />
          </g>
        ))}

        {/* Fine carved window arches on tiers */}
        {[202, 232, 262, 292, 322, 352].map((x) => (
          <path key={`t1-${x}`} d={`M${x} 174 V158 C${x} 150, ${x + 12} 150, ${x + 12} 158 V174`} opacity="0.65" />
        ))}
        {[222, 248, 274, 300, 326].map((x) => (
          <path key={`t2-${x}`} d={`M${x} 142 V127 C${x} 120, ${x + 10} 120, ${x + 10} 127 V142`} opacity="0.6" />
        ))}
        {[238, 260, 282, 304].map((x) => (
          <path key={`t3-${x}`} d={`M${x} 112 V98 C${x} 92, ${x + 9} 92, ${x + 9} 98 V112`} opacity="0.55" />
        ))}

        {/* Central temple gateway archway */}
        <path d="M258 210 V170 C258 156, 302 156, 302 170 V210" strokeWidth="1.4" />
        <path d="M266 210 V173 C266 163, 294 163, 294 173 V210" strokeOpacity="0.45" />

        {/* Flanking mandapam colonnade pillars */}
        {[64, 102, 140, 420, 458, 496].map((px) => (
          <g key={`p-${px}`} opacity="0.55">
            <rect x={px - 5} y="156" width="10" height="54" />
            <path d={`M${px - 9} 156 H${px + 9} M${px - 7} 166 H${px + 7} M${px - 8} 210 H${px + 8}`} />
          </g>
        ))}
        <path d="M46 156 H180 M380 156 H514" strokeWidth="1.1" opacity="0.6" />
        <path d="M54 148 H180 M380 148 H506" strokeWidth="0.7" opacity="0.4" />
      </g>
    </svg>
  );
}
