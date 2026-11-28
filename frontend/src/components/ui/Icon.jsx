/**
 * Renders a Material Symbols Outlined glyph with optional filled weight.
 */
export function Icon({ name, className = "", filled = false }) {
    const style = filled
        ? { fontVariationSettings: "'FILL' 1" }
        : undefined;
    return (<span aria-hidden="true" className={`material-symbols-outlined ${className}`} style={style}>
      {name}
    </span>);
}
