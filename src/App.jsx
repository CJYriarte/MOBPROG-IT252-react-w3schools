import { Suspense, lazy, useCallback, useEffect, useRef, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import EnterGate from "./components/EnterGate";
import Footer from "./components/Footer";
import Header from "./components/Header";
import MusicPlayer from "./components/MusicPlayer";

// Each page is its own chunk: it downloads the first time you visit it (Suspense shows a fallback meanwhile).
const Spread = lazy(() => import("./pages/Spread"));
const Profile = lazy(() => import("./pages/Profile"));
const Skills = lazy(() => import("./pages/Skills"));
const Projects = lazy(() => import("./pages/Projects"));
const Contact = lazy(() => import("./pages/Contact"));
const Credits = lazy(() => import("./pages/Credits"));

export default function App() {
  const audioRef = useRef(null);
  const siteRef = useRef(null);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Start the song (a click is the "permission slip" browsers want) and open the site.
  const enter = useCallback(() => {
    audioRef.current?.play().catch(() => {});
    setOpen(true);
  }, []);

  // Some browsers allow autoplay. If so, the gate opens by itself.
  useEffect(() => {
    const attempt = audioRef.current?.play();
    if (attempt?.then) attempt.then(() => setOpen(true)).catch(() => {});
  }, []);

  // While the gate is up, keep the page behind it out of the tab order and away from screen readers.
  useEffect(() => {
    siteRef.current?.toggleAttribute("inert", !open);
  }, [open]);

  return (
    <>
      <div className="site" ref={siteRef}>
        {/* The site mounts only after the gate opens, so the card shuffle plays where you can see it. */}
        {open && (
          <>
            <Header />
            {/* key = pathname replays the page-in animation on every route change */}
            <main key={pathname}>
              <Suspense fallback={<p className="hint">Shuffling the deck…</p>}>
                <Routes>
                  <Route path="/" element={<Spread />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/skills" element={<Skills />} />
                  <Route path="/projects" element={<Projects />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/credits" element={<Credits />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </Suspense>
            </main>
            <Footer />
          </>
        )}
      </div>

      {/* Outside <Routes>, so the music never restarts when you change pages. */}
      <MusicPlayer ref={audioRef} />
      <EnterGate open={open} onEnter={enter} />
    </>
  );
}
