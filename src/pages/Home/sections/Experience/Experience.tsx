import { experience } from "../../../../data/experience";
import styles from "./Experience.module.css";

export function Experience() {

  return (
    <section id="experience" className="section">
      <p className="section-label">04 / EXPERIENCE</p>
      <h2>
        데이터를 흐르게 만들고,
        <br />
        운영 상태까지 확인합니다.
      </h2>
      <div className={styles.timeline}>
        {experience.map((item) => (
          <article className={styles.item} key={`${item.period}-${item.role}`}>
            <time>{item.period}</time>
            <div>
              <h3>{item.role}</h3>
              <p className={styles.company}>
                {item.company}
                {item.isPlaceholder && <span>예시</span>}
              </p>
              <p>{item.description}</p>
              {item.projectId && (
                <a
                  className={styles.projectLink}
                  href={`#${item.projectId}`}
                >
                  프로젝트 보기 ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
