import { Icon } from "@/components/ui/Icon";

/**
 * Top greeting header with operational status indicator and IST timeframe selector.
 */
export function GreetingHeader() {
  return (
    <div className="flex items-start sm:items-center justify-between gap-3 pt-1">
      <div className="flex flex-col min-w-0 pr-2">
        <div className="flex items-center gap-2">
          <h1 className="font-headline-lg-mobile sm:text-[30px] sm:leading-[38px] text-headline-lg-mobile text-on-surface tracking-tight font-semibold">
            Good morning, Rajesh
          </h1>
          <span
            className="w-2.5 h-2.5 rounded-full bg-secondary shadow-[0_0_10px_rgba(69,234,200,0.85)] animate-pulse flex-shrink-0"
            title="System Operational"
          />
        </div>
        <p className="font-body-sm sm:text-body-md text-body-sm text-on-surface-variant truncate mt-0.5">
          AI Voice Operations • Real-time executive overview
        </p>
      </div>

      <button
        type="button"
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full lux-card hover:border-primary/30 text-on-surface transition-all flex-shrink-0"
      >
        <Icon name="schedule" className="text-[14px] text-secondary" />
        <span className="font-label-mono-sm text-label-mono-sm font-medium">
          Today (IST)
        </span>
        <Icon name="expand_more" className="text-[14px] text-outline" />
      </button>
    </div>
  );
}
