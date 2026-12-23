interface YiskabLogoProps {
  /** Use 'light' on white backgrounds (Header) and 'dark' on deep navy backgrounds (Footer) */
  variant?: 'light' | 'dark';
  className?: string;
}

/**
 * Crisp vector recreation of the YIS-KAB letterhead logo:
 * steel-blue framed square with stylized red "YK" beside a blue-framed white rectangle reading "YIS-KAB" in red.
 */
export function YiskabLogo({ variant = 'light', className = 'h-9 w-auto' }: YiskabLogoProps) {
  const frameColor = variant === 'dark' ? '#FFFFFF' : '#1E4E79';
  const fillInner = '#FFFFFF';
  const textRed = '#B91C1C';

  return (
    <svg
      viewBox="0 0 212 46"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="YIS-KAB logo"
    >
      {/* Outer rounded container frame */}
      <rect
        x="1.5"
        y="1.5"
        width="209"
        height="43"
        rx="7"
        fill={frameColor}
      />

      {/* Left square monogram box */}
      <rect
        x="6"
        y="6"
        width="34"
        height="34"
        rx="3.5"
        fill={fillInner}
      />
      <text
        x="23"
        y="29"
        textAnchor="middle"
        fill={textRed}
        fontFamily="'Plus Jakarta Sans', 'DM Sans', sans-serif"
        fontWeight="800"
        fontStyle="italic"
        fontSize="17"
        letterSpacing="-0.5"
      >
        YK
      </text>

      {/* Right wordmark box */}
      <rect
        x="45"
        y="6"
        width="161"
        height="34"
        rx="3.5"
        fill={fillInner}
      />
      <text
        x="125.5"
        y="30.5"
        textAnchor="middle"
        fill={textRed}
        fontFamily="'Plus Jakarta Sans', 'DM Sans', sans-serif"
        fontWeight="800"
        fontSize="24"
        letterSpacing="1.6"
      >
        YIS-KAB
      </text>
    </svg>
  );
}
