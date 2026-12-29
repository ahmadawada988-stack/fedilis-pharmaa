interface BrandMarkProps {
  variant?: 'light' | 'dark';
  tagline?: string;
}

export function BrandMark({ variant = 'light', tagline }: BrandMarkProps) {
  const isDark = variant === 'dark';

  return (
    <span className="inline-flex items-center gap-3 shrink-0">
      <svg
        width={isDark ? 42 : 36}
        height={isDark ? 42 : 36}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M29.5 18.5L36.5 11.5C41.7467 6.2533 50.2533 6.2533 55.5 11.5C60.7467 16.7467 60.7467 25.2533 55.5 30.5L48.5 37.5L29.5 18.5Z"
          fill={isDark ? '#FFFFFF' : '#0B3A66'}
        />
        <path
          d="M40 15.5C43 12.5 47.5 12.5 50.5 15.5"
          stroke={isDark ? '#0B3A66' : '#FFFFFF'}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M29.5 18.5L13.5 34.5C8.2533 39.7467 8.2533 48.2533 13.5 53.5C18.7467 58.7467 27.2533 58.7467 32.5 53.5L48.5 37.5L29.5 18.5Z"
          fill="#14A3A6"
        />
        <path
          d="M34 55C34 55 36.5 41.5 46.5 37C51.5 34.75 56.5 35.5 56.5 35.5C56.5 35.5 57 41.5 53.5 47C48.5 54.8 34 55 34 55Z"
          fill="#0A7E84"
          stroke={isDark ? '#0B3A66' : '#FFFFFF'}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M36 53L51 40"
          stroke={isDark ? '#0B3A66' : '#FFFFFF'}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      <span
        className={`w-px shrink-0 ${isDark ? 'h-9 bg-white/80' : 'h-8 bg-navy'}`}
        aria-hidden="true"
      />

      <span className="flex flex-col leading-none">
        {isDark ? (
          <>
            <span className="font-headline text-title-md font-semibold tracking-wide text-white whitespace-nowrap">
              FIDELIS PHARMA
            </span>
            {tagline && (
              <span className="mt-1.5 font-label text-label-sm font-medium tracking-wider text-dark-secondary whitespace-nowrap">
                {tagline}
              </span>
            )}
          </>
        ) : (
          <>
            <span className="font-headline text-title-md font-semibold tracking-wide text-navy whitespace-nowrap">
              FIDELIS
            </span>
            <span className="mt-1 font-label text-label-sm font-semibold tracking-[0.18em] text-deep-teal whitespace-nowrap">
              PHARMA
            </span>
          </>
        )}
      </span>
    </span>
  );
}

interface WestAfricanAccentStripProps {
  compact?: boolean;
}

export function WestAfricanAccentStrip({ compact = false }: WestAfricanAccentStripProps) {
  const count = compact ? 12 : 20;
  const width = compact ? 480 : 960;
  const step = compact ? 40 : 48;
  const fills = ['#14A3A6', '#0A7E84', '#EAF6F6'];

  return (
    <svg
      className={`w-full ${compact ? 'h-4' : 'h-3'}`}
      viewBox={`0 0 ${width} 12`}
      fill="none"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="0" y="0" width={width} height="12" fill="#00315C" />
      {Array.from({ length: count }).map((_, idx) => {
        const x = idx * step;
        const fill = fills[idx % fills.length];
        return (
          <path
            key={x}
            d={`M${x} 6L${x + 16} 0L${x + 32} 6L${x + 16} 12L${x} 6Z`}
            fill={fill}
          />
        );
      })}
    </svg>
  );
}
