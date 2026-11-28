import { Icon } from "@/components/ui/Icon";

/**
 * Header section for Campaigns page with live indicator, launch button, and TRAI DND routing banner.
 */
export function CampaignsHeader({ onLaunchClick }) {
  return (
    <div className="flex flex-col gap-3 pt-1">
      <div className="flex items-start sm:items-center justify-between gap-3">
        <div className="flex flex-col min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="font-headline-lg-mobile sm:text-[30px] sm:leading-[38px] text-headline-lg-mobile text-on-surface tracking-tight font-semibold">
              Calling Campaigns
            </h1>
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary" />
            </span>
          </div>
          <p className="font-body-sm sm:text-body-md text-body-sm text-on-surface-variant line-clamp-1 mt-0.5">
            Execute mass automated AI outbound calling
          </p>
        </div>

        <button
          type="button"
          onClick={onLaunchClick}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-primary to-primary-container text-on-primary font-headline-sm text-[13px] font-semibold shadow-[0_8px_24px_-6px_rgba(97,139,255,0.5)] hover:opacity-95 active:scale-95 transition-all flex-shrink-0"
        >
          <Icon name="add" className="text-[18px]" />
          <span>Launch</span>
        </button>
      </div>

      {/* Telecom Regulatory Banner */}
      <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl lux-card text-on-surface-variant font-label-mono-sm text-label-mono-sm">
        <div className="flex items-center gap-2 min-w-0">
          <Icon name="verified_user" className="text-[16px] text-secondary flex-shrink-0" />
          <span className="truncate">
            TRAI DND Scrubbed • E.164 +91 Routing
          </span>
        </div>
        <span className="text-secondary font-semibold shrink-0 ml-2">
          TPS 48/50
        </span>
      </div>
    </div>
  );
}
