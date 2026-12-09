import PageBadge from "../components/PageBadge";
import ContactForm from "../components/ContactForm";
import withPageTitle from "../hoc/withPageTitle";
import { profile } from "../data/profile";
import star from "../assets/card-star.svg";
import avatar from "../assets/avatar.jpg";

function Contact() {
  return (
    <>
      <PageBadge art={star} alt="The Star card art" eyebrow="XVII · The Star" title="Contact" />
      <p className="lead">Want to contact me or you just have a good book rec: my inbox is open.</p>

      <section>
        <div className="contact-card">
          <img className="avatar" src={avatar} alt="Photo of Sage" />
          <h2>{profile.nickname}</h2>
          <p className="role">{profile.role}</p>

          <ul className="contact-list">
            <li>
              <span className="label">Email</span>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>
              <span className="label">School</span>
              <span>{profile.school}</span>
            </li>
            <li>
              <span className="label">Based in</span>
              <span>{profile.location}</span>
            </li>
          </ul>

          <p className="contact-note">● will try to respond to all emails</p>
        </div>
      </section>

      <section>
        <h2>Or send a message</h2>
        <ContactForm />
      </section>
    </>
  );
}

export default withPageTitle(Contact, "Contact");
