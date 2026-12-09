import { useEffect, useRef } from "react";
import s from "./EnterGate.module.css";

// Browsers refuse to play sound until the visitor clicks, so the first screen is a card to click.
export default function EnterGate({ open, onEnter }) {
  const cardRef = useRef(null);

  // Put keyboard focus on the card so Enter works straight away.
  useEffect(() => {
    cardRef.current?.focus();
  }, []);

  return (
    <div className={open ? `${s.gate} ${s.isOpen}` : s.gate} aria-hidden={open}>
      <p className="eyebrow">A reading in four cards</p>
      <button
        ref={cardRef}
        type="button"
        className={s.card}
        onClick={onEnter}
        tabIndex={open ? -1 : 0}
        aria-label="Enter the site (this starts the music)"
      />
      <p className={s.title}>Touch the deck to begin</p>
      <p className={s.hint}>♫ This site has music. It starts when you enter.</p>
    </div>
  );
}
