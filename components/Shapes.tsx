/** Shared outlines, used as CSS clip paths: [clip-path:url(#clip-arch)] and so on. */
export default function Shapes() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      <defs>
        {/* An arched window, like the shala's openings */}
        <clipPath id="clip-arch" clipPathUnits="objectBoundingBox">
          <path d="M0,1 V0.24 C0,0.09 0.24,0 0.5,0 C0.76,0 1,0.09 1,0.24 V1 Z" />
        </clipPath>
        {/* A pool-like pebble, soft on the left, running off the right */}
        <clipPath id="clip-blob" clipPathUnits="objectBoundingBox">
          <path d="M0.31,0.04 C0.46,0.075 0.59,0.0 0.73,0.02 C0.85,0.04 0.93,0.005 1,0 L1,0.86 C0.84,0.8 0.66,0.87 0.48,0.85 C0.36,0.84 0.27,0.86 0.2,0.89 C0.19,0.7 0.2,0.5 0.23,0.34 C0.25,0.2 0.28,0.1 0.31,0.04 Z" />
        </clipPath>
        <clipPath id="clip-wave-cream" clipPathUnits="objectBoundingBox">
          <path d="M0,0.16 C0.2,0.08 0.45,0.04 0.65,0.06 C0.8,0.07 0.92,0.03 1,0 L1,1 L0,1 Z" />
        </clipPath>
        <clipPath id="clip-leaf" clipPathUnits="objectBoundingBox">
          <path d="M0.5,1 C0.12,0.78 0.0,0.4 0.5,0 C1,0.4 0.88,0.78 0.5,1 Z" />
        </clipPath>
        <clipPath id="clip-wave-top" clipPathUnits="objectBoundingBox">
          <path d="M0,0.05 C0.2,0.0 0.38,0.07 0.58,0.04 C0.76,0.01 0.9,0.0 1,0.03 V1 H0 Z" />
        </clipPath>
        <clipPath id="clip-wave-right" clipPathUnits="objectBoundingBox">
          <path d="M0,0 H0.93 C0.99,0.18 0.89,0.4 0.955,0.6 C1,0.76 0.92,0.9 0.965,1 H0 Z" />
        </clipPath>
      </defs>
    </svg>
  );
}
