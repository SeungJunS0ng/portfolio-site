import { Link } from "react-router-dom";
import { projects } from "../../../../data/projects";
import styles from "./Experience.module.css";

export function Experience() {

  return (
    <section id="experience" className="section">
      <p className="section-label">04 / EXPERIENCE</p>
      <h2>프로젝트별 참여 기간과 역할</h2>
      <div className={styles.timeline}>
        {projects.map((project) => (
          <article className={styles.item} key={project.id}>
            <time>{project.period}</time>
            <div>
              <h3>
                <Link className={styles.projectLink} to={"/#" + project.id}>
                  <img src={project.icon} alt="" width="20" height="20" />
                  {project.title}
                </Link>
              </h3>
              <p>{project.experience}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
