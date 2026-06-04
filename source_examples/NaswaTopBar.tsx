/**
 * NaswaTopBar
 *
 * Two-row header band captured on every naswa.org page:
 *   1. Thin navy utility bar — search, MEMBERSHIP pill, LOGIN pill,
 *      LinkedIn / Facebook / Instagram / X.
 *   2. White brand band — NASWA90 wordmark on the left, primary nav
 *      (ABOUT / POLICY & ADVOCACY / PROGRAMS / PARTNER WITH US /
 *      MEETINGS / RESOURCES) on the right.
 *
 * Tokens come from ../colors_and_type.css. Active-nav underline color
 * is --naswa-link-blue. Pill colors are --naswa-red (LOGIN) and
 * #ffffff (MEMBERSHIP).
 */

import React from "react";

export type NaswaNavLabel =
  | "ABOUT"
  | "POLICY & ADVOCACY"
  | "PROGRAMS"
  | "PARTNER WITH US"
  | "MEETINGS"
  | "RESOURCES";

export interface NaswaTopBarProps {
  active?: NaswaNavLabel;
  onSearch?: () => void;
  onLogin?: () => void;
  onJoin?: () => void;
  logoSrc?: string;
}

const NAV: NaswaNavLabel[] = [
  "ABOUT",
  "POLICY & ADVOCACY",
  "PROGRAMS",
  "PARTNER WITH US",
  "MEETINGS",
  "RESOURCES",
];

export function NaswaTopBar({
  active = "PROGRAMS",
  onSearch,
  onLogin,
  onJoin,
  logoSrc = "/build/brand-header-mark.png",
}: NaswaTopBarProps) {
  return (
    <header className="naswa-top">
      <div className="naswa-top__utility">
        <div style={{ flex: 1 }} />
        <button className="naswa-top__icon" aria-label="Search" onClick={onSearch}>
          ⌕
        </button>
        <button
          className="naswa-top__pill naswa-top__pill--white"
          onClick={onJoin}
        >
          MEMBERSHIP
        </button>
        <button
          className="naswa-top__pill naswa-top__pill--red"
          onClick={onLogin}
        >
          LOGIN
        </button>
        <ul className="naswa-top__socials" aria-label="Social">
          <li>in</li>
          <li>f</li>
          <li>ig</li>
          <li>𝕏</li>
        </ul>
      </div>

      <div className="naswa-top__brand">
        <div className="naswa-top__lockup">
          <img src={logoSrc} alt="NASWA 90 Years" className="naswa-top__mark" />
          <p className="naswa-top__assoc">
            National Association of State Workforce
            <br />
            Agencies
          </p>
        </div>

        <nav className="naswa-top__nav" aria-label="Primary">
          {NAV.map((label) => (
            <a
              key={label}
              href="#"
              className={
                "naswa-nav-link" + (label === active ? " is-active" : "")
              }
              aria-current={label === active ? "page" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default NaswaTopBar;
