// A project page, after supermimic.github.io: pill nav with a section menu, a short bold
// claim, one-line subtitle, stat line and main button, then media (if any), stat cards,
// labelled story sections, specs, code and links.
import Link from 'next/link';
import SEO from '../../lib/seo';
import Nav from '../../components/Nav';
import Footer from '../../components/Footer';
import Media from '../../components/Media';
import Steps from '../../components/Steps';
import Figures from '../../components/Figures';
import CodeBlock from '../../components/CodeBlock';
import { ArrowRight, ArrowUpRight } from '../../components/Icons';
import { projects, getProject } from '../../data/projects';

function Figure({ figure }) {
  if (figure.type === 'steps') {
    return (
      <div className="wrap story-fig">
        <Steps steps={figure.steps} />
      </div>
    );
  }
  return (
    <figure className="wrap-mid story-fig">
      <Media item={figure} className="contain" />
      {figure.caption ? <figcaption>{figure.caption}</figcaption> : null}
    </figure>
  );
}

export default function ProjectPage({ slug }) {
  const p = getProject(slug);
  const index = projects.findIndex((x) => x.slug === slug);
  const next = projects[(index + 1) % projects.length];
  // Alternate section backgrounds. The stat cards sit on the band, so the next section starts on paper.
  let tone = p.figures ? 0 : 1;
  const band = () => (tone++ % 2 ? ' band' : '');

  const menu = [
    ...(p.figures ? [{ href: '#numbers', label: 'By the numbers' }] : []),
    ...p.sections.map((s) => ({ href: `#${s.id}`, label: s.label })),
    { href: '#specs', label: 'Specs' },
    ...(p.links || p.install ? [{ href: '#links', label: p.install ? 'Code and links' : 'Links' }] : []),
  ];

  return (
    <>
      <SEO
        title={p.name}
        description={`${p.headline} ${p.sub}`}
        path={`/projects/${p.slug}`}
        image={p.hero?.poster || p.card?.poster || '/og.png'}
        type="article"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: p.name,
          description: p.summary,
          author: { '@type': 'Person', name: 'Blaine Oania' },
          ...(p.year ? { dateCreated: p.year } : {}),
        }}
      />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Nav title={p.name} titleHref="/projects" back menu={menu} actions={p.cta ? [{ label: p.cta.label, href: p.cta.href, solid: true, hideSm: true }] : []} />

      <main id="main">
        <section className={`p-hero${p.hero ? '' : ' p-band'}`} id="top">
          <div className="wrap">
            <p className="label">
              {p.name} · {p.context}
              {p.year ? ` · ${p.year}` : ''}
            </p>
            <h1 className="p-title">{p.headline}</h1>
            <p className="p-sub">{p.sub}</p>
            <p className="p-stats">
              {p.stats.map((s, i) => [
                i ? <span key={`d${i}`} aria-hidden="true"> · </span> : null,
                <span key={s} className="st">
                  {s}
                </span>,
              ])}
            </p>
            {p.cta ? (
              <a className="btn" href={p.cta.href}>
                {p.cta.label} <ArrowUpRight />
              </a>
            ) : null}
          </div>
          {p.hero ? (
            <div className="wrap-mid p-stage">
              <Media item={p.hero} eager />
            </div>
          ) : null}
        </section>

        {p.figures ? (
          <section className="sec-sm band" id="numbers" aria-labelledby="numbers-h">
            <div className="wrap">
              <h2 id="numbers-h" className="label">
                By the numbers
              </h2>
              <Figures figures={p.figures} />
            </div>
          </section>
        ) : null}

        {p.sections.map((s) => (
          <section key={s.id} id={s.id} className={`sec${band()}`} aria-labelledby={`${s.id}-h`}>
            <div className="wrap-copy story-head">
              <p className="label">{s.label}</p>
              <h2 id={`${s.id}-h`} className="h-claim">
                {s.title}
              </h2>
              <p className="lede">{s.text}</p>
            </div>
            {s.figure ? <Figure figure={s.figure} /> : null}
          </section>
        ))}

        <section className={`sec${band()}`} id="specs" aria-labelledby="specs-h">
          <div className="wrap-copy">
            <div className="story-head">
              <p className="label">Specs</p>
              <h2 id="specs-h" className="h-claim">
                What it’s made of.
              </h2>
            </div>
            <table className="specs">
              <tbody>
                {p.specs.map(([k, v]) => (
                  <tr key={k}>
                    <th scope="row">{k}</th>
                    <td>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {p.links || p.install ? (
        <section className={`sec${band()}`} id="links" aria-labelledby="links-h">
          <div className="wrap-copy center">
            <p className="label">Links</p>
            <h2 id="links-h" className="h-claim">
              Go deeper.
            </h2>
            <div className="links-row">
              {(p.links || []).map((l, i) => (
                <a key={l.href} href={l.href} className={`btn${i ? ' out' : ''}`}>
                  {l.label} <ArrowUpRight />
                </a>
              ))}
            </div>
            {p.install ? <CodeBlock title="Run it" lines={p.install} /> : null}
          </div>
        </section>
        ) : null}

        <section className="sec-sm dark" aria-label="Next project">
          <div className="wrap">
            <Link href={`/projects/${next.slug}`} className="next">
              <p className="label">Next project</p>
              <p className="h-claim">
                {next.name} <ArrowRight />
              </p>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export async function getStaticPaths() {
  return { paths: projects.map((p) => ({ params: { slug: p.slug } })), fallback: false };
}

export async function getStaticProps({ params }) {
  return { props: { slug: params.slug } };
}
