import React from "react";
import { featuredProjects } from "../data/profile";

function ProjectCards() {
  return (
    <div className="project-grid">
      {featuredProjects.map((project) => (
        <article className="project-card" key={project.id}>
          <p className="project-kicker">{project.subtitle}</p>
          <h3>{project.title}</h3>
          <p className="project-role">{project.role}</p>
          <p>{project.description}</p>
          <div className="badge-row">
            {project.technologies.map((tech) => (
              <span className="tech-badge" key={tech}>
                {tech}
              </span>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}

export default ProjectCards;
