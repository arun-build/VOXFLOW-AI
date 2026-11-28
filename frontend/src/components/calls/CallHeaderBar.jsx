import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { CALL_DETAILS } from "@/data/calls";
/**
 * Top bar for Call Intelligence showing back navigation, call ID, and export/share triggers.
 */
export function CallHeaderBar() {
    return (<div className="flex items-center justify-between pt-1">
      <Link href="/" className="flex items-center gap-1.5 text-primary hover:text-primary-fixed transition-colors">
        <Icon name="arrow_back" className="text-[20px]"/>
        <span className="font-body-md text-body-md font-medium">Calls</span>
      </Link>

      <div className="flex items-center gap-2">
        <span className="font-label-mono-sm text-label-mono-sm px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-semibold">
          {CALL_DETAILS.id}
        </span>
        <button type="button" aria-label="Share call details" className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors">
          <Icon name="share" className="text-[18px]"/>
        </button>
        <button type="button" aria-label="Export transcript" className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors">
          <Icon name="ios_share" className="text-[18px]"/>
        </button>
      </div>
    </div>);
}
