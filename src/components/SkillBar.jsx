// The animated bar. --w is read by the `grow` keyframes in global.css.
export default function SkillBar({ name, label, level }) {
  return (
    <div className="skill">
      <div className="skill-top">
        <span>{name}</span>
        <span className="pct">{label}</span>
      </div>
      <div className="bar" role="img" aria-label={`${name}: ${label}`}>
        <div className="fill" style={{ "--w": `${level}%` }} />
      </div>
    </div>
  );
}
