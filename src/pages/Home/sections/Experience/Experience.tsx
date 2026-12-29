import { Link } from "react-router-dom";
import { awardsAndActivities } from "../../../../data/awards";
import { projects } from "../../../../data/projects";
import styles from "./Experience.module.css";

export function Experience() {

  return (
    <section id="experience" className="section">
      <p className="section-label">04 / EXPERIENCE</p>
      <h2>수상 · 대외활동과 프로젝트 경험</h2>

      <div className={styles.subSection}>
        <h3 className={styles.subTitle}>수상 · 대외활동</h3>
        <div className={styles.timeline}>
          {awardsAndActivities.map((entry) => (
            <article className={styles.item} key={entry.id}>
              <time>{entry.date}</time>
              <div>
                <div className={styles.headingRow}>
                  <span
                    className={
                      entry.category === "수상"
                        ? styles.awardTag
                        : styles.activityTag
                    }
                  >
                    {entry.category}
                  </span>
                  <h3>
                    {entry.projectId ? (
                      <Link
                        className={styles.projectLink}
                        to={"/#" + entry.projectId}
                      >
                        {entry.title}
                      </Link>
                    ) : (
                      entry.title
                    )}
                  </h3>
                </div>
                <p className={styles.meta}>
                  {entry.organization}
                  {entry.subtitle && <span>{entry.subtitle}</span>}
                </p>
                <p>{entry.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className={styles.subSection}>
        <h3 className={styles.subTitle}>프로젝트별 참여 기간과 역할</h3>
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
      </div>
    </section>
  );
}
