import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { LanguageBadge } from "@/components/ui/LanguageBadge";
import { LIVE_CALL_STREAM } from "@/data/dashboard";

function CallStreamItem({ call }) {
  const isInbound = call.direction === "inbound";
  const isPositive = call.sentimentTone === "positive";

  return (
    <Link
      href="/calls"
      className="p-3.5 rounded-2xl lux-card lux-card-interactive flex flex-col space-y-2.5 overflow-hidden"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className={`w-9 h-9 rounded-xl border flex items-center justify-center flex-shrink-0 ${
              isInbound
                ? "bg-secondary/10 border-secondary/20 text-secondary"
                : "bg-primary/10 border-primary/20 text-primary"
            }`}
          >
            <Icon
              name={isInbound ? "call_received" : "call_made"}
              className="text-[17px]"
            />
          </div>
          <div className="min-w-0">
            <div className="font-headline-sm text-body-md text-on-surface font-semibold truncate">
              {call.contactName}
            </div>
            <div className="font-label-mono-sm text-[11px] text-on-surface-variant tracking-wider">
              {call.phone}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-end flex-shrink-0">
          <span
            className={`px-2 py-0.5 rounded-full font-label-mono-sm text-[10px] font-medium flex items-center gap-1 border ${
              isPositive
                ? "bg-secondary-container/15 border-secondary/25 text-secondary"
                : "bg-surface-container border-white/[0.08] text-on-surface-variant"
            }`}
          >
            <Icon
              name={isPositive ? "sentiment_satisfied" : "sentiment_neutral"}
              className="text-[12px]"
            />
            <span>{call.sentimentLabel}</span>
          </span>
          <span className="font-label-mono-sm text-[10px] text-on-surface-variant mt-1">
            {call.duration} • {call.latency}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-white/[0.06] text-[11px]">
        <div className="flex items-center gap-1.5">
          <span className="px-2 py-0.5 rounded bg-surface-container-highest text-on-surface-variant font-label-caps text-[9px] uppercase">
            {call.agentLabel}
          </span>
          <LanguageBadge
            code={call.dialect}
            className="text-[10px] px-1.5 rounded"
          />
        </div>
        <span className="font-label-mono-sm text-on-surface-variant text-[10px]">
          {call.timestampLocation}
        </span>
      </div>
    </Link>
  );
}

/**
 * Real-time list of recent voice calls linking through to Call Intelligence.
 */
export function LiveCallStream() {
  return (
    <div className="flex flex-col space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            Live Call Stream
          </h2>
          <span className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_8px_rgba(69,234,200,0.8)] animate-pulse" />
        </div>
        <span className="font-label-mono-sm text-label-mono-sm text-on-surface-variant">
          Real-time sync
        </span>
      </div>

      <div className="flex flex-col space-y-2.5">
        {LIVE_CALL_STREAM.map((call) => (
          <CallStreamItem key={call.id} call={call} />
        ))}
      </div>
    </div>
  );
}
