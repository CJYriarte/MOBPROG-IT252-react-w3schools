import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import s from "./ProjectModal.module.css";

// React Portal: renders into #modal-root (see index.html), outside the app's DOM tree,
// so no parent's overflow or z-index can clip it.
export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    const opener = document.activeElement;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";

    const onKey = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "Tab") event.preventDefault(); // the close button is the only stop
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      opener?.focus?.();
    };
  }, [project, onClose]);

  if (!project) return null;

  return createPortal(
    <div className={s.backdrop} onClick={onClose}>
      <div
        className={s.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <img className={s.image} src={project.image} alt={project.alt} />
        <h2 id="project-modal-title">{project.title}</h2>
        <p>{project.details}</p>
        {project.role && (
          <p className={s.role}>
            <span>My role</span> {project.role}
          </p>
        )}
        <div>
          {project.tags.map((tag) => (
            <span className="tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>
        <button ref={closeRef} type="button" className="btn solid" onClick={onClose}>
          Close
        </button>
      </div>
    </div>,
    document.getElementById("modal-root"),
  );
}
