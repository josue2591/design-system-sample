// App — composes the NASWA member-portal interface from the
// role-based components in this folder. Each child is mounted from
// its own <script type="text/babel"> and exposed on window.
function App() {
  const {
    TopBar, Sidebar, ProgramRail, LibraryPanel, SearchBar, ResourceCard, Footer
  } = window;

  const [submission, setSubmission] = React.useState(null);

  const onSubmit = (eyebrow) => {
    setSubmission(`Triplet action: ${eyebrow}`);
    setTimeout(() => setSubmission(null), 2400);
  };

  const onSearch = (q) => setSubmission(q ? `Searched: "${q}"` : null);

  const resources = [
    {
      kind: "resource",
      title: "Behavioral Insights: Notice Redesign for First-Time Claimants",
      source: "NASWA Library · Behavioral Insights collection",
      date: "Mar 2026",
      body: "Field test of plain-language redesigns across three states, showing measurable lift in correct first-week claim filings.",
    },
    {
      kind: "event",
      title: "Workforce ITSC Committee Meeting",
      source: "Events Calendar · Hybrid (Zoom + DC)",
      date: "Apr 15, 2026 · 1:00 PM ET",
      body: "Quarterly meeting of the Workforce Information Technology Support Center committee. Member login required.",
    },
    {
      kind: "letter",
      title: "Letter to House Ways and Means on Long-Term Care Workforce",
      source: "Government Relations · Letters & Testimony",
      date: "Feb 11, 2026",
      body: "NASWA's joint comments with the National Governors Association on caregiving workforce funding.",
    },
    {
      kind: "course",
      title: "Welcome to New State Administrators — Onboarding Path",
      source: "NASWA Learning · Learning Path",
      date: "Self-paced · 6 hours",
      body: "Six-module path tailored to incoming state UI / workforce administrators. Synchronous office hours each Thursday.",
    },
  ];

  return (
    <div className="naswa-app">
      <TopBar active="PROGRAMS" />
      <div className="naswa-app__body">
        <Sidebar active="library" />
        <main className="naswa-app__main">
          <LibraryPanel onSubmit={onSubmit} />
          <SearchBar onSearch={onSearch} onSubmit={(p) => setSubmission(`Submitted to ${p.topic || "all"} ✓`)} />
          <section className="naswa-app__resources" aria-label="Recent resources">
            <h2>Recent resources</h2>
            {resources.map((r) => (
              <ResourceCard key={r.title} {...r} />
            ))}
          </section>
          <ProgramRail />
        </main>
      </div>
      <Footer />

      {submission && (
        <div className="naswa-toast" role="status">
          {submission}
        </div>
      )}
    </div>
  );
}

window.App = App;
globalThis.App = App;
