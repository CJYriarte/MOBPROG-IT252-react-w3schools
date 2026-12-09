import withPageTitle from "../hoc/withPageTitle";
import { aiAssists, imageCredits, libraries, music, techniques } from "../data/credits";

function Credits() {
  return (
    <>
      <p className="eyebrow">Behind the deck</p>
      <h1 className="page-title">Credits &amp; resources</h1>
      <p className="lead">Everything this site borrowed, installed, or had help with.</p>

      <section>
        <h2>Music</h2>
        <div className="card">
          <h3>{music.title}</h3>
          <p>{music.by}</p>
          <p className="muted">{music.note}</p>
        </div>
      </section>

      <section>
        <h2>Images</h2>
        <ul className="plain-list">
          {imageCredits.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Libraries &amp; tools</h2>
        <div className="grid">
          {libraries.map((lib) => (
            <div className="card" key={lib.name}>
              <h3>{lib.name}</h3>
              <p className="muted">{lib.use}</p>
              <a href={lib.url} target="_blank" rel="noreferrer">
                {lib.url.replace("https://", "")}
              </a>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>AI assistance</h2>
        <p className="lead">AI helped write parts of this code. Here is where, with the chats.</p>
        <div className="grid">
          {aiAssists.map((item) => (
            <div className="card" key={item.tool}>
              <h3>{item.tool}</h3>
              <p>{item.used}</p>
              {item.url ? (
                <a href={item.url} target="_blank" rel="noreferrer">
                  View the query &amp; response →
                </a>
              ) : (
                import.meta.env.DEV && <p className="dev-warning">⚠ Add this chat's link in src/data/credits.js</p>
              )}
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>Beyond the lectures</h2>
        <ul className="plain-list">
          {techniques.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </section>
    </>
  );
}

export default withPageTitle(Credits, "Credits");
