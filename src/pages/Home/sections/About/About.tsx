import { Link } from "react-router-dom";
import styles from "./About.module.css";

export function About() {
  return (
    <section id="about" className={styles.section}>
      <div>
        <p className="section-label">01 / ABOUT</p>
        <h1 className={styles.title}>송승준 · 백엔드 개발자</h1>
        <div className={styles.intro}>
          <p>Spring Boot로 백엔드를 개발하고 차량 앱과 모바일 앱을 연동합니다.</p>
          <p>배포 후에는 부하 테스트와 모니터링으로 병목을 측정하고, 개선 전후 수치를 검증해 개발 기록으로 남깁니다.</p>
        </div>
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
          <dd>현대오토에버 웹&amp;앱 개발 스쿨 4기 수료
            <small>2026.07.06 — 2026.12.28 (1,000H)</small>
          </dd>
        </div>
        <div>
          <dt>수상</dt>
          <dd>현대오토에버 웹&amp;앱 개발 스쿨 4기 우수 프로젝트 표창 2건
            <small>2026.12.29 · 현대오토에버 · 현대엔지비 · 한국전파진흥협회</small>
          </dd>
        </div>
      </dl>
    </section>
  );
}
