// ResourceCard — message/comment equivalent for NASWA: an individual
// library resource row. Mirrors the event-chip + library entry pattern
// captured on the Library / Letters & Testimony pages.
function ResourceCard({ kind = "resource", title, source, date, body }) {
  const tone = {
    resource: { eyebrow: "RESOURCE",   chip: "var(--naswa-link-blue)" },
    event:    { eyebrow: "EVENT",      chip: "var(--surface-event)" },
    letter:   { eyebrow: "LETTER",     chip: "var(--naswa-subhead-red)" },
    course:   { eyebrow: "COURSE",     chip: "var(--success)" },
  }[kind] || { eyebrow: kind.toUpperCase(), chip: "var(--naswa-link-blue)" };

  return (
    <article className="naswa-resource">
      <span
        className="naswa-resource__chip"
        style={{ background: tone.chip }}
      >
        {tone.eyebrow}
      </span>
      <div className="naswa-resource__body">
        <header className="naswa-resource__head">
          <h3 className="naswa-resource__title">{title}</h3>
          <time className="naswa-resource__date">{date}</time>
        </header>
        <p className="naswa-resource__meta">{source}</p>
        <p className="naswa-resource__excerpt">{body}</p>
        <div className="naswa-resource__actions">
          <a href="#">Open</a>
          <a href="#">Share</a>
          <a href="#">Cite</a>
        </div>
      </div>
    </article>
  );
}

window.ResourceCard = ResourceCard;
globalThis.ResourceCard = ResourceCard;
