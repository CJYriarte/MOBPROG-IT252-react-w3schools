import { Link } from "react-router-dom";
import StatusBadge from "../components/StatusBadge";
import withPageTitle from "../hoc/withPageTitle";
import { profile } from "../data/profile";
import avatar from "../assets/avatar.jpg";

function Profile() {
  return (
    <>
      <div className="hero">
        <img className="avatar" src={avatar} alt="Photo of Sage" />
        <div>
          <p className="eyebrow">0 · The Fool · Student, Writer, Developer</p>
          <h1>
            Hi, I'm <em>{profile.legalName}!</em>
          </h1>
          <p className="tagline">{profile.tagline}</p>
          <StatusBadge school={profile.school} />
          <p>{profile.bio}</p>
          <Link className="btn solid" to="/skills">
            See my skills
          </Link>
          <Link className="btn" to="/contact">
            Say hello
          </Link>
        </div>
      </div>

      <section>
        <h2>The short version</h2>
        <div className="grid">
          {profile.facts.map((fact) => (
            <div className="card" key={fact.title}>
              <h3>{fact.title}</h3>
              <p>{fact.main}</p>
              <p className="muted">{fact.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>The plot twist</h2>
        <p className="lead">{profile.twist}</p>
        <blockquote className="pull-quote">{profile.longGame}</blockquote>
      </section>
    </>
  );
}

export default withPageTitle(Profile, "Profile");
