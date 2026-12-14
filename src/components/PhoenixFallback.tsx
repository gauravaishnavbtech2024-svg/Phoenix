'use client'

const W =
  'M510 230C580 150 720 90 930 50C880 110 850 135 810 150C860 158 815 195 765 205C800 222 740 245 690 248C715 262 650 282 590 280C560 285 530 270 510 260Z'

/** Static SVG phoenix for browsers without WebGL (or if the 3D scene fails). */
export default function PhoenixFallback({ dim }: { dim: boolean }) {
  return (
    <div
      data-testid="phoenix-fallback"
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[1] grid place-items-center transition-opacity duration-700 ${
        dim ? 'opacity-25' : 'opacity-75'
      }`}
    >
      <svg viewBox="0 0 1000 560" className="phoenix-fb w-[min(130vw,1000px)] md:translate-x-[18%]">
        <defs>
          <linearGradient id="fbw-dark" gradientUnits="userSpaceOnUse" x1="500" x2="930">
            <stop offset="0" stopColor="#7A0A12" />
            <stop offset=".3" stopColor="#FF2525" />
            <stop offset=".5" stopColor="#FF7A18" />
            <stop offset=".78" stopColor="#176BFF" />
            <stop offset="1" stopColor="#00BFFF" />
          </linearGradient>
          <linearGradient id="fbt-dark" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FF4D1A" />
            <stop offset="1" stopColor="#176BFF" />
          </linearGradient>
          <filter id="fbb-dark">
            <feGaussianBlur stdDeviation="24" />
          </filter>
        </defs>
        <g filter="url(#fbb-dark)" opacity=".55">
          <ellipse cx="500" cy="300" rx="260" ry="150" fill="#FF4D1A" opacity=".5" />
          <ellipse cx="500" cy="200" rx="220" ry="110" fill="#176BFF" opacity=".5" />
        </g>
        {[0, 1].map((m) => (
          <g key={m} transform={m ? 'translate(1000 0) scale(-1 1)' : undefined}>
            <path d={W} fill="url(#fbw-dark)" />
            <path
              d="M492 300C430 370 400 430 410 520C460 450 490 390 500 310Z"
              fill="url(#fbt-dark)"
              opacity=".9"
            />
          </g>
        ))}
        <path d="M500 300C470 380 455 450 500 540C545 450 530 380 500 300Z" fill="url(#fbt-dark)" />
        <ellipse cx="500" cy="230" rx="38" ry="80" fill="#9E1118" />
        <circle cx="500" cy="140" r="30" fill="#9E1118" />
        <path d="M486 150Q500 190 514 150Z" fill="#FF4D1A" />
        <circle cx="488" cy="135" r="5" fill="#00BFFF" />
        <circle cx="512" cy="135" r="5" fill="#00BFFF" />
      </svg>
    </div>
  )
}
