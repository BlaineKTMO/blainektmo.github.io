import Link from 'next/link';
import SEO from '../lib/seo';
import Layout from '../components/Layout';
import Contact from '../components/Contact';
import Steps from '../components/Steps';
import { education, hackathons, leadership, now, profile, stack, talks } from '../data/profile';

export default function About() {
  return (
    <Layout current="about">
      <SEO
        title="About"
        path="/about"
        description="Blaine Oania: robotics engineer and senior consultant at Inspire11. B.S. in Computer Science from Wayne State University, M.S. in Robotics & AI expected May 2027. Open to new roles."
      />

      <section className="hero g-light">
        <div className="wrap">
          <p className="label">About</p>
          <h1 className="display">
            Software for robots
            <b>that have to work.</b>
          </h1>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }} aria-label="Bio">
        <div className="wrap bio">
          <p className="lede">
            I’m a robotics engineer in {profile.location.split(',')[0]}, working on perception, autonomy and
            teleoperation.
          </p>
          <div>
            <p>I joined Inspire11 as a senior consultant in November 2026.</p>
            <p>
              I have a B.S. in Computer Science from Wayne State University, and I finish my M.S. in Robotics & AI there
              in May 2027. I work with
              Wayne State Robotics and with the CARES Lab, where I research AI for surgical assistance on the da Vinci
              robot.
            </p>
            <p>
              I’m open to new roles in robotics and AI. If you’re hiring, building something with robots, or want to compare notes,{' '}
              <Link href="#contact">get in touch</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="sec navy" aria-labelledby="exp-h">
        <div className="wrap">
          <div className="headrow">
            <div>
              <p className="label">Experience</p>
              <h2 id="exp-h" className="h2">
                Where I <b>work.</b>
              </h2>
            </div>
          </div>
          <div className="now-grid">
            {now.map((n) => (
              <article key={n.org}>
                <p className="role">{n.kicker}</p>
                <h3>{n.href ? <a href={n.href}>{n.org}</a> : n.org}</h3>
                {n.text ? <p>{n.text}</p> : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="edu-h">
        <div className="wrap">
          <div className="headrow">
            <div>
              <p className="label">Education</p>
              <h2 id="edu-h" className="h2">
                Wayne State, <b>twice.</b>
              </h2>
            </div>
          </div>
          <table className="table">
            <tbody>
              {education.map((e) => (
                <tr key={e.degree}>
                  <td className="t-proj">
                    <span className="t-name">{e.degree}</span>
                    <br />
                    {e.school}
                    {e.when ? ` · ${e.when}` : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="sec band" aria-labelledby="lead-h">
        <div className="wrap">
          <div className="headrow">
            <div>
              <p className="label">Leadership</p>
              <h2 id="lead-h" className="h2">
                Teaching others <b>to build.</b>
              </h2>
            </div>
          </div>
          <Steps steps={leadership.map((l) => ({ name: l.role, text: l.org }))} />
        </div>
      </section>

      <section className="sec" aria-labelledby="talk-h">
        <div className="wrap">
          <div className="headrow">
            <div>
              <p className="label">Talks and pitches</p>
              <h2 id="talk-h" className="h2">
                On <b>stage.</b>
              </h2>
            </div>
          </div>
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Year</th>
                <th scope="col">Event</th>
                <th scope="col">Role</th>
              </tr>
            </thead>
            <tbody>
              {talks.map((t) => (
                <tr key={t.event}>
                  <td>{t.year}</td>
                  <td>
                    <span className="t-name">{t.event}</span>
                    {t.host ? (
                      <>
                        <br />
                        <span className="hide-sm">{t.host}</span>
                      </>
                    ) : null}
                  </td>
                  <td>{t.what}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="sec band" aria-labelledby="hack-h">
        <div className="wrap">
          <div className="headrow">
            <div>
              <p className="label">Hackathons</p>
              <h2 id="hack-h" className="h2">
                Weekends, <b>well spent.</b>
              </h2>
            </div>
          </div>
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Year</th>
                <th scope="col">Event</th>
                <th scope="col">Project</th>
              </tr>
            </thead>
            <tbody>
              {hackathons.map((h) => (
                <tr key={h.event}>
                  <td>{h.year}</td>
                  <td>
                    <span className="t-name">{h.event}</span>
                    <br />
                    <span className="hide-sm">{h.host}</span>
                  </td>
                  <td>
                    {h.slug ? <Link href={`/projects/${h.slug}`}>{h.project}</Link> : h.project}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="sec" aria-labelledby="stack-h">
        <div className="wrap">
          <div className="headrow">
            <div>
              <p className="label">Tools</p>
              <h2 id="stack-h" className="h2">
                What I <b>reach for.</b>
              </h2>
            </div>
          </div>
          <div className="stack-grid">
            {stack.map((g) => (
              <div key={g.group}>
                <h3>{g.group}</h3>
                <ul>
                  {g.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Contact />
    </Layout>
  );
}
