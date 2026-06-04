// Sidebar — program rail for the member portal surface. Renders the
// NASWA program quick-jump column, mirroring the program pill subnav
// captured on Library / Learning / Integrity Center pages.
function Sidebar({ active = "library" }) {
  const programs = [
    { id: "library",   label: "NASWA Library",        meta: "4,000+ resources" },
    { id: "learning",  label: "NASWA Learning",       meta: "Courses & paths" },
    { id: "integrity", label: "UI Integrity Center",  meta: "Fraud prevention" },
    { id: "icon",      label: "UI Interstate Network",meta: "UI ICON" },
    { id: "tech",      label: "Technology Consulting",meta: "Partner with us" },
    { id: "policy",    label: "Policy & Advocacy",    meta: "Letters & testimony" },
  ];
  return (
    <aside className="naswa-sidebar" aria-label="Programs">
      <div className="naswa-sidebar__head">
        <span className="naswa-eyebrow">PROGRAMS</span>
      </div>
      <ul className="naswa-sidebar__list">
        {programs.map((p) => (
          <li key={p.id}>
            <a
              href="#"
              className={"naswa-sidebar__item" + (p.id === active ? " is-active" : "")}
              aria-current={p.id === active ? "page" : undefined}
            >
              <span className="naswa-sidebar__label">{p.label}</span>
              <span className="naswa-sidebar__meta">{p.meta}</span>
            </a>
          </li>
        ))}
      </ul>
      <div className="naswa-sidebar__cta">
        <button className="btn btn--primary">Visit the Library</button>
        <button className="btn btn--outline">Submit Resource</button>
      </div>
    </aside>
  );
}

window.Sidebar = Sidebar;
globalThis.Sidebar = Sidebar;
