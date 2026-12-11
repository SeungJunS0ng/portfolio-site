import { Link } from "react-router-dom";
import styles from "./About.module.css";

export function About() {
  return (
    <section id="about" className={styles.section}>
      <div>
        <p className="section-label">01 / ABOUT</p>
        <h1 className={styles.title}>송승준 · 백엔드 개발자</h1>
        <nav className={styles.links} aria-label="포트폴리오 바로가기">
          <Link to="/#projects">프로젝트 보기 <span aria-hidden="true">↓</span></Link>
          <Link to="/archive">개발 기록 <span aria-hidden="true">→</span></Link>
        </nav>
      </div>
      <dl className={styles.details}>
        <div>
          <dt>학력</dt>
          <dd>한세대학교 · 컴퓨터공학과</dd>
        </div>
        <div>
          <dt>교육</dt>
          <dd>현대오토에버 부트캠프 참여 중
            <small>2026. 07. 06 — 2026. 12. 28</small>
          </dd>
        </div>
      </dl>
    </section>
  );
}
