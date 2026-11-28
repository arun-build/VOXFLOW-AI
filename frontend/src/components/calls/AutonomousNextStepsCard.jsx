import { Icon } from "@/components/ui/Icon";

/**
 * Displays automated post-call workflow actions (Calendar booking, HubSpot CRM sync, WhatsApp template).
 */
export function AutonomousNextStepsCard() {
  return (
    <div className="rounded-2xl lux-card p-4 sm:p-5 space-y-3">
      <div className="flex items-center justify-between">
        <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider font-semibold">
          Autonomous Next Steps
        </span>
        <span className="text-secondary font-label-mono-sm text-label-mono-sm flex items-center gap-1">
          <Icon name="bolt" className="text-[14px]" />
          Instant Executed
        </span>
      </div>

      <div className="p-3 rounded-xl bg-surface-container/90 border border-white/[0.07] flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-primary-container text-on-primary-container flex items-center justify-center flex-shrink-0">
          <Icon name="calendar_month" className="text-[20px]" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-body-md text-body-md text-on-surface font-semibold truncate">
            Friday 4:00 PM IST Demo
          </h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant truncate">
            Calendar invite dispatched to Vikram
          </p>
        </div>
        <span className="px-2.5 py-0.5 rounded-full bg-secondary-container/20 border border-secondary/30 text-secondary font-label-caps text-[10px] uppercase font-semibold">
          Booked
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-body-sm">
        <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-surface-container/90 border border-white/[0.06]">
          <Icon name="sync" className="text-secondary text-[18px]" />
          <div className="min-w-0">
            <p className="font-label-caps text-label-caps text-on-surface-variant uppercase">
              HubSpot CRM
            </p>
            <p className="font-label-mono-sm text-label-mono-sm text-on-surface truncate">
              Deal Created (₹45k)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-surface-container/90 border border-white/[0.06]">
          <Icon name="chat" className="text-[#25D366] text-[18px]" />
          <div className="min-w-0">
            <p className="font-label-caps text-label-caps text-on-surface-variant uppercase">
              WhatsApp Cloud
            </p>
            <p className="font-label-mono-sm text-label-mono-sm text-on-surface truncate">
              Template Sent
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
