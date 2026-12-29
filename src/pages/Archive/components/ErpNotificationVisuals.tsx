import styles from "./ErpNotificationVisuals.module.css";

type MetricBar = {
  label: string;
  context: string;
  beforeLabel: string;
  afterLabel: string;
  afterPercent: number;
  delta: string;
};

const metrics: MetricBar[] = [
  {
    label: "DB 연결 획득 시간 (p95)",
    context: "AWS 250명 · 10분 부하 테스트",
    beforeLabel: "31.40ms",
    afterLabel: "1.51ms",
    afterPercent: 4.8,
    delta: "-95.2%",
  },
  {
    label: "알림 목록 API 응답 시간 (p95)",
    context: "AWS 250명 · 10분 부하 테스트",
    beforeLabel: "77.56ms",
    afterLabel: "32.39ms",
    afterPercent: 41.8,
    delta: "-58.2%",
  },
  {
    label: "최대 동시 목록 조회 수 (중앙값)",
    context: "로컬 40명 동시 알림 수신 재현 · DB 커넥션 최대 6개 유지",
    beforeLabel: "40건",
    afterLabel: "8건",
    afterPercent: 20,
    delta: "-80.0%",
  },
];

export function ErpNotificationVisuals() {
  return (
    <section
      className={styles.wrapper}
      aria-label="SSE 분산 전송 흐름 및 전후 성능 비교"
    >
      <div className={styles.header}>
        <p className={styles.eyebrow}>VISUAL SUMMARY</p>
        <h2>SSE 신호 분산 구조와 전후 측정 비교</h2>
      </div>

      <div className={styles.flowGrid}>
        <div className={`${styles.flowCard} ${styles.beforeCard}`}>
          <span className={styles.flowBadge}>분산 전 · Before</span>
          <ol className={styles.flowSteps}>
            <li>입고 알림 1건 저장 (1초 주기 변경 감지)</li>
            <li>본사 직원 <strong>40명에게 동시 SSE 신호</strong> 발송</li>
            <li>40개 화면이 <strong>동시에 목록 API 재조회</strong></li>
            <li className={styles.highlightBad}>
              DB 커넥션(최대 6개) 경합 · 획득 p95 <strong>31.40ms</strong>
            </li>
          </ol>
        </div>

        <div className={`${styles.flowCard} ${styles.afterCard}`}>
          <span className={`${styles.flowBadge} ${styles.afterBadge}`}>
            분산 후 · After
          </span>
          <ol className={styles.flowSteps}>
            <li>입고 알림 1건 저장 (클라이언트 수정 없음)</li>
            <li>
              서버에서 <strong>4명씩 10ms 간격 · 총 10개 그룹</strong>으로 SSE 분산 예약 (최대 +90ms)
            </li>
            <li>최대 동시 조회 중앙값 <strong>40건 → 8건</strong>으로 완화</li>
            <li className={styles.highlightGood}>
              커넥션 6개 유지 · 획득 p95 <strong>1.51ms</strong> / API{" "}
              <strong>-58.2%</strong>
            </li>
          </ol>
        </div>
      </div>

      <div className={styles.chart}>
        {metrics.map((metric) => (
          <div className={styles.metricRow} key={metric.label}>
            <div className={styles.metricHead}>
              <div>
                <strong>{metric.label}</strong>
                <span className={styles.metricContext}>{metric.context}</span>
              </div>
              <span className={styles.deltaBadge}>{metric.delta}</span>
            </div>

            <div className={styles.barGroup}>
              <div className={styles.barLine}>
                <span className={styles.barTag}>분산 전</span>
                <div className={styles.track}>
                  <div className={styles.barBefore} style={{ width: "100%" }} />
                </div>
                <span className={styles.barValue}>{metric.beforeLabel}</span>
              </div>
              <div className={styles.barLine}>
                <span className={styles.barTag}>분산 후</span>
                <div className={styles.track}>
                  <div
                    className={styles.barAfter}
                    style={{ width: `${Math.max(metric.afterPercent, 4)}%` }}
                  />
                </div>
                <span className={`${styles.barValue} ${styles.afterValue}`}>
                  {metric.afterLabel}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
