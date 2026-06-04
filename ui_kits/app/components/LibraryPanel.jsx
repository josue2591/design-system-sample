// LibraryPanel — main workspace area (NASWA equivalent of a
// "ChatArea"): renders the captured NASWA Library page composition —
// breadcrumb, blue page title, body, "Don't Reinvent the Wheel!"
// red subhead, and the EXPLORE / SHARE / FOLLOW tile triplet.
function LibraryPanel({ onSubmit }) {
  const tabs = [
    { id: "lib", label: "Library", active: true },
    { id: "res", label: "Resources" },
    { id: "edu", label: "ICON Learning" },
    { id: "ctc", label: "Contact Us" },
  ];
  const tiles = [
    {
      eyebrow: "EXPLORE",
      body: "Utilize the Library — day or night — to find solutions, vet ideas, and spark innovations in your state.",
      cta:  "Visit the Library",
    },
    {
      eyebrow: "SHARE",
      body: "Submit your promising practices, templates, and lessons learned to help other states discover proven strategies.",
      cta:  "Submit",
    },
    {
      eyebrow: "FOLLOW",
      body: "Sign up for alerts to receive updates when new resources in your areas of interest are published.",
      cta:  "Subscribe",
    },
  ];

  return (
    <section className="naswa-panel" aria-label="NASWA Library">
      <nav className="naswa-panel__crumb" aria-label="Breadcrumb">
        <a href="#">Home</a> <span>/</span> <span aria-current="page">Library</span>
      </nav>

      <h1 className="naswa-panel__title">Library</h1>

      <div className="naswa-panel__tabs" role="tablist">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={t.active ? "true" : "false"}
            className={"btn " + (t.active ? "btn--primary" : "btn--outline")}
          >
            {t.label}
          </button>
        ))}
      </div>

      <p className="naswa-panel__lead">
        The Library, in partnership with USDOL, is a managed collection of research,
        insights, analysis, promising practices, and lessons learned to support workforce
        system operations.
      </p>
      <p>
        The Library's three collections — Unemployment Insurance, Workforce Technology,
        and Behavioral Insights — house over 4,000 resources including presentations,
        toolkits, legislative analyses, templates, and more.
      </p>

      <div className="naswa-panel__cta-row">
        <button className="btn btn--outline">Visit the Library</button>
      </div>

      <h4 className="naswa-panel__subhead">Don't Reinvent the Wheel!</h4>
      <p>
        Effective knowledge management gives state agencies the ability to leverage the
        workforce system's collective knowledge, expertise, and experiences in order to
        improve services and produce better outcomes for job seekers, workers, and
        employers.
      </p>
      <p style={{ marginBottom: 8 }}>Use the Library to:</p>
      <ul className="naswa-panel__list">
        <li>Access insights and analysis from subject-matter experts engaged in every state.</li>
        <li>Capitalize on analysis of proven state-specific policy and strategy enhancements.</li>
        <li>Explore the latest trends and findings on root causes, fraud schemes, and other issues impacting system operations.</li>
        <li>Obtain real answers to real problems and create blueprints for success based on what works.</li>
      </ul>

      <div className="naswa-panel__triplet">
        {tiles.map((t) => (
          <div key={t.eyebrow} className="tile">
            <span className="tile__eyebrow">{t.eyebrow}</span>
            <p className="tile__body">{t.body}</p>
            <button
              className="btn btn--primary"
              onClick={() => onSubmit && onSubmit(t.eyebrow)}
            >
              {t.cta}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

window.LibraryPanel = LibraryPanel;
globalThis.LibraryPanel = LibraryPanel;
