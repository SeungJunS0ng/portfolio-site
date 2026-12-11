import { skillGroups } from "../../../../data/skills";
import styles from "./Skills.module.css";

export function Skills() {
  return (
    <section id="skills" className="section">
      <p className="section-label">03 / SKILLS</p>
      <h2>프로젝트에서 사용한 기술</h2>
      <div className={styles.grid}>
        {skillGroups.map(({ category, tools, usage }) => (
          <div key={category} className={styles.group}>
            <h3>{category}</h3>
            <div>
              <ul className={styles.tags}>
                {tools.map((tool) => <li key={tool}>{tool}</li>)}
              </ul>
              {usage && <p className={styles.usage}>{usage}</p>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
