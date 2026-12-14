// Home: who, what, where, and the work. Built to be read in ten seconds.
import Link from 'next/link';
import SEO from '../lib/seo';
import Layout from '../components/Layout';
import Contact from '../components/Contact';
import ProjectList from '../components/ProjectList';
import { ArrowRight } from '../components/Icons';
import { focus, profile } from '../data/profile';
import { projects } from '../data/projects';

export default function Home() {
  return (
    <Layout>
      <SEO />

      <section className="hero g-light">
        <div className="wrap">
          <p className="label">
            {profile.role} · Senior consultant at Inspire11 · Detroit
          </p>
          <h1 className="display">
            I build robots
            <b>that do useful work.</b>
          </h1>
          <p className="focus">{focus.join(' · ')}</p>
          <p className="lede">
            I’m Blaine Oania, a senior consultant at Inspire11. I build perception and teleoperation for real robots,
            most recently a Unitree G1 humanoid. I finish my M.S. in Robotics & AI at Wayne State in May 2027, and I work
            with the CARES Lab and Wayne State Robotics.
          </p>
          <div className="actions">
            <Link href="/projects" className="btn">
              See the work <ArrowRight />
            </Link>
            <a href={`mailto:${profile.email}`} className="btn out">
              Email me
            </a>
            <a href={profile.github} className="lnk">
              GitHub
            </a>
            <a href={profile.linkedin} className="lnk">
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      <section className="sec band" id="work" aria-labelledby="work-h">
        <div className="wrap">
          <div className="headrow">
            <div>
              <p className="label">Selected work</p>
              <h2 id="work-h" className="h2">
                Robots I’ve built <b>and tested.</b>
              </h2>
            </div>
            <Link href="/projects" className="lnk">
              All projects <ArrowRight />
            </Link>
          </div>
          <ProjectList projects={projects.slice(0, 4)} />
        </div>
      </section>

      <Contact />
    </Layout>
  );
}
