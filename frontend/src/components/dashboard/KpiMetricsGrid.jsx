import { Icon } from "@/components/ui/Icon";
import { DASHBOARD_KPIS } from "@/data/dashboard";

const ICON_ACCENT_CLASSES = {
  primary: "text-primary bg-primary/10 border-primary/20",
  secondary: "text-secondary bg-secondary/10 border-secondary/20",
  tertiary: "text-tertiary bg-tertiary/10 border-tertiary/20",
  neutral: "text-on-surface-variant bg-surface-container border-white/[0.08]",
};

const GLOW_ACCENT_CLASSES = {
  primary: "bg-primary/10",
  secondary: "bg-secondary/10",
  tertiary: "bg-tertiary/10",
  neutral: "bg-white/5",
};

const HIGHLIGHT_TONE_CLASSES = {
  primary: "font-semibold text-primary",
  secondary: "text-secondary font-medium",
  neutral: "text-on-surface-variant",
};

function KpiCard({ metric }) {
  return (
    <div className="p-4 sm:p-5 rounded-2xl lux-card lux-card-interactive flex flex-col justify-between relative overflow-hidden group">
      <div
        className={`pointer-events-none absolute -right-6 -top-6 w-20 h-20 rounded-full blur-2xl opacity-70 group-hover:opacity-100 transition-opacity ${GLOW_ACCENT_CLASSES[metric.iconAccent]}`}
      />

      <div className="flex items-center justify-between mb-3 relative">
        <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-[0.08em]">
          {metric.label}
        </span>
        <div
          className={`w-8 h-8 rounded-xl border flex items-center justify-center ${ICON_ACCENT_CLASSES[metric.iconAccent]}`}
        >
          <Icon name={metric.icon} className="text-[16px]" />
        </div>
      </div>

      <div className="relative">
        <div className="font-headline-lg-mobile sm:text-[30px] sm:leading-[36px] text-headline-lg-mobile text-on-surface font-bold tracking-tight">
          {metric.value}
        </div>
        <div className="flex items-center gap-1.5 mt-1.5">
          {metric.trendIcon && (
            <Icon name={metric.trendIcon} className="text-[14px] text-secondary" />
          )}
          {metric.highlightText && metric.highlightTone && (
            <span
              className={`font-label-mono-sm text-label-mono-sm ${HIGHLIGHT_TONE_CLASSES[metric.highlightTone]}`}
            >
              {metric.highlightText}
            </span>
          )}
          {metric.badgeText && (
            <span className="px-1.5 py-0.5 rounded bg-surface-container-highest border border-white/[0.06] font-label-mono-sm text-[10px] text-on-surface-variant">
              {metric.badgeText}
            </span>
          )}
          <span className="font-body-sm text-[11px] text-on-surface-variant truncate">
            {metric.subtitle}
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Responsive grid of core operational KPIs (2 columns on mobile, 4 columns on desktop).
 */
export function KpiMetricsGrid() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {DASHBOARD_KPIS.map((metric) => (
        <KpiCard key={metric.id} metric={metric} />
      ))}
    </div>
  );
}
