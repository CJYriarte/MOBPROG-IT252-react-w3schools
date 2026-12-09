import { forwardRef } from "react";
import song from "../assets/aria-of-the-soul.mp3";
import s from "./MusicPlayer.module.css";

// forwardRef hands the <audio> element to App, so the Enter gate can start the song.
// The player sits outside <Routes>, which is why the music never restarts between pages.
const MusicPlayer = forwardRef(function MusicPlayer(_props, audioRef) {
  return (
    <aside className={s.player} aria-label="Background music">
      <span className={s.title}>
        ♫ Aria of the Soul <small>Persona 5 OST</small>
      </span>
      <audio ref={audioRef} className={s.audio} controls loop preload="auto" src={song}>
        Your browser doesn't support audio playback.
      </audio>
    </aside>
  );
});

export default MusicPlayer;
