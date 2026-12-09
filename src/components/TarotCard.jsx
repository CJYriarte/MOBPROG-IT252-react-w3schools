import { memo } from "react";

// One tarot card. Position classes (.tarot--profile ...) come from styles/spread.scss.
function TarotCard({ card, picked, onPick }) {
  return (
    <button
      type="button"
      className={`tarot tarot--${card.id}${picked ? " is-picked" : ""}`}
      aria-pressed={picked}
      aria-label={`${card.name}: ${card.sub}`}
      onClick={() => onPick(card.id)}
    >
      <span className="tarot-inner">
        <span className="tarot-face tarot-back" />
        <span className="tarot-face tarot-front">
          <span className="tarot-number">{card.number}</span>
          <img className="tarot-art" src={card.art} alt="" />
          <span className="tarot-name">{card.name}</span>
          <span className="tarot-sub">{card.sub}</span>
        </span>
      </span>
    </button>
  );
}

export default memo(TarotCard);
