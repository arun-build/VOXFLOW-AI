const DIALECT_STYLES = {
    HIN: "bg-tertiary-container/20 text-tertiary",
    HNG: "bg-secondary-container/20 text-secondary",
    ENG: "bg-primary-container/20 text-primary",
};
/**
 * Pill badge identifying supported Indian voice dialects (HIN, HNG, ENG).
 */
export function LanguageBadge({ code, muted = false, className = "", }) {
    const toneClass = muted ? "opacity-60" : "";
    return (<span className={`px-2 py-0.5 rounded-full font-label-mono-sm text-label-mono-sm ${DIALECT_STYLES[code]} ${toneClass} ${className}`}>
      {code}
    </span>);
}
