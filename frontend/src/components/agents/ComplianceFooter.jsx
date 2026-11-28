/**
 * Footer compliance notice confirming TRAI DND scrubbing is active.
 */
export function ComplianceFooter() {
    return (<div className="p-space-sm rounded-xl bg-surface-container-low flex items-center justify-between gap-space-sm">
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-secondary animate-pulse"/>
        <span className="font-label-mono-sm text-label-mono-sm text-on-surface-variant">
          TRAI DND Compliance Engine: ACTIVE
        </span>
      </div>
      <span className="font-label-caps text-label-caps text-secondary uppercase tracking-wider">
        100% Passed
      </span>
    </div>);
}
