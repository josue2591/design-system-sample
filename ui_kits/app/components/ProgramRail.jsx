// ProgramRail — list/rail component (NASWA equivalent of an
// "AssistantsList"): horizontally scrollable affiliate / partner rail
// captured from the bottom of every naswa.org page. Used here as the
// in-app affiliates strip above the workspace.
function ProgramRail() {
  const affiliates = [
    { name: "AWS",          tone: "var(--naswa-link-blue)" },
    { name: "ADP",          tone: "var(--naswa-red-rule)" },
    { name: "C2B",          tone: "var(--naswa-navy)" },
    { name: "Deloitte",     tone: "var(--fg-strong)" },
    { name: "DirectEmpl.",  tone: "var(--naswa-red)" },
    { name: "Equifax",      tone: "var(--naswa-red-deep)" },
    { name: "Equus",        tone: "var(--success)" },
    { name: "Experian",     tone: "var(--naswa-link-blue)" },
    { name: "Eightfold.ai", tone: "var(--naswa-link-blue-hover)" },
    { name: "FAST",         tone: "var(--naswa-navy)" },
    { name: "Geographic",   tone: "var(--naswa-navy)" },
    { name: "Guidehouse",   tone: "var(--fg-strong)" },
    { name: "Infosys",      tone: "var(--naswa-link-blue)" },
    { name: "Justworks",    tone: "var(--fg-strong)" },
    { name: "LexisNexis",   tone: "var(--naswa-red-deep)" },
    { name: "LinkedIn",     tone: "var(--naswa-link-blue)" },
    { name: "Monster",      tone: "var(--naswa-link-blue-hover)" },
    { name: "Nava",         tone: "var(--fg-strong)" },
    { name: "Results4Am.",  tone: "var(--naswa-navy)" },
    { name: "Socure",       tone: "var(--warning)" },
    { name: "UIPS",         tone: "var(--naswa-link-blue)" },
  ];
  return (
    <section className="naswa-rail" aria-label="NASWA Affiliates">
      <div className="rule-label"><span>NASWA Affiliates</span></div>
      <div className="naswa-rail__scroll" tabIndex={0}>
        {affiliates.map((a) => (
          <span key={a.name} className="naswa-rail__chip" style={{ color: a.tone }}>
            {a.name}
          </span>
        ))}
      </div>
      <div className="naswa-rail__dots" aria-hidden="true">
        <span className="is-active"></span><span></span><span></span>
        <span></span><span></span><span></span><span></span>
      </div>
    </section>
  );
}

window.ProgramRail = ProgramRail;
globalThis.ProgramRail = ProgramRail;
