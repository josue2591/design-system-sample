// SearchBar — input/composer (NASWA equivalent of an "InputBar"):
// the resource submission + search bar that sits beneath the library
// panel. Models the captured Contact Us / Submit form interaction.
function SearchBar({ onSearch, onSubmit }) {
  const [q, setQ] = React.useState("");
  const [topic, setTopic] = React.useState("");

  return (
    <section className="naswa-searchbar" aria-label="Search and submit">
      <form
        className="naswa-searchbar__form"
        onSubmit={(e) => { e.preventDefault(); onSearch && onSearch(q); }}
      >
        <div className="field" style={{ flex: 2, marginBottom: 0 }}>
          <label className="field__label" htmlFor="lib-q">Search the Library</label>
          <input
            id="lib-q"
            className="field__input"
            placeholder="e.g. SIDES Earl, behavioral insights, overpayment recovery"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <div className="field" style={{ flex: 1, marginBottom: 0 }}>
          <label className="field__label" htmlFor="lib-topic">Topic</label>
          <select
            id="lib-topic"
            className="field__select"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          >
            <option value="">All collections</option>
            <option value="ui">Unemployment Insurance</option>
            <option value="wt">Workforce Technology</option>
            <option value="bi">Behavioral Insights</option>
          </select>
        </div>
        <div className="naswa-searchbar__actions">
          <button type="submit" className="btn btn--primary">Search</button>
          <button
            type="button"
            className="btn btn--outline"
            onClick={() => onSubmit && onSubmit({ q, topic })}
          >
            Submit resource
          </button>
        </div>
      </form>
    </section>
  );
}

window.SearchBar = SearchBar;
globalThis.SearchBar = SearchBar;
