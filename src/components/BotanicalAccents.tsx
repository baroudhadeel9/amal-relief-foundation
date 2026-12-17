export function OliveSprigAccent({
  className = "",
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 240"
      fill="none"
      className={`pointer-events-none select-none ${
        flip ? "-scale-x-100" : ""
      } ${className}`}
    >
      <path
        d="M22 228C48 168 88 106 146 26"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.45"
      />
      <path
        d="M42 184C24 166 18 144 30 128C46 138 56 160 42 184Z"
        fill="currentColor"
        opacity="0.24"
      />
      <path
        d="M64 156C88 158 108 146 112 128C88 122 68 134 64 156Z"
        fill="currentColor"
        opacity="0.2"
      />
      <path
        d="M78 128C56 112 48 88 58 72C78 82 88 104 78 128Z"
        fill="currentColor"
        opacity="0.28"
      />
      <path
        d="M104 94C128 96 148 84 154 66C130 60 110 72 104 94Z"
        fill="currentColor"
        opacity="0.22"
      />
      <path
        d="M116 66C98 50 94 28 106 14C122 24 130 44 116 66Z"
        fill="currentColor"
        opacity="0.28"
      />
      <path
        d="M136 42C154 44 168 34 172 18C154 14 140 24 136 42Z"
        fill="currentColor"
        opacity="0.24"
      />
    </svg>
  );
}

export function HeroCurveDivider({ fillClass = "fill-ivory" }: { fillClass?: string }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none w-full overflow-hidden leading-none"
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className={`block h-8 w-full sm:h-12 md:h-14 ${fillClass}`}
      >
        <path d="M0,12 Q720,86 1440,12 L1440,72 L0,72 Z" />
      </svg>
    </div>
  );
}
