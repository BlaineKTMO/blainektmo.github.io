// Projects with media first, as wide rows; the rest as a grid of text cards.
import ProjectCard from './ProjectCard';

export default function ProjectList({ projects }) {
  const wide = projects.filter((p) => p.card);
  const text = projects.filter((p) => !p.card);
  return (
    <>
      {wide.map((p) => (
        <ProjectCard key={p.slug} project={p} />
      ))}
      {text.length ? (
        <div className="cards">
          {text.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      ) : null}
    </>
  );
}
