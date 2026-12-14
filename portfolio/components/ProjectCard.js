// A project in a list. With card media it's a wide row (media beside text);
// without, it's a compact text card under a double rule.
import Link from 'next/link';
import Media from './Media';

function Meta({ project }) {
  return (
    <p className="card-meta">
      {project.context}
      {project.year ? ` · ${project.year}` : ''}
    </p>
  );
}

function Tags({ tags }) {
  return (
    <ul className="tags" aria-label="Built with">
      {tags.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

export default function ProjectCard({ project }) {
  const href = `/projects/${project.slug}`;
  if (project.card) {
    return (
      <Link href={href} className="card card-wide">
        <Media item={project.card} />
        <div>
          <Meta project={project} />
          <h3>{project.name}</h3>
          <p>{project.summary}</p>
          <Tags tags={project.tags} />
        </div>
      </Link>
    );
  }
  return (
    <Link href={href} className="card card-text">
      <Meta project={project} />
      <h3>{project.name}</h3>
      <p>{project.summary}</p>
      <Tags tags={project.tags} />
    </Link>
  );
}
