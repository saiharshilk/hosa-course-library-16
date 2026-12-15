/* Line icons for the study app: 20px box, 1.5px stroke, round caps. Decorative (aria-hidden);
   the label beside each icon carries the meaning. */

type IconProps = { className?: string; size?: number };

function Svg({ children, className = "", size = 20 }: IconProps & { children: React.ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      {children}
    </svg>
  );
}

export const IconOverview = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3.5 9 10 3.75 16.5 9v7.25h-4.25V12h-4.5v4.25H3.5Z" />
  </Svg>
);

export const IconSkills = (p: IconProps) => (
  <Svg {...p}>
    <rect x="4" y="3.5" width="12" height="14" rx="1.5" />
    <path d="M7.5 3.5V2.75h5v.75M7 8.25l1.25 1.25 2.25-2.5M7 13.25h6M11.5 9h1.5" />
  </Svg>
);

export const IconTest = (p: IconProps) => (
  <Svg {...p}>
    <path d="M5 2.75h7.25L15.5 6v11.25H5Z" />
    <path d="M12 2.75V6.25h3.5M7.75 9.5h5M7.75 12.25h5M7.75 15h2.75" />
  </Svg>
);

export const IconDrills = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="10" cy="10" r="6.75" />
    <circle cx="10" cy="10" r="3.5" />
    <path d="M10 10l5.5-5.5M13.25 4.5h2.25v2.25" />
  </Svg>
);

export const IconCards = (p: IconProps) => (
  <Svg {...p}>
    <rect x="3" y="6" width="11" height="10.5" rx="1.5" />
    <path d="M6 3.5h9.5A1.5 1.5 0 0 1 17 5v8.5" />
  </Svg>
);

export const IconEquipment = (p: IconProps) => (
  <Svg {...p}>
    <rect x="2.75" y="6" width="14.5" height="10.5" rx="1.5" />
    <path d="M7.25 6V4.25h5.5V6M10 8.75v5M7.5 11.25h5" />
  </Svg>
);

export const IconCourse = (p: IconProps) => (
  <Svg {...p}>
    <rect x="3.25" y="4" width="13.5" height="12.75" rx="1.5" />
    <path d="M3.25 7.75h13.5M7 2.75v2.5M13 2.75v2.5M6.5 11l1.5 1.5 2.75-2.75" />
  </Svg>
);

export const IconGuide = (p: IconProps) => (
  <Svg {...p}>
    <path d="M10 5.25C8.5 4 6 3.5 3.25 3.75v11.5C6 15 8.5 15.5 10 16.75 11.5 15.5 14 15 16.75 15.25V3.75C14 3.5 11.5 4 10 5.25Z" />
    <path d="M10 5.25v11.5" />
  </Svg>
);

export const IconProgress = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3.25 16.5h13.5" />
    <path d="M4.5 12.75 8 9.25l2.75 2.25 4.75-5.25" />
    <path d="M12.75 6.25h2.75V9" />
  </Svg>
);

export const IconChevron = (p: IconProps) => (
  <Svg {...p}>
    <path d="m6.5 8 3.5 3.5L13.5 8" />
  </Svg>
);

export const IconMenu = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3.5 6.5h13M3.5 10h13M3.5 13.5h13" />
  </Svg>
);

export const IconClose = (p: IconProps) => (
  <Svg {...p}>
    <path d="m5 5 10 10M15 5 5 15" />
  </Svg>
);

export const IconArrow = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 10h11.5M11 5.5l4.5 4.5-4.5 4.5" />
  </Svg>
);

export const IconClock = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="10" cy="10" r="6.75" />
    <path d="M10 6.25V10l2.5 1.75" />
  </Svg>
);

/** A tiny drawn cutaway room for the clinic tour entry (isometric, field teal). */
export function TourThumb({ className = "" }: { className?: string }) {
  return (
    <svg width="44" height="34" viewBox="0 0 44 34" aria-hidden className={className}>
      <rect width="44" height="34" rx="4" fill="var(--field)" />
      {/* floor */}
      <path d="M8 21 22 14l14 7-14 7Z" fill="#e9ece8" />
      {/* back walls */}
      <path d="M8 21V11l14-7v10Z" fill="#cfe6e1" />
      <path d="M22 14V4l14 7v10Z" fill="#f4f6f5" />
      {/* bed */}
      <path d="M13 20.5 19 17.5l4 2-6 3Z" fill="#f5f2ea" />
      <path d="M13 20.5v1.5l4 2v-1.5ZM17 22.5v1.5l6-3v-1.5Z" fill="#9fbfb9" />
      {/* cart */}
      <path d="M26 18.5l3-1.5 3 1.5-3 1.5Z" fill="var(--sun)" />
      <path d="M26 18.5v3l3 1.5v-3ZM29 20v3l3-1.5v-3Z" fill="#c99a2e" />
      {/* stripe */}
      <path d="M22 9.5l14 7v1l-14-7Z" fill="var(--coral-r2)" />
    </svg>
  );
}
