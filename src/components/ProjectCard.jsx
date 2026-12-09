import { memo } from "react";

// CSS-in-JS: the featured card's accent is decided by data, so it's a style object, not a class.
function ProjectCard({ project, onOpen }) {
  const { title, blurb, image, alt, tags, featured } = project;

  const cardStyle = featured ? { gridColumn: "1 / -1", borderColor: "var(--accent-2)" } : undefined;
  const titleStyle = featured ? { color: "var(--accent-2)" } : undefined;

  return (
    <article className={featured ? "card card--featured" : "card"} style={cardStyle}>
      <img className="thumb" src={image} alt={alt} loading="lazy" />
      <div>
        <h3 style={titleStyle}>{title}</h3>
        <p>{blurb}</p>
        {tags.map((tag) => (
          <span className="tag" key={tag}>
            {tag}
          </span>
        ))}
        <div>
          <button type="button" className="btn" onClick={() => onOpen(project)}>
            Read more
          </button>
        </div>
      </div>
    </article>
  );
}

// memo + useCallback in the parent means cards don't re-render when only the filter chip changes.
export default memo(ProjectCard);
