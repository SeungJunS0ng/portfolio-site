import type { Project } from "../types";

export const projects: Project[] = [
  {
    id: "hyundai-parts-erp",
    title: "현대파츠 ERP",
    badge: "Backend · Infra",
    description: "자동차 부품을 취급하는 본사와 지점이 부품 가격, 재고, 구매·판매 내역을 함께 관리하는 업무 시스템입니다. 인증·부품·재고·구매·판매·알림을 각각 개발하고 배포할 수 있는 여섯 서비스로 나눈 구조(MSA)입니다.",
    period: "2026. 11 — 현재",
    experience: "부품 관리와 직원 알림을 개발하고, 팀 공용 개발 서버와 서비스별 자동 배포를 담당했습니다.",
    stack: ["Java", "Spring Boot", "PostgreSQL", "Jenkins", "Docker Compose", "AWS EC2"],
    linkGroups: [
      {
        title: "코드",
        links: [
          { title: "인프라", url: "https://github.com/Hyundai-Autoever-4th-ERP/infra" },
          { title: "부품 관리", url: "https://github.com/Hyundai-Autoever-4th-ERP/erp-item" },
          { title: "직원 알림", url: "https://github.com/Hyundai-Autoever-4th-ERP/erp-notification" },
        ],
      },
      {
        title: "개발 기록",
        links: [
          { title: "새 버전이 켜졌는데 주문 목록을 열 수 있을까?", url: "/archive/ce678338-4b37-4472-a502-3bd49101a167" },
          { title: "주문 승인을 두 번 보내도 알림은 한 건이어야 한다", url: "/archive/817379d5-e8bd-4693-a490-381a662324a6" },
          { title: "인프라 위키", url: "https://github.com/Hyundai-Autoever-4th-ERP/infra/wiki" },
        ],
      },
    ],
    highlights: [
      "팀원이 같은 주소로 계속 작업할 수 있도록 기존 버전을 켜 둔 채 새 버전에서 실제 API를 시험하고, 통과한 서비스만 교체하는 배포 절차를 구성했습니다.",
      "같은 업무 알림을 여러 번 전송해도 직원의 알림함에는 한 건만 남도록 했습니다.",
    ],
  },
  {
    id: "fleaflea",
    title: "플리플리",
    badge: "Backend",
    description: "팔거나 빌려줄 물건을 올리고, 링크로 친구를 초대해 작은 장터를 여는 서비스입니다.",
    period: "2026. 09 — 2026. 11",
    experience: "상품 등록과 장터 관리, 구매자와 판매자 사이의 1:1 채팅을 담당했습니다.",
    stack: ["Java", "Spring Boot", "JPA", "QueryDSL", "PostgreSQL", "Redis", "WebSocket", "k6", "AWS", "GCP"],
    linkGroups: [
      {
        title: "코드",
        links: [
          { title: "백엔드 저장소", url: "https://github.com/hyundai-autoever-team3/fleaflea-backend" },
        ],
      },
      {
        title: "개발 기록",
        links: [
          { title: "채팅을 저장했는데 상대 화면에는 왜 안 떴을까?", url: "/archive/5e957833-7514-4952-aacc-70db9ea5996d" },
          { title: "제목과 소개를 함께 고쳤는데 제목만 남은 이유", url: "/archive/aff57d10-02b1-4179-b482-0f1cb2472b41" },
          { title: "플리플리 위키", url: "https://github.com/hyundai-autoever-team3/fleaflea-backend/wiki" },
        ],
      },
    ],
    highlights: [
      "두 사람이 장터 제목과 소개를 동시에 고쳐도 두 변경이 모두 남도록 수정 순서를 조정했습니다.",
      "서로 다른 서버에 접속한 사람끼리도 채팅 메시지를 주고받도록 연결했습니다.",
    ],
  },
  {
    id: "monitoring-dashboard",
    title: "산업 장비 통합 모니터링 대시보드",
    badge: "Backend",
    description: "여러 장비의 작동 상태와 센서 측정값을 한 화면에서 확인하는 서비스입니다.",
    period: "2026. 03 — 2026. 06",
    experience: "장비와 센서를 등록하는 기능을 만들고, 측정값을 수집·저장하는 서버를 개발해 배포했습니다.",
    stack: ["Java", "Spring Boot", "JPA", "PostgreSQL", "Redis", "MQTT"],
    link: "https://github.com/SeungJunS0ng/DashBoard/tree/develop",
    highlights: [
      "장비 정보는 최신 값으로 갱신하고, 센서 측정값은 시간에 따른 변화를 볼 수 있도록 계속 쌓았습니다.",
      "화면을 열면 최근 측정값을 먼저 보여주고, 새 측정값이 들어오면 화면을 갱신했습니다.",
    ],
  },
  {
    id: "battery-insight",
    title: "Battery Insight",
    badge: "Android",
    description: "배터리 상태를 진단하고 결과를 확인하는 앱입니다.",
    period: "2026. 03 — 2026. 06",
    experience: "배터리 측정값을 서버에 보내고 진단 결과를 받아 보여주는 안드로이드 앱을 개발했습니다.",
    stack: ["Kotlin", "Jetpack Compose", "Room", "WorkManager", "AWS IoT MQTT"],
    highlights: [
      "진단 결과가 앱에 도착하지 않으면 서버에 다시 요청하도록 했습니다.",
      "앱을 화면에 띄우지 않았을 때 데이터 수집이 중단되는 문제를 해결했습니다.",
    ],
  },
];
