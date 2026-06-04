/**
 * ProgramTile
 *
 * One tile from the UI Integrity Center 4-up grid:
 *   [ icon ]
 *   [ label ]
 *
 * Captured pattern: 4 even tiles, navy fill (State Engagement Team,
 * Integrity Data Hub, Behavioral Insights) with one accent-red tile
 * (Library). Icon is a 48px white square containing a 2-letter mark
 * or pictogram. Hover lightens the fill — no shadow, no scale.
 */

import React from "react";

export interface ProgramTileProps {
  label: string;
  /** Short mark inside the icon box, e.g. "SE" or "$". */
  iconText?: string;
  iconSrc?: string;
  /** "navy" matches the first three tiles; "red" matches the Library tile. */
  tone?: "navy" | "red";
  href?: string;
  onClick?: () => void;
}

export function ProgramTile({
  label,
  iconText,
  iconSrc,
  tone = "navy",
  href,
  onClick,
}: ProgramTileProps) {
  const bg =
    tone === "red"
      ? "var(--naswa-red)"
      : "var(--naswa-link-blue)";
  const iconColor =
    tone === "red"
      ? "var(--naswa-red)"
      : "var(--naswa-link-blue)";

  const inner = (
    <span
      className="program-tile"
      style={{
        background: bg,
        color: "var(--on-navy)",
        padding: "24px 16px 18px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
        textDecoration: "none",
        transition: "background var(--duration-base) var(--ease-standard)",
      }}
    >
      <span
        className="program-tile__icon"
        style={{
          width: 48,
          height: 48,
          background: "white",
          color: iconColor,
          display: "grid",
          placeItems: "center",
          fontWeight: 700,
          fontSize: 18,
        }}
        aria-hidden="true"
      >
        {iconSrc ? <img src={iconSrc} alt="" /> : iconText}
      </span>
      <span style={{ fontSize: 14, fontWeight: 600, textAlign: "center", lineHeight: 1.3 }}>
        {label}
      </span>
    </span>
  );

  if (href) return <a href={href}>{inner}</a>;
  return (
    <button onClick={onClick} style={{ border: 0, padding: 0, background: "transparent", cursor: "pointer" }}>
      {inner}
    </button>
  );
}

export default ProgramTile;
