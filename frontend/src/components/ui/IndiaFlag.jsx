/**
 * Inline Indian tricolor flag micro-glyph for +91 E.164 phone displays.
 */
export function IndiaFlag() {
    return (<span aria-label="India" className="inline-block w-3.5 h-2.5 rounded-xs bg-surface-container overflow-hidden relative shrink-0">
      <span className="absolute inset-0 bg-[#FF9933] h-1/3"/>
      <span className="absolute top-1/3 inset-x-0 bg-white h-1/3"/>
      <span className="absolute bottom-0 inset-x-0 bg-[#128807] h-1/3"/>
    </span>);
}
