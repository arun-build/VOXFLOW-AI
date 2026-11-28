import { Icon } from "@/components/ui/Icon";
import { IndiaFlag } from "@/components/ui/IndiaFlag";
import { CALL_DETAILS } from "@/data/calls";

/**
 * Contact card showing lead qualification status, India +91 number, company, and call metadata.
 */
export function ContactOverviewCard() {
  return (
    <div className="rounded-2xl lux-card-elevated p-4 sm:p-5 relative overflow-hidden">
      <div className="absolute -right-12 -top-12 w-36 h-36 bg-secondary/10 rounded-full blur-2xl pointer-events-none" />

      <div className="flex items-start justify-between gap-3 relative">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-12 h-12 rounded-xl bg-surface-container-high border border-primary/25 flex items-center justify-center text-primary font-headline-sm text-headline-sm font-semibold flex-shrink-0">
            {CALL_DETAILS.initials}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-headline-sm text-headline-sm text-on-surface font-semibold truncate">
                {CALL_DETAILS.contactName}
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-secondary-container/20 border border-secondary/30 text-secondary font-label-caps text-[10px] uppercase tracking-wider font-semibold">
                {CALL_DETAILS.statusBadge}
              </span>
            </div>
            <p className="font-label-mono-sm text-label-mono-sm text-on-surface-variant mt-1 flex items-center gap-1.5">
              <IndiaFlag />
              {CALL_DETAILS.phone}
            </p>
          </div>
        </div>

        <button
          type="button"
          aria-label="Call Vikram direct"
          className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-container text-on-primary flex items-center justify-center shadow-[0_6px_18px_-4px_rgba(97,139,255,0.5)] hover:opacity-95 transition-opacity flex-shrink-0"
        >
          <Icon name="phone" className="text-[18px]" />
        </button>
      </div>

      <div className="mt-4 flex flex-col gap-2 lux-inset rounded-xl p-3">
        <div className="flex items-center justify-between text-body-sm">
          <div className="flex items-center gap-1.5 text-on-surface-variant min-w-0">
            <Icon name="domain" className="text-[16px] text-outline flex-shrink-0" />
            <span className="font-body-sm text-body-sm text-on-surface truncate">
              {CALL_DETAILS.company}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-body-sm pt-1 border-t border-white/[0.06]">
          <div className="flex items-center gap-1.5 text-on-surface-variant">
            <Icon name="schedule" className="text-[15px] text-secondary flex-shrink-0" />
            <span className="font-label-mono-sm text-label-mono-sm text-on-surface truncate">
              {CALL_DETAILS.timeAndDuration}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-on-surface-variant sm:justify-end">
            <Icon name="support_agent" className="text-[15px] text-primary flex-shrink-0" />
            <span className="font-label-mono-sm text-label-mono-sm text-on-surface truncate">
              {CALL_DETAILS.agentAndLanguage}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
