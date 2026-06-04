/**
 * EventChip
 *
 * Single navy bar rendered inside a day cell on the NASWA Events
 * Calendar. Captured pattern: short time + truncated title, two
 * stacked per day max, single-line ellipsis. Reuse on any calendar
 * surface (e.g. UI ICON committee schedule, NASWA Learning sessions).
 */

import React from "react";

export interface EventChipProps {
  time: string;        // e.g. "2:00"
  title: string;       // e.g. "MSDC GenAI Use Cases"
  href?: string;
  variant?: "default" | "alt";   // alt = brighter navy for stacked rows
  truncate?: boolean;
}

export function EventChip({
  time,
  title,
  href,
  variant = "default",
  truncate = true,
}: EventChipProps) {
  const inner = (
    <span
      className={
        "event-chip" + (variant === "alt" ? " event-chip--alt" : "")
      }
      title={`${time} ${title}`}
      style={
        truncate
          ? {
              display: "block",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }
          : undefined
      }
    >
      <strong style={{ fontWeight: 700, marginRight: 4 }}>{time}</strong>
      {title}
    </span>
  );

  if (!href) return inner;
  return (
    <a href={href} style={{ textDecoration: "none" }}>
      {inner}
    </a>
  );
}

export default EventChip;
