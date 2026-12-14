import Link from 'next/link';
import SEO from '../lib/seo';
import Layout from '../components/Layout';
import Contact from '../components/Contact';
import Steps from '../components/Steps';
import { hackathons, leadership, now, profile, stack } from '../data/profile';

export default function About() {
  return (
    <Layout current="about">
      <SEO
        title="About"
        path="/about"
        description="Blaine Oania: software research engineer at Ford, robotics graduate student at Wayne State, founder of DexterisAI."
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
            <p>
              By day I’m a software research engineer at Ford, modernizing the software that runs manufacturing. I
              established Ford’s first dedicated manufacturing software engineering team.
            </p>
            <p>
              I’m also a graduate student in Robotics and Intelligent Control at Wayne State, where I research AI for
              surgical assistance on the da Vinci robot at the CARES lab, and I run DexterisAI, where we add AI to the
              robots, arms and cameras teams already own.
            </p>
            <p>
              If you’re hiring, building something with robots, or want to compare notes,{' '}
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
                Three jobs, <b>one thread.</b>
              </h2>
            </div>
          </div>
          <div className="now-grid">
            {now.map((n) => (
              <article key={n.org}>
                <p className="role">{n.role}</p>
                <h3>{n.href ? <a href={n.href}>{n.org}</a> : n.org}</h3>
                <p>{n.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="lead-h">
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
