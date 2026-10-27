const shapes = {
  // Two rounded shoulders, like a broken piece of lime plaster
  shoulders:
    "M0,0.4 C0.05,0.26 0.16,0.24 0.23,0.32 C0.25,0.1 0.4,0.0 0.62,0.02 C0.82,0.04 0.98,0.13 1,0.3 C1.02,0.5 0.9,0.62 0.84,0.8 C0.8,0.92 0.6,1 0.4,1 L0,1 Z",
  pebble: "M0.08,0.3 C0.14,0.06 0.46,-0.02 0.72,0.06 C0.95,0.13 1.02,0.42 0.94,0.66 C0.86,0.9 0.6,1.01 0.34,0.97 C0.1,0.93 -0.02,0.7 0.02,0.5 C0.03,0.42 0.05,0.36 0.08,0.3 Z",
};

type Props = { id: string; shape?: keyof typeof shapes; className?: string; seed?: number };

/** A piece of textured lime plaster with a torn edge, drawn in SVG. */
export default function Stone({ id, shape = "shoulders", className = "", seed = 4 }: Props) {
  return (
    <svg aria-hidden="true" className={`block h-full w-full overflow-visible ${className}`}>
      <defs>
        <clipPath id={`${id}-clip`} clipPathUnits="objectBoundingBox">
          <path d={shapes[shape]} />
        </clipPath>
        <filter id={`${id}-tex`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.018" numOctaves="4" seed={seed} result="mottle" />
          <feColorMatrix in="mottle" type="matrix" values="0 0 0 0 0.42  0 0 0 0 0.38  0 0 0 0 0.33  0 0 0 -2.4 1.45" result="stain" />
          <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="2" seed={seed + 7} result="grain" />
          <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0.3  0 0 0 0 0.27  0 0 0 0 0.23  0 0 0 -5 1.95" result="speck" />
          <feComposite in="stain" in2="SourceGraphic" operator="in" result="s1" />
          <feComposite in="speck" in2="SourceGraphic" operator="in" result="s2" />
          <feMerge>
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="s1" />
            <feMergeNode in="s2" />
          </feMerge>
        </filter>
        <filter id={`${id}-torn`} x="-4%" y="-4%" width="108%" height="108%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed={seed + 2} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="12" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <g filter={`url(#${id}-torn)`}>
        <g clipPath={`url(#${id}-clip)`}>
          <rect width="100%" height="100%" fill="#ddd5c9" filter={`url(#${id}-tex)`} />
        </g>
      </g>
    </svg>
  );
}
