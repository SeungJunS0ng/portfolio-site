export const skillGroups = [
  {
    category: "백엔드",
    tools: ["Java", "Spring Boot", "Spring Data JPA", "QueryDSL", "PostgreSQL"],
    usage: "FleaFlea에서 물건을 등록하고 마켓을 조회·수정하는 API를 구현했습니다.",
  },
  {
    category: "실시간 통신",
    tools: ["WebSocket", "Redis Pub/Sub", "MQTT"],
    usage: "채팅 서버 사이에서 메시지를 전달하고, 산업 장비가 보내는 센서 값을 대시보드에 반영했습니다.",
  },
  {
    category: "배포·운영",
    tools: ["Docker Compose", "Jenkins", "Nginx", "AWS EC2", "Amazon RDS", "GCP"],
    usage: "ERP에서는 새 버전을 확인한 뒤 트래픽을 전환하는 배포 환경을 구성했고, FleaFlea 서버는 AWS에서 GCP로 이전했습니다.",
  },
  {
    category: "성능 검증",
    tools: ["k6", "Redis", "PostgreSQL"],
    usage: "여러 사용자가 같은 마켓을 수정하는 상황을 재현해 저장된 값과 응답 시간을 확인했습니다.",
  },
  {
    category: "웹·모바일",
    tools: ["TypeScript", "React", "CSS Modules", "Kotlin", "Jetpack Compose"],
    usage: "React로 이 포트폴리오를 만들고, Kotlin으로 배터리 측정값을 보여주는 Android 화면을 구현했습니다.",
  },
];
