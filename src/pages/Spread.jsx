import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import TarotCard from "../components/TarotCard";
import withPageTitle from "../hoc/withPageTitle";
import { cards } from "../data/cards";

function Spread() {
  const [picked, setPicked] = useState(null);
  const [shuffleKey, setShuffleKey] = useState(0); // changing the key remounts the table and replays the shuffle

  const handlePick = useCallback((id) => setPicked(id), []);
  const handleReshuffle = () => {
    setPicked(null);
    setShuffleKey((key) => key + 1);
  };

  const active = cards.find((card) => card.id === picked);

  return (
    <>
      <div className="deck-intro">
        <p className="eyebrow">A reading in four cards</p>
        <h1>
          Pull a card, <em>any</em> card.
        </h1>
        <p className="lead" style={{ marginInline: "auto" }}>
          The deck has been shuffled. Pick one to see what it says about me, then follow it to the full page.
        </p>
      </div>

      <div className="table" role="group" aria-label="Four tarot cards, face down" key={shuffleKey}>
        {/* Decoy cards make the pile look like a full deck, then drift away. */}
        {Array.from({ length: 6 }, (_, i) => (
          <span className="ghost" aria-hidden="true" key={i} />
        ))}
        {cards.map((card) => (
          <TarotCard key={card.id} card={card} picked={picked === card.id} onPick={handlePick} />
        ))}
      </div>

      <div className="panels" aria-live="polite">
        {active ? (
          <article className="panel" key={active.id}>
            <p className="eyebrow">{active.panel.eyebrow}</p>
            <h2>{active.panel.title}</h2>
            <p>{active.panel.text}</p>
            {active.panel.tags.map((tag) => (
              <span className="tag" key={tag}>
                {tag}
              </span>
            ))}
            <p>
              <Link className="btn solid" to={active.panel.to}>
                {active.panel.cta} →
              </Link>
            </p>
          </article>
        ) : (
          <p className="hint">☆ Choose a card to turn it over ☆</p>
        )}
      </div>

      <p className="reshuffle">
        <button type="button" className="linklike" onClick={handleReshuffle}>
          ↻ Shuffle again
        </button>
      </p>
    </>
  );
}

export default withPageTitle(Spread, "The Spread");
