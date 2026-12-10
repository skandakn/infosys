import React from 'react';

export function RobotMascot({ compact = false, size = 340 }) {
  return (
    <svg
      width={size}
      height={compact ? size * 1.12 : size * 1.32}
      viewBox="0 0 320 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'block', transition: 'all 0.45s cubic-bezier(0.22, 1, 0.36, 1)' }}
    >
      <defs>
        <linearGradient id="headWhite" x1="160" y1="32" x2="160" y2="210" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#ECEEF2" />
          <stop offset="100%" stopColor="#D7DCE6" />
        </linearGradient>
        <linearGradient id="visorDark" x1="160" y1="54" x2="160" y2="184" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1A1B20" />
          <stop offset="100%" stopColor="#2B2D34" />
        </linearGradient>
        <linearGradient id="bodyWhite" x1="160" y1="224" x2="160" y2="404" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="68%" stopColor="#ECEEF3" />
          <stop offset="100%" stopColor="#D5DAE3" />
        </linearGradient>
        <linearGradient id="chestBlue" x1="160" y1="230" x2="160" y2="365" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9CD1EE" />
          <stop offset="45%" stopColor="#72B5DC" />
          <stop offset="100%" stopColor="#4693C0" />
        </linearGradient>
        <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E6FFFF" />
          <stop offset="55%" stopColor="#BDFBFD" />
          <stop offset="85%" stopColor="#32E4FA" />
          <stop offset="100%" stopColor="#32E4FA" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="floorShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#08172E" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#000028" stopOpacity="0" />
        </radialGradient>
        <filter id="cyanBlur" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Top cyan halo rim */}
      {!compact && (
        <ellipse cx="160" cy="36" rx="92" ry="12" fill="#13F0FA" opacity="0.92" filter="url(#cyanBlur)" />
      )}

      {/* Side ear cups and antennae (revealed prominently in compact state) */}
      <g
        style={{
          opacity: compact ? 1 : 0.45,
          transition: 'opacity 0.35s ease',
        }}
      >
        {/* Left ear cup + antenna */}
        <rect x="26" y="102" width="20" height="44" rx="10" fill="#5CAED8" />
        <path
          d="M34 106 C30 78, 22 48, 26 30 C30 22, 42 26, 44 46 C46 66, 44 92, 44 106 Z"
          fill="url(#headWhite)"
        />
        {/* Right ear cup + antenna */}
        <rect x="274" y="102" width="20" height="44" rx="10" fill="#5CAED8" />
        <path
          d="M286 106 C290 78, 298 48, 294 30 C290 22, 278 26, 276 46 C274 66, 276 92, 276 106 Z"
          fill="url(#headWhite)"
        />
      </g>

      {/* Neck shadow */}
      <rect x="128" y="198" width="64" height="36" rx="12" fill="#CDD3DF" />
      <ellipse cx="160" cy="212" rx="34" ry="8" fill="#B5BCCB" opacity="0.55" />

      {/* Outer Head */}
      <rect x="34" y="34" width="252" height="174" rx="58" fill="url(#headWhite)" />

      {/* Dark Visor */}
      <rect x="50" y="50" width="220" height="142" rx="44" fill="url(#visorDark)" />

      {/* Eyes */}
      {compact ? (
        <g filter="url(#cyanBlur)">
          <rect x="92" y="114" width="42" height="8" rx="4" fill="#63F1FB" />
          <rect x="186" y="114" width="42" height="8" rx="4" fill="#63F1FB" />
        </g>
      ) : (
        <g filter="url(#cyanBlur)">
          <rect className="robot-eye-blink" x="88" y="88" width="46" height="44" rx="14" fill="#CAFDFF" />
          <rect className="robot-eye-blink" x="186" y="88" width="46" height="44" rx="14" fill="#CAFDFF" />
        </g>
      )}

      {/* Lower Torso / Body */}
      <path
        d="M52 330 C46 266, 74 226, 114 226 L206 226 C246 226, 274 266, 268 330 C262 378, 224 402, 160 402 C96 402, 58 378, 52 330 Z"
        fill="url(#bodyWhite)"
      />

      {/* Side arms */}
      <path d="M52 290 C36 306, 36 346, 54 368" stroke="#D3D8E3" strokeWidth="14" strokeLinecap="round" opacity="0.65" />
      <path d="M268 290 C284 306, 284 346, 266 368" stroke="#D3D8E3" strokeWidth="14" strokeLinecap="round" opacity="0.65" />

      {/* Blue Chest Armor Bib */}
      <path
        d="M78 232 C108 242, 212 242, 242 232 C254 270, 232 328, 206 352 C180 358, 140 358, 114 352 C88 328, 66 270, 78 232 Z"
        fill="url(#chestBlue)"
      />

      {/* Collar inner curve accent */}
      <path
        d="M94 244 C126 262, 194 262, 226 244"
        stroke="#E4F5FC"
        strokeWidth="4.5"
        strokeLinecap="round"
        opacity="0.72"
      />

      {/* Glowing Chest Core */}
      {compact ? (
        <g>
          <circle cx="160" cy="300" r="21" fill="#3D91BE" />
          <circle cx="160" cy="300" r="16" fill="#46A6D4" />
        </g>
      ) : (
        <g>
          <circle cx="160" cy="298" r="36" fill="url(#coreGlow)" opacity="0.75" />
          <circle cx="160" cy="298" r="24" fill="#CAFDFF" stroke="#4FE8FA" strokeWidth="4" />
        </g>
      )}

      {/* Subtle shadow below robot in compact mode */}
      {compact && <ellipse cx="160" cy="412" rx="76" ry="8" fill="url(#floorShadow)" />}
    </svg>
  );
}

export function RobotAvatar({ size = 30 }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: '#bfeaf5',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        flexShrink: 0,
      }}
    >
      <svg width={size * 0.85} height={size * 0.85} viewBox="0 0 64 64" fill="none">
        <rect x="10" y="10" width="44" height="30" rx="11" fill="#FFFFFF" />
        <rect x="14" y="14" width="36" height="22" rx="8" fill="#1F2128" />
        <rect x="20" y="21" width="8" height="8" rx="2.5" fill="#9BF8FF" />
        <rect x="36" y="21" width="8" height="8" rx="2.5" fill="#9BF8FF" />
        <path d="M16 44 C20 40, 44 40, 48 44 L44 58 L20 58 Z" fill="#5CB2DC" />
        <circle cx="32" cy="50" r="4.5" fill="#C7FDFF" />
      </svg>
    </div>
  );
}
