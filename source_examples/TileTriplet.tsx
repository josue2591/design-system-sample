/**
 * TileTriplet
 *
 * The EXPLORE / SHARE / FOLLOW triplet captured on the NASWA Library
 * page: three even gray tiles with a red eyebrow, body copy, and a
 * navy-blue primary CTA. The tiles are surface-card gray
 * (--surface-card), 24px padding, --radius-xs.
 *
 * Reuse on any "three calls-to-action" section. Do not switch the
 * accent to navy or red — the captured pattern is gray fill + red
 * eyebrow + blue CTA, in that order.
 */

import React from "react";

export interface TripletItem {
  eyebrow: string;          // e.g. "EXPLORE"
  body: string;
  cta: string;
  onClick?: () => void;
  href?: string;
}

export interface TileTripletProps {
  items: [TripletItem, TripletItem, TripletItem];
  align?: "center" | "left";
}

export function TileTriplet({ items, align = "center" }: TileTripletProps) {
  return (
    <div
      className="triplet"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: 16,
      }}
    >
      {items.map((t) => (
        <div
          key={t.eyebrow}
          className="tile"
          style={{
            background: "var(--surface-card)",
            padding: 24,
            borderRadius: "var(--radius-xs)",
            display: "flex",
            flexDirection: "column",
            alignItems: align === "center" ? "center" : "flex-start",
            textAlign: align,
            gap: 12,
          }}
        >
          <span
            className="tile__eyebrow"
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.12em",
              color: "var(--naswa-red-rule)",
              textTransform: "uppercase",
            }}
          >
            {t.eyebrow}
          </span>
          <p
            className="tile__body"
            style={{
              fontSize: 14,
              color: "var(--fg)",
              margin: 0,
              maxWidth: "28ch",
            }}
          >
            {t.body}
          </p>
          {t.href ? (
            <a className="btn btn--primary" href={t.href}>
              {t.cta}
            </a>
          ) : (
            <button className="btn btn--primary" onClick={t.onClick}>
              {t.cta}
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

export default TileTriplet;
