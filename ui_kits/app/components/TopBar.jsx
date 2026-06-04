// TopBar — navy utility band + white logo+nav band.
// Mirrors the captured naswa.org chrome across every page.
function TopBar({ active = "PROGRAMS" }) {
  const items = ["ABOUT", "POLICY & ADVOCACY", "PROGRAMS", "PARTNER WITH US", "MEETINGS", "RESOURCES"];
  return (
    <header className="naswa-top">
      <div className="naswa-top__utility">
        <div className="naswa-top__util-spacer" />
        <button className="naswa-top__icon" aria-label="Search">⌕</button>
        <span className="naswa-top__pill naswa-top__pill--white">MEMBERSHIP</span>
        <span className="naswa-top__pill naswa-top__pill--red">LOGIN</span>
        <div className="naswa-top__socials" role="navigation" aria-label="Social">
          <span className="naswa-top__social">in</span>
          <span className="naswa-top__social">f</span>
          <span className="naswa-top__social">ig</span>
          <span className="naswa-top__social">𝕏</span>
        </div>
      </div>
      <div className="naswa-top__brand">
        <div className="naswa-top__lockup">
          <img className="naswa-top__mark" src="../../build/brand-header-mark.png" alt="NASWA 90 Years" />
          <div className="naswa-top__assoc">
            National Association of State Workforce<br /> Agencies
          </div>
        </div>
        <nav className="naswa-top__nav" aria-label="Primary">
          {items.map((label) => (
            <a
              key={label}
              href="#"
              className={"naswa-nav-link" + (label === active ? " is-active" : "")}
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

window.TopBar = TopBar;
globalThis.TopBar = TopBar;
