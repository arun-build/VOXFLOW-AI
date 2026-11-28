import {
  CONCURRENCY_TIME_LABELS,
  LANGUAGE_DISTRIBUTION,
} from "@/data/dashboard";

/**
 * Displays hourly call concurrency sparkline (IST) and language distribution split.
 */
export function LiveConcurrencyCard() {
  return (
    <div className="p-4 sm:p-5 rounded-2xl lux-card flex flex-col space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-col">
          <span className="font-headline-sm text-headline-sm text-on-surface font-semibold">
            Live Concurrency
          </span>
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            Hourly load distribution (IST)
          </span>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container/15 border border-secondary/25 text-secondary">
          <span className="w-2 h-2 rounded-full bg-secondary animate-ping" />
          <span className="font-label-mono-sm text-label-mono-sm font-semibold">
            42 Active Lines
          </span>
        </div>
      </div>

      {/* Sparkline / Line Trend Chart */}
      <div className="relative w-full h-28 sm:h-36 pt-2 px-1 rounded-xl lux-inset">
        <svg
          className="w-full h-[80%] overflow-visible"
          preserveAspectRatio="none"
          viewBox="0 0 320 80"
        >
          <defs>
            <linearGradient id="areaGradient" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#477BFF" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#477BFF" stopOpacity="0.0" />
            </linearGradient>
          </defs>
          <line
            stroke="#272a32"
            strokeDasharray="3,3"
            strokeWidth="1"
            x1="0"
            x2="320"
            y1="20"
            y2="20"
          />
          <line
            stroke="#272a32"
            strokeDasharray="3,3"
            strokeWidth="1"
            x1="0"
            x2="320"
            y1="50"
            y2="50"
          />
          <path
            d="M0,65 Q30,55 60,60 T120,40 T180,25 T240,45 T280,15 T320,20 L320,80 L0,80 Z"
            fill="url(#areaGradient)"
          />
          <path
            d="M0,65 Q30,55 60,60 T120,40 T180,25 T240,45 T280,15 T320,20"
            fill="none"
            stroke="#618bff"
            strokeLinecap="round"
            strokeWidth="2.5"
          />
          <circle cx="280" cy="15" fill="#45eac8" r="4.5" />
          <circle
            className="animate-pulse"
            cx="280"
            cy="15"
            fill="#45eac8"
            fillOpacity="0.28"
            r="9"
          />
        </svg>

        <div className="flex justify-between items-center text-[10px] text-on-surface-variant font-label-mono-sm px-2">
          {CONCURRENCY_TIME_LABELS.map((label) => (
            <span
              key={label}
              className={
                label === "Now" ? "text-secondary font-semibold" : undefined
              }
            >
              {label}
            </span>
          ))}
        </div>
      </div>

      {/* Language Distribution Strip */}
      <div className="pt-1">
        <div className="flex items-center justify-between text-on-surface-variant font-label-mono-sm text-[11px] mb-2">
          {LANGUAGE_DISTRIBUTION.map((lang) => (
            <span key={lang.label} className="flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${lang.dotColorClass}`} />
              {lang.label} {lang.percentage}%
            </span>
          ))}
        </div>
        <div className="w-full h-2 rounded-full bg-surface-container-highest flex overflow-hidden p-[1px]">
          {LANGUAGE_DISTRIBUTION.map((lang) => (
            <div
              key={lang.label}
              className={`h-full first:rounded-l-full last:rounded-r-full ${lang.barColorClass}`}
              style={{ width: `${lang.percentage}%` }}
              title={`${lang.label}: ${lang.percentage}%`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
