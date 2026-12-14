import { profile } from '../data/profile';

// Closing band on the beam gradient: the title sits on the dark side, left of the light streak.
export default function Contact() {
  return (
    <section className="sec g-beam contact" id="contact" aria-labelledby="contact-h">
      <div className="wrap">
        <div className="rule-bar" />
        <h2 id="contact-h" className="h2">
          Hiring, building, or just curious?
          <br />
          <b>Let’s talk.</b>
        </h2>
        <div className="actions on-dark">
          <a href={`mailto:${profile.email}`} className="btn">
            {profile.email}
          </a>
          <a href={profile.linkedin} className="btn out">
            LinkedIn
          </a>
          <a href={profile.github} className="btn out">
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
