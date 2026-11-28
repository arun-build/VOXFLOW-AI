import { Icon } from "@/components/ui/Icon";

/**
 * Responsive operational telemetry summary (Total Active & Queue Load).
 */
export function CampaignTelemetryBar() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
      <div className="flex flex-col p-4 rounded-2xl lux-card lux-card-interactive">
        <div className="flex items-center justify-between text-on-surface-variant">
          <span className="font-label-caps text-label-caps uppercase tracking-wider">
            Total Active
          </span>
          <Icon name="campaign" className="text-[18px] text-primary" />
        </div>
        <div className="flex items-baseline gap-2 mt-1.5">
          <span className="font-headline-md sm:text-[28px] text-headline-md text-on-surface font-semibold">
            14
          </span>
          <span className="font-label-mono-sm text-label-mono-sm text-secondary font-medium">
            4 running now
          </span>
        </div>
        <div className="w-full bg-surface-container-highest rounded-full h-1.5 mt-3 overflow-hidden">
          <div
            className="bg-gradient-to-r from-secondary to-primary h-1.5 rounded-full"
            style={{ width: "28.5%" }}
          />
        </div>
      </div>

      <div className="flex flex-col p-4 rounded-2xl lux-card lux-card-interactive">
        <div className="flex items-center justify-between text-on-surface-variant">
          <span className="font-label-caps text-label-caps uppercase tracking-wider">
            Queue Load
          </span>
          <Icon name="contact_phone" className="text-[18px] text-tertiary" />
        </div>
        <div className="flex items-baseline gap-2 mt-1.5">
          <span className="font-headline-md sm:text-[28px] text-headline-md text-on-surface font-semibold">
            18.5k
          </span>
          <span className="font-label-mono-sm text-label-mono-sm text-on-surface-variant">
            queued
          </span>
        </div>
        <div className="flex items-center gap-1.5 mt-2.5 text-secondary font-label-caps text-label-caps">
          <Icon name="bolt" className="text-[14px]" />
          <span>78.4% Connection Avg</span>
        </div>
      </div>
    </div>
  );
}
