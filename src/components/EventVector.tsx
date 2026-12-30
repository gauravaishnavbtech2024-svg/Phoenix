'use client'

import type { ReactNode } from 'react'

interface EventVectorProps {
  id: string
  category?: string
  className?: string
}

/**
 * Custom vector illustration for each of the 16 Phoenix TechFest events.
 * Uses Phoenix red/orange (#E51624, #E51624, #FF2438) and university electric blue (#1E4FA8, #4D8EFF).
 */
export default function EventVector({ id, category = 'Technical', className = '' }: EventVectorProps) {
  const isFire = ['Technical', 'Cultural'].includes(category)
  const primary = isFire ? '#E51624' : '#1E4FA8'
  const secondary = isFire ? '#1E4FA8' : '#E51624'
  const accent = isFire ? '#FF2438' : '#4D8EFF'

  const renderArtwork = (): ReactNode => {
    switch (id) {
      case 'novax-27':
        return (
          <g>
            {/* Circuit traces */}
            <path d="M24 44h48l12 14h24M296 44h-48l-12 14h-24M32 104h42l10-12h20M288 104h-42l-10-12h-20" stroke="#1E4FA8" strokeOpacity="0.45" strokeWidth="1.5" fill="none" />
            <circle cx="24" cy="44" r="3" fill="#4D8EFF" />
            <circle cx="296" cy="44" r="3" fill="#4D8EFF" />
            <circle cx="32" cy="104" r="3" fill="#E51624" />
            <circle cx="288" cy="104" r="3" fill="#E51624" />
            {/* Laptop / Terminal frame */}
            <rect x="104" y="30" width="112" height="72" rx="4" fill="#07112B" stroke="#E51624" strokeWidth="2" />
            <path d="M90 106h140l-8 8H98l-8-8Z" fill="#102454" stroke="#1E4FA8" strokeWidth="1.5" />
            {/* Code brackets & lightning */}
            <path d="M134 56l-12 10 12 10M186 56l12 10-12 10" stroke="#4D8EFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M164 46l-10 19h9l-4 17 13-21h-9l5-15Z" fill="#FF2438" stroke="#FFFFFF" strokeWidth="0.8" />
          </g>
        )

      case 'game-jam-24-hours':
        return (
          <g>
            {/* 24H Orbital ring */}
            <circle cx="160" cy="72" r="50" stroke="#1E4FA8" strokeOpacity="0.3" strokeWidth="1.5" strokeDasharray="6 5" fill="none" />
            {/* Gamepad silhouette */}
            <path d="M112 58c-12 0-22 14-24 30-2 11 6 18 14 14l14-10h88l14 10c8 4 16-3 14-14-2-16-12-30-24-30H112Z" fill="#0A1A40" stroke="#E51624" strokeWidth="2" />
            {/* D-Pad */}
            <path d="M122 68v16M114 76h16" stroke="#4D8EFF" strokeWidth="3.5" strokeLinecap="round" />
            {/* Action buttons */}
            <circle cx="194" cy="70" r="3" fill="#E51624" />
            <circle cx="204" cy="76" r="3" fill="#FF2438" />
            <circle cx="194" cy="82" r="3" fill="#4D8EFF" />
            <circle cx="184" cy="76" r="3" fill="#FFFFFF" />
            {/* Pixel sparks */}
            <rect x="70" y="36" width="6" height="6" fill="#E51624" opacity="0.8" />
            <rect x="242" y="38" width="6" height="6" fill="#4D8EFF" opacity="0.8" />
            <rect x="157" y="32" width="6" height="6" fill="#FF2438" />
          </g>
        )

      case 'ipl-auction':
        return (
          <g>
            {/* Soundblock / Auction base */}
            <rect x="108" y="102" width="104" height="10" rx="2" fill="#0A1A40" stroke="#1E4FA8" strokeWidth="1.8" />
            {/* Gavel */}
            <g transform="rotate(-28 160 66)">
              <rect x="134" y="42" width="46" height="22" rx="3" fill="#102454" stroke="#E51624" strokeWidth="2" />
              <line x1="157" y1="64" x2="157" y2="108" stroke="#FF2438" strokeWidth="4" strokeLinecap="round" />
            </g>
            {/* Cricket ball & speed arcs */}
            <circle cx="222" cy="54" r="14" fill="#8F0A14" stroke="#E51624" strokeWidth="2" />
            <path d="M214 44c5 6 5 14 0 20M230 44c-5 6-5 14 0 20" stroke="#FFFFFF" strokeWidth="1.2" fill="none" strokeDasharray="2 2" />
            {/* Bidding paddle */}
            <rect x="82" y="42" width="28" height="34" rx="4" fill="#0A1A40" stroke="#4D8EFF" strokeWidth="1.8" />
            <line x1="96" y1="76" x2="96" y2="96" stroke="#4D8EFF" strokeWidth="2.5" strokeLinecap="round" />
            <text x="96" y="63" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="bold">₹</text>
          </g>
        )

      case 'rc-car':
        return (
          <g>
            {/* Track speed lines */}
            <path d="M36 106h248" stroke="#1E4FA8" strokeOpacity="0.45" strokeWidth="2" />
            <path d="M44 62h38M32 76h46M52 90h28" stroke="#E51624" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
            {/* Wireless signal arcs */}
            <path d="M150 38a18 18 0 0 1 20 0M143 30a28 28 0 0 1 34 0" stroke="#4D8EFF" strokeWidth="2" strokeLinecap="round" fill="none" />
            {/* RC Car Chassis */}
            <path d="M88 88l18-24h58l28 14 36 4c8 2 10 10 4 14H86c-6 0-6-6 2-8Z" fill="#0A1A40" stroke="#E51624" strokeWidth="2.2" />
            {/* Spoiler */}
            <path d="M86 64l-14-12h16l6 12" fill="#E51624" stroke="#FFFFFF" strokeWidth="1" />
            {/* Wheels */}
            <circle cx="118" cy="96" r="14" fill="#040917" stroke="#4D8EFF" strokeWidth="2.5" />
            <circle cx="118" cy="96" r="5" fill="#E51624" />
            <circle cx="204" cy="96" r="14" fill="#040917" stroke="#4D8EFF" strokeWidth="2.5" />
            <circle cx="204" cy="96" r="5" fill="#E51624" />
          </g>
        )

      case 'bgmi':
        return (
          <g>
            {/* Tactical Crosshair */}
            <circle cx="160" cy="72" r="44" stroke="#E51624" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="8 6" fill="none" />
            <circle cx="160" cy="72" r="28" stroke="#4D8EFF" strokeOpacity="0.65" strokeWidth="1.5" fill="none" />
            <path d="M160 18v18M160 108v18M106 72h18M196 72h18" stroke="#E51624" strokeWidth="2" strokeLinecap="round" />
            {/* Level-3 Helmet Silhouette */}
            <path d="M138 76c0-16 10-28 22-28s22 12 22 28v16h-44V76Z" fill="#0A1A40" stroke="#FFFFFF" strokeWidth="2" />
            <rect x="145" y="68" width="30" height="9" rx="2" fill="#1E4FA8" stroke="#4D8EFF" strokeWidth="1.2" />
            <path d="M148 84h24" stroke="#E51624" strokeWidth="2" />
          </g>
        )

      case 'free-fire':
        return (
          <g>
            {/* Flame Wings */}
            <path d="M160 112c-30-10-58-34-70-64 18 10 34 14 48 12-10-12-14-26-10-38 14 14 24 22 32 30 8-8 18-16 32-30 4 12 0 26-10 38 14 2 30-2 48-12-12 30-40 54-70 64Z" fill="#8F0A14" fillOpacity="0.6" stroke="#E51624" strokeWidth="2" />
            {/* Central Flame Core */}
            <path d="M160 32c10 18 20 28 20 44a20 20 0 0 1-40 0c0-16 10-26 20-44Z" fill="#E51624" stroke="#FF2438" strokeWidth="1.5" />
            <path d="M160 54c5 10 10 16 10 24a10 10 0 0 1-20 0c0-8 5-14 10-24Z" fill="#4D8EFF" />
          </g>
        )

      case 'cod':
        return (
          <g>
            {/* Radar Rings */}
            <circle cx="160" cy="72" r="48" stroke="#1E4FA8" strokeOpacity="0.35" strokeWidth="1.5" fill="none" />
            <circle cx="160" cy="72" r="30" stroke="#1E4FA8" strokeOpacity="0.45" strokeWidth="1.2" fill="none" />
            <path d="M160 72l34-34" stroke="#4D8EFF" strokeWidth="2" strokeLinecap="round" />
            {/* Tactical Shield / Dog Tag */}
            <rect x="134" y="46" width="32" height="48" rx="4" transform="rotate(-10 150 70)" fill="#0A1A40" stroke="#E51624" strokeWidth="2" />
            <rect x="154" y="50" width="32" height="48" rx="4" transform="rotate(8 170 74)" fill="#102454" stroke="#4D8EFF" strokeWidth="2" />
            <path d="M164 68l6 6 10-12" stroke="#FF2438" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </g>
        )

      case 'ideathon-qr-quest':
        return (
          <g>
            {/* QR Matrix Frame */}
            <rect x="116" y="30" width="88" height="84" rx="4" fill="#07112B" stroke="#1E4FA8" strokeWidth="2" />
            {/* Corner Finder Squares */}
            <rect x="126" y="40" width="20" height="20" fill="none" stroke="#E51624" strokeWidth="2.5" />
            <rect x="132" y="46" width="8" height="8" fill="#FF2438" />
            <rect x="174" y="40" width="20" height="20" fill="none" stroke="#4D8EFF" strokeWidth="2.5" />
            <rect x="180" y="46" width="8" height="8" fill="#4D8EFF" />
            <rect x="126" y="84" width="20" height="20" fill="none" stroke="#4D8EFF" strokeWidth="2.5" />
            <rect x="132" y="90" width="8" height="8" fill="#4D8EFF" />
            {/* Idea Spark + QR Dots */}
            <path d="M160 54c6 0 10 4 10 10 0 4-2 7-5 9v4h-10v-4c-3-2-5-5-5-9 0-6 4-10 10-10Z" fill="#E51624" stroke="#FFFFFF" strokeWidth="1.2" />
            <rect x="176" y="84" width="7" height="7" fill="#E51624" />
            <rect x="188" y="92" width="7" height="7" fill="#FFFFFF" />
            {/* Scan laser line */}
            <line x1="104" y1="72" x2="216" y2="72" stroke="#4D8EFF" strokeWidth="1.8" strokeDasharray="4 3" />
          </g>
        )

      case 'talent-hunt-ramp-walk':
        return (
          <g>
            {/* Stage Spotlights */}
            <polygon points="84,20 156,118 118,118" fill="#E51624" fillOpacity="0.16" />
            <polygon points="236,20 202,118 164,118" fill="#1E4FA8" fillOpacity="0.18" />
            {/* Runway Perspective */}
            <path d="M116 118L144 64h32l28 54H116Z" fill="#0A1A40" stroke="#E51624" strokeWidth="1.8" />
            {/* Star / Crown Crest */}
            <path d="M160 28l6 14 15 2-11 10 3 15-13-7-13 7 3-15-11-10 15-2 6-14Z" fill="#FF2438" stroke="#FFFFFF" strokeWidth="1.2" />
            <circle cx="96" cy="52" r="3" fill="#4D8EFF" />
            <circle cx="224" cy="52" r="3" fill="#E51624" />
          </g>
        )

      case 'talent-hunt-dance':
        return (
          <g>
            {/* Equalizer Bars */}
            <rect x="66" y="64" width="6" height="34" rx="3" fill="#1E4FA8" opacity="0.6" />
            <rect x="80" y="48" width="6" height="50" rx="3" fill="#4D8EFF" opacity="0.75" />
            <rect x="94" y="72" width="6" height="26" rx="3" fill="#E51624" opacity="0.75" />
            <rect x="220" y="72" width="6" height="26" rx="3" fill="#E51624" opacity="0.75" />
            <rect x="234" y="48" width="6" height="50" rx="3" fill="#4D8EFF" opacity="0.75" />
            <rect x="248" y="64" width="6" height="34" rx="3" fill="#1E4FA8" opacity="0.6" />
            {/* Dynamic Rhythm Arcs & Dancer Pose */}
            <circle cx="160" cy="38" r="9" fill="#E51624" stroke="#FFFFFF" strokeWidth="1.5" />
            <path d="M132 62l28-10 26-14M160 52l-6 28-18 28M154 80l24 22" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M116 110c24-12 64-12 88 0" stroke="#FF2438" strokeWidth="2" strokeLinecap="round" fill="none" />
          </g>
        )

      case 'open-mic':
        return (
          <g>
            {/* Soundwaves */}
            <path d="M108 50a36 36 0 0 0 0 44M92 38a52 52 0 0 0 0 68" stroke="#4D8EFF" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.7" />
            <path d="M212 50a36 36 0 0 1 0 44M228 38a52 52 0 0 1 0 68" stroke="#E51624" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.7" />
            {/* Studio Mic */}
            <rect x="144" y="28" width="32" height="52" rx="16" fill="#102454" stroke="#E51624" strokeWidth="2.2" />
            <path d="M148 44h24M148 54h24M148 64h24" stroke="#FF2438" strokeWidth="1.5" />
            <path d="M134 62v4a26 26 0 0 0 52 0v-4" stroke="#FFFFFF" strokeWidth="2.2" fill="none" strokeLinecap="round" />
            <line x1="160" y1="92" x2="160" y2="114" stroke="#FFFFFF" strokeWidth="2.5" />
            <line x1="142" y1="114" x2="178" y2="114" stroke="#4D8EFF" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        )

      case 'treasure-hunt':
        return (
          <g>
            {/* Folded Map */}
            <polygon points="84,36 134,28 186,38 236,28 236,108 186,118 134,108 84,118" fill="#0A1A40" stroke="#1E4FA8" strokeWidth="2" />
            {/* Dotted Trail */}
            <path d="M104 94c18-24 44-10 56-34 10-18 32-12 48 6" stroke="#FF2438" strokeWidth="2.5" strokeDasharray="5 5" strokeLinecap="round" fill="none" />
            {/* Red X Mark */}
            <path d="M202 62l16 16M218 62l-16 16" stroke="#E51624" strokeWidth="3.5" strokeLinecap="round" />
            {/* Compass Rose */}
            <circle cx="118" cy="56" r="14" fill="#07112B" stroke="#4D8EFF" strokeWidth="1.6" />
            <path d="M118 44l4 12-4 12-4-12 4-12Z" fill="#E51624" />
          </g>
        )

      case 'debate-competition':
        return (
          <g>
            {/* Two Opposing Speech Bubbles / Shields */}
            <path d="M74 36h72v44H112l-16 14v-14H74V36Z" fill="#0A1A40" stroke="#E51624" strokeWidth="2" />
            <path d="M174 52h72v44h-22v14l-16-14h-34V52Z" fill="#0A1A40" stroke="#4D8EFF" strokeWidth="2" />
            {/* Sound / Argument Lines */}
            <path d="M90 52h40M90 64h28" stroke="#FF2438" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M190 68h40M202 80h28" stroke="#4D8EFF" strokeWidth="2.2" strokeLinecap="round" />
            {/* Center Versus Spark */}
            <circle cx="160" cy="64" r="10" fill="#102454" stroke="#FFFFFF" strokeWidth="1.5" />
            <path d="M160 56l-3 8h6l-3 8" stroke="#E51624" strokeWidth="1.8" fill="none" />
          </g>
        )

      case 'poster-making-competition':
        return (
          <g>
            {/* Canvas Frame */}
            <rect x="114" y="26" width="92" height="74" rx="2" fill="#0A1A40" stroke="#FFFFFF" strokeWidth="2" />
            {/* Abstract Phoenix / Geometric Art Inside */}
            <polygon points="128,88 156,42 184,88" fill="#E51624" fillOpacity="0.7" />
            <circle cx="176" cy="52" r="14" fill="#1E4FA8" fillOpacity="0.75" stroke="#4D8EFF" strokeWidth="1.5" />
            {/* Easel Legs */}
            <path d="M132 100l-12 22M188 100l12 22M160 100v22" stroke="#FF2438" strokeWidth="2.5" strokeLinecap="round" />
            {/* Paintbrush */}
            <path d="M214 40l26-14-14 26-12-12Z" fill="#E51624" stroke="#FFFFFF" strokeWidth="1" />
            <line x1="194" y1="68" x2="218" y2="44" stroke="#4D8EFF" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        )

      case 'crime-scene-investigation':
        return (
          <g>
            {/* Caution / Evidence Diagonal Band */}
            <line x1="48" y1="114" x2="272" y2="30" stroke="#E51624" strokeOpacity="0.35" strokeWidth="10" strokeDasharray="12 10" />
            {/* Fingerprint Rings */}
            <circle cx="152" cy="68" r="22" stroke="#4D8EFF" strokeWidth="1.5" strokeDasharray="18 6" fill="none" />
            <circle cx="152" cy="68" r="14" stroke="#4D8EFF" strokeWidth="1.5" strokeDasharray="12 5" fill="none" />
            <circle cx="152" cy="68" r="6" stroke="#E51624" strokeWidth="1.8" fill="none" />
            {/* Magnifying Glass */}
            <circle cx="152" cy="68" r="34" fill="#07112B" fillOpacity="0.45" stroke="#FFFFFF" strokeWidth="2.5" />
            <line x1="176" y1="92" x2="206" y2="118" stroke="#E51624" strokeWidth="6" strokeLinecap="round" />
          </g>
        )

      case 'tech-out-of-waste':
        return (
          <g>
            {/* Gear + Circuit Recycle Motif */}
            <circle cx="160" cy="72" r="32" fill="#0A1A40" stroke="#4D8EFF" strokeWidth="2.2" strokeDasharray="10 6" />
            <circle cx="160" cy="72" r="16" fill="#07112B" stroke="#E51624" strokeWidth="2.2" />
            <path d="M160 30v12M160 102v12M118 72h12M190 72h12" stroke="#FF2438" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M153 72l5 5 10-10" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </g>
        )

      case 'physio-league':
        return (
          <g>
            {/* Basketball & Court Arcs */}
            <circle cx="160" cy="72" r="34" fill="#0A1A40" stroke="#E51624" strokeWidth="2.4" />
            <path d="M126 72h68M160 38v68" stroke="#FF2438" strokeWidth="1.8" />
            <path d="M136 48c14 14 14 34 0 48M184 48c-14 14-14 34 0 48" stroke="#4D8EFF" strokeWidth="1.8" fill="none" />
          </g>
        )

      case 'science-quiz':
      default:
        return (
          <g>
            {/* Atom Orbitals */}
            <ellipse cx="160" cy="72" rx="52" ry="18" transform="rotate(28 160 72)" stroke="#4D8EFF" strokeWidth="1.8" fill="none" />
            <ellipse cx="160" cy="72" rx="52" ry="18" transform="rotate(-28 160 72)" stroke="#E51624" strokeWidth="1.8" fill="none" />
            <ellipse cx="160" cy="72" rx="52" ry="18" transform="rotate(90 160 72)" stroke="#1E4FA8" strokeWidth="1.5" fill="none" opacity="0.7" />
            {/* Nucleus */}
            <circle cx="160" cy="72" r="11" fill="#E51624" stroke="#FFFFFF" strokeWidth="1.8" />
            <circle cx="114" cy="52" r="3.5" fill="#4D8EFF" />
            <circle cx="206" cy="92" r="3.5" fill="#FF2438" />
            <circle cx="160" cy="20" r="3.5" fill="#FFFFFF" />
          </g>
        )
    }
  }

  return (
    <svg
      viewBox="0 0 320 144"
      className={`h-full w-full select-none ${className}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`glow-${id}`} cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor={primary} stopOpacity="0.28" />
          <stop offset="60%" stopColor={secondary} stopOpacity="0.12" />
          <stop offset="100%" stopColor="#07112B" stopOpacity="0" />
        </radialGradient>
        <pattern id={`grid-${id}`} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0v24" fill="none" stroke="#FFFFFF" strokeOpacity="0.04" strokeWidth="1" />
        </pattern>
      </defs>

      <rect width="320" height="144" fill="#07112B" />
      <rect width="320" height="144" fill={`url(#grid-${id})`} />
      <rect width="320" height="144" fill={`url(#glow-${id})`} />

      {/* Subtle corner brackets */}
      <path d="M12 22V12h10M308 22V12h-10M12 122v10h10M308 122v10h-10" stroke={accent} strokeOpacity="0.35" strokeWidth="1.5" fill="none" />

      {renderArtwork()}
    </svg>
  )
}
