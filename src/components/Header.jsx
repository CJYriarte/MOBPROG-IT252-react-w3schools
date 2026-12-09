import { NavLink, Link } from "react-router-dom";
import { profile } from "../data/profile";
import { useTheme } from "../context/ThemeContext";
import s from "./Header.module.css";

const links = [
  { to: "/", label: "The Spread", end: true },
  { to: "/profile", label: "Profile" },
  { to: "/skills", label: "Skills" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  const { theme, toggle } = useTheme();
  const next = theme === "dusk" ? "dawn" : "dusk";

  return (
    <header className={s.siteHeader}>
      <Link className={s.logo} to="/">
        {profile.siteTitle}
        <span>.</span>
      </Link>
      <nav aria-label="Main">
        <ul className={s.nav}>
          {links.map(({ to, label, end }) => (
            <li key={to}>
              <NavLink to={to} end={end} className={({ isActive }) => (isActive ? `${s.link} ${s.active}` : s.link)}>
                {label}
              </NavLink>
            </li>
          ))}
          <li>
            <button
              type="button"
              className={s.themeBtn}
              onClick={toggle}
              aria-label={`Switch to ${next} theme`}
              title={`Switch to ${next}`}
            >
              {theme === "dusk" ? "☀" : "☾"}
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}
