import { Link } from "react-router-dom";
import type { Project } from "../../../../types";
import styles from "./Projects.module.css";

type ProjectCardProps = { project: Project; index: number };

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <article id={project.id} className={styles.card}>
      <div className={styles.number}>0{index + 1}</div>
      <div>
        <h3>
          <span className={styles.title}>
            <img src={project.icon} alt="" width="28" height="28" />
            {project.title}
          </span>
          {project.badge && (
            <span className={styles.badge}>{project.badge}</span>
          )}
          {project.award && (
            <span className={styles.awardBadge}>{project.award}</span>
          )}
        </h3>
        <p>{project.description}</p>
        <ul className={styles.highlights}>
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
        <ul className={styles.stack}>
          {project.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        {project.linkGroups?.map((group) => (
          <section className={styles.linkGroup} key={group.title}>
            <h4>{group.title}</h4>
            <ul>
              {group.links.map(({ title, url }) => (
                <li key={url}>
                  {url.startsWith("/") ? (
                    <Link to={url} state={{ backTo: "/" }}>{title}</Link>
                  ) : (
                    <a href={url} target="_blank" rel="noreferrer">{title} ↗</a>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
        <ul className={styles.links}>
          {project.link && <li>
            <a href={project.link} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          </li>}
          {project.demo && (
            <li>
              <a href={project.demo} target="_blank" rel="noreferrer">
                서비스 ↗
              </a>
            </li>
          )}
        </ul>
      </div>
    </article>
  );
}
