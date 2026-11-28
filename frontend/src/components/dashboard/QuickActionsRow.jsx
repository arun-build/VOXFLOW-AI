import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

/**
 * Horizontal quick-action strip for launching campaigns, creating agents, or exporting logs.
 */
export function QuickActionsRow() {
  return (
    <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar py-0.5 flex-shrink-0">
      <Link
        href="/campaigns"
        className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-primary to-primary-container text-on-primary font-headline-sm text-body-sm font-semibold shadow-[0_8px_24px_-6px_rgba(97,139,255,0.55)] hover:opacity-95 active:scale-95 transition-all flex-shrink-0"
      >
        <Icon name="add_circle" className="text-[16px]" />
        <span>New Campaign</span>
      </Link>
      <Link
        href="/agents"
        className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl lux-card hover:border-primary/30 text-on-surface font-body-sm font-medium active:scale-95 transition-all flex-shrink-0"
      >
        <Icon name="smart_toy" className="text-[16px] text-primary" />
        <span>Create Agent</span>
      </Link>
      <button
        type="button"
        className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl lux-card hover:border-white/20 text-on-surface-variant hover:text-on-surface font-body-sm font-medium active:scale-95 transition-all flex-shrink-0"
      >
        <Icon name="cloud_download" className="text-[16px]" />
        <span>Export Logs</span>
      </button>
    </div>
  );
}
