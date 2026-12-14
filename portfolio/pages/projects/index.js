import SEO from '../../lib/seo';
import Layout from '../../components/Layout';
import ProjectList from '../../components/ProjectList';
import Contact from '../../components/Contact';
import { archive, profile } from '../../data/profile';
import { projects } from '../../data/projects';

export default function Work() {
  return (
    <Layout current="work">
      <SEO title="Work" path="/projects" description="Robotics, perception and autonomy projects by Blaine Oania." />

      <section className="hero g-light" style={{ paddingBottom: 72 }}>
        <div className="wrap">
          <p className="label">Work</p>
          <h1 className="display">
            Projects,
            <b>from sensor to screen.</b>
          </h1>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }} aria-label="Projects">
        <div className="wrap">
          <ProjectList projects={projects} />
        </div>
      </section>

      <section className="sec band" aria-labelledby="archive-h">
        <div className="wrap">
          <div className="headrow">
            <div>
              <p className="label">Archive</p>
              <h2 id="archive-h" className="h2">
                Smaller builds, <b>all on GitHub.</b>
              </h2>
            </div>
            <a href={profile.github} className="lnk">
              github.com/BlaineKTMO
            </a>
          </div>
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Project</th>
                <th scope="col" className="hide-sm">
                  Language
                </th>
              </tr>
            </thead>
            <tbody>
              {archive.map((a) => (
                <tr key={a.repo}>
                  <td className="t-proj">
                    <a className="t-name" href={`${profile.github}/${a.repo}`}>
                      {a.name}
                    </a>
                    <br />
                    {a.text}
                  </td>
                  <td className="t-mono hide-sm">{a.lang}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Contact />
    </Layout>
  );
}
