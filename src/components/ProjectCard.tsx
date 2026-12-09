import { useState } from 'react';

export interface ProjectCardProps {
  number: string;
  title: string;
  description: string;
  category: string;
  status: string;
  technologies: string[];
}

function ProjectCard({
  number,
  title,
  description,
  category,
  status,
  technologies,
}: ProjectCardProps) {
  const [likes, setLikes] = useState(0);

  return (
    <article className="project-card">
      <div className="project-card-top">
        <span className="project-number">{number}</span>
        <span className="project-status">{status}</span>
      </div>

      <div className="project-card-content">
        <p className="project-category">{category}</p>
        <h3>{title}</h3>
        <p className="project-description">{description}</p>
      </div>

      <div className="technology-list" aria-label={`${title} technologies`}>
        {technologies.map((technology) => (
          <span className="technology-tag" key={technology}>{technology}</span>
        ))}
      </div>

      <div style={{ marginTop: '1rem' }}>
        <button
          type="button"
          onClick={() => setLikes((prev) => prev + 1)}
          style={{ cursor: 'pointer', padding: '0.45rem 0.9rem' }}
        >
          ❤️ Like ({likes})
        </button>
      </div>
    </article>
  );
}

export default ProjectCard;