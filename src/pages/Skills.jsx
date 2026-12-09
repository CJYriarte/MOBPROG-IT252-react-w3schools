import PageBadge from "../components/PageBadge";
import SkillBar from "../components/SkillBar";
import withPageTitle from "../hoc/withPageTitle";
import { skillGroups, softSkills } from "../data/skills";
import magician from "../assets/card-magician.svg";

function Skills() {
  return (
    <>
      <PageBadge art={magician} alt="The Magician card art" eyebrow="I · The Magician" title="Skills" />
      <p className="lead">
        What I can do, grouped by the hat I'm wearing at the time. Bars show how comfortable I am, not how perfect I
        am.
      </p>

      <div className="two-col">
        {skillGroups.map((group) => (
          <section className="skill-group" key={group.title}>
            <h2>{group.title}</h2>
            {group.skills.map((skill) => (
              <SkillBar key={skill.name} {...skill} />
            ))}
          </section>
        ))}

        <section className="skill-group">
          <h2>Soft Skills</h2>
          {softSkills.map((skill) => (
            <span className="tag" key={skill}>
              {skill}
            </span>
          ))}
        </section>
      </div>
    </>
  );
}

export default withPageTitle(Skills, "Skills");
