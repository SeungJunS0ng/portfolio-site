import { projects } from "../../../../data/projects";
import { ProjectCard } from "./ProjectCard";
import styles from "./Projects.module.css";

export function Projects() {
  return (
    <section id="projects" className="section">
      <p className="section-label">02 / PROJECTS</p>
      <h2>주요 프로젝트</h2>
      <div className={styles.grid}>
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
