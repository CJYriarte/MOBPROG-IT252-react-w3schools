import { useCallback, useMemo, useState, useTransition } from "react";
import PageBadge from "../components/PageBadge";
import ProjectCard from "../components/ProjectCard";
import ProjectModal from "../components/ProjectModal";
import withPageTitle from "../hoc/withPageTitle";
import { categories, projects } from "../data/projects";
import empress from "../assets/card-empress.svg";

function Projects() {
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const [isPending, startTransition] = useTransition();

  // useMemo: only re-filter when the chosen category changes.
  const visible = useMemo(
    () => (filter === "all" ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );

  // useTransition marks the filter as non-urgent, so the chip you tapped responds instantly.
  const handleFilter = useCallback((id) => startTransition(() => setFilter(id)), []);
  const handleOpen = useCallback((project) => setSelected(project), []);
  const handleClose = useCallback(() => setSelected(null), []);

  return (
    <>
      <PageBadge art={empress} alt="The Empress card art" eyebrow="III · The Empress" title="Projects" />
      <p className="lead">A few things I've built, planned, or am still writing.</p>

      <div className="chips" role="group" aria-label="Filter projects">
        {categories.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            className={filter === id ? "chip is-on" : "chip"}
            aria-pressed={filter === id}
            onClick={() => handleFilter(id)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid projects-grid" style={{ opacity: isPending ? 0.6 : 1 }}>
        {visible.map((project) => (
          <ProjectCard key={project.id} project={project} onOpen={handleOpen} />
        ))}
      </div>

      <ProjectModal project={selected} onClose={handleClose} />
    </>
  );
}

export default withPageTitle(Projects, "Projects");
