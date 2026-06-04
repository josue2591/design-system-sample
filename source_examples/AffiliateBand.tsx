/**
 * AffiliateBand
 *
 * The "NASWA Affiliates" band captured on every footer-adjacent
 * section: a 1px red rule with a centered word label, followed by a
 * horizontal logo grid (5-up at desktop) and pagination dots. The
 * red rule is --naswa-red-rule, never solid-filled.
 */

import React, { useState } from "react";

export interface Affiliate {
  name: string;
  logoSrc?: string;     // URL to PNG/SVG
  href?: string;
}

export interface AffiliateBandProps {
  affiliates: Affiliate[];
  perPage?: number;     // default 5 — matches captured layout
  label?: string;       // defaults to "NASWA Affiliates"
}

export function AffiliateBand({
  affiliates,
  perPage = 5,
  label = "NASWA Affiliates",
}: AffiliateBandProps) {
  const [page, setPage] = useState(0);
  const pages = Math.max(1, Math.ceil(affiliates.length / perPage));
  const visible = affiliates.slice(page * perPage, (page + 1) * perPage);

  return (
    <section aria-label={label} className="affiliate-band">
      <div className="rule-label">
        <span>{label}</span>
      </div>

      <div
        className="affiliate-band__grid"
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${perPage}, 1fr)`,
          gap: 24,
          padding: "24px 0",
          alignItems: "center",
        }}
      >
        {visible.map((a) => (
          <a
            key={a.name}
            href={a.href ?? "#"}
            title={a.name}
            style={{ display: "grid", placeItems: "center" }}
          >
            {a.logoSrc ? (
              <img
                src={a.logoSrc}
                alt={a.name}
                style={{ maxHeight: 56, maxWidth: "100%" }}
              />
            ) : (
              <span style={{ color: "var(--muted)", fontSize: 13 }}>
                {a.name}
              </span>
            )}
          </a>
        ))}
      </div>

      <div
        className="affiliate-band__dots"
        aria-label="Pagination"
        style={{
          display: "flex",
          gap: 6,
          justifyContent: "center",
        }}
      >
        {Array.from({ length: pages }).map((_, i) => (
          <button
            key={i}
            aria-current={i === page ? "page" : undefined}
            aria-label={`Page ${i + 1} of ${pages}`}
            onClick={() => setPage(i)}
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              border: 0,
              padding: 0,
              cursor: "pointer",
              background:
                i === page
                  ? "var(--naswa-link-blue)"
                  : "var(--border-strong)",
            }}
          />
        ))}
      </div>
    </section>
  );
}

export default AffiliateBand;
