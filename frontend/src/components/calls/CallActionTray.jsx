import { Icon } from "@/components/ui/Icon";

/**
 * Bottom action tray for pushing call records to CRM, triggering an AI callback, or flagging QA review.
 */
export function CallActionTray() {
  return (
    <div className="flex flex-col gap-2.5 pt-1">
      <div className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          className="h-11 rounded-xl bg-gradient-to-r from-primary to-primary-container hover:opacity-95 text-on-primary font-body-md text-body-md font-semibold flex items-center justify-center gap-1.5 transition-all shadow-[0_8px_22px_-4px_rgba(97,139,255,0.45)]"
        >
          <Icon name="chevron_forward" className="text-[18px]" />
          Push to CRM
        </button>

        <button
          type="button"
          className="h-11 rounded-xl lux-card hover:border-secondary/35 text-on-surface font-body-md text-body-md font-semibold flex items-center justify-center gap-1.5 transition-all"
        >
          <Icon name="phone_forwarded" className="text-secondary text-[18px]" />
          Call with AI
        </button>
      </div>

      <button
        type="button"
        className="h-9 rounded-xl bg-transparent hover:bg-error-container/20 border border-transparent hover:border-error/20 text-error font-body-sm text-body-sm font-medium flex items-center justify-center gap-1.5 transition-colors"
      >
        <Icon name="flag" className="text-[16px]" />
        Flag Turn for Quality Review
      </button>
    </div>
  );
}
