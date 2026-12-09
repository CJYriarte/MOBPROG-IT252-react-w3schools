import { Link } from "react-router-dom";
import { profile } from "../data/profile";

export default function Footer() {
  return (
    <footer className="site-footer">
      © 2026 {profile.legalName} · most of the images belong to me, while the song is from Persona 5 ·{" "}
      <Link to="/credits">Credits &amp; resources</Link>
    </footer>
  );
}
