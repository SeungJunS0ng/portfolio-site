import type { Project } from "../types";

export const projects: Project[] = [
  {
    id: "hyundai-parts-erp",
    title: "현대파츠 ERP",
    badge: "Backend · Infra",
    description: "자동차 부품 본사와 지점에서 부품 가격과 재고를 확인하고 구매·판매 내역을 관리하는 시스템입니다. 업무별로 서비스를 나눠 각각 배포할 수 있는 구조(MSA)입니다.",
    period: "2026. 11 — 현재",
    experience: "부품 관리와 직원 알림 기능을 개발했습니다. 팀원들이 각자 맡은 서비스를 배포할 수 있도록 공용 개발 서버와 자동 배포 환경도 구축했습니다.",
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
      "기존 버전이 요청을 받는 동안 새 버전에서 필요한 기능을 시험하고, 검사를 통과해야 새 버전으로 전환하도록 했습니다.",
      "같은 주문 승인 알림이 여러 번 전송돼도 직원 알림함에는 한 건만 남도록 했습니다.",
    ],
  },
  {
    id: "majung",
    title: "마중",
    badge: "Backend · 차량 앱",
    description: "차로 데리러 갈 때, 기다리는 사람은 휴대폰에서 차의 위치와 도착 예정 시간을 보고 운전자는 내비 화면에서 상대가 출발할 준비를 마쳤는지 확인할 수 있습니다.",
    period: "2026. 10 — 2026. 11",
    experience: "차량 앱에 내비게이션을 연결하고, 기다리는 사람의 휴대폰에 차의 위치와 도착 예정 시간을 보내는 서버를 개발했습니다.",
    stack: ["Kotlin", "Android Automotive OS", "Spring Boot", "PostgreSQL"],
    linkGroups: [
      {
        title: "코드",
        links: [
          { title: "차량 앱", url: "https://github.com/majung-team/majung-vehicle-app" },
          { title: "백엔드", url: "https://github.com/majung-team/majung-backend" },
          { title: "탑승자 웹", url: "https://github.com/majung-team/majung-web" },
        ],
      },
      {
        title: "개발 기록",
        links: [
          { title: "내비가 돌려준 좌표가 0일 때 픽업 장소를 지키는 법", url: "/archive/ebe24db5-cfd0-4086-81ee-b415b558ddd8" },
          { title: "백업한 파일로 픽업 서비스를 다시 띄워 보기", url: "/archive/6d2f81a9-0ecf-4a38-908b-708eabd132c7" },
          { title: "마중 위키", url: "https://github.com/majung-team/majung/wiki" },
        ],
      },
    ],
    highlights: [
      "탑승자는 초대 링크를 열어 만날 장소를 제안하고, 운전자가 수락하면 내비 경로에 새 장소가 반영됩니다.",
      "픽업을 마치거나 취소하면 해당 탑승자와의 차량 위치 공유도 끝납니다.",
    ],
  },
  {
    id: "fleaflea",
    title: "플리플리",
    badge: "Backend",
    description: "친구를 링크로 초대해 서로 물건을 사고팔거나 빌려주는 장터입니다.",
    period: "2026. 09 — 2026. 11",
    experience: "상품 등록과 장터 정보 수정을 담당하고, 구매자와 판매자가 일대일로 대화하는 채팅 기능을 개발했습니다.",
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
      "두 사람이 장터 제목과 소개를 동시에 바꿔도 두 내용이 모두 저장되도록 했습니다.",
      "구매자와 판매자가 서로 다른 서버에 연결돼 있어도 메시지가 상대방에게 전달되도록 했습니다.",
    ],
  },
  {
    id: "monitoring-dashboard",
    title: "산업 장비 통합 모니터링 대시보드",
    badge: "Backend",
    description: "여러 산업 장비의 작동 상태와 센서 측정값을 한 화면에서 확인하는 서비스입니다.",
    period: "2026. 03 — 2026. 06",
    experience: "장비와 센서를 등록하고 측정값을 수집하는 서버를 개발해 배포했습니다.",
    stack: ["Java", "Spring Boot", "JPA", "PostgreSQL", "Redis", "MQTT"],
    link: "https://github.com/SeungJunS0ng/DashBoard/tree/develop",
    highlights: [
      "장비별로 현재 상태를 보여주고, 센서 측정값은 이전 값과 비교할 수 있도록 시간순으로 저장했습니다.",
      "화면을 열면 마지막 측정값이 먼저 보이고, 새 값이 들어오면 새로고침 없이 바뀝니다.",
    ],
  },
  {
    id: "battery-insight",
    title: "Battery Insight",
    badge: "Android",
    description: "기기에서 측정한 데이터로 배터리의 건강 상태를 확인하는 앱입니다.",
    period: "2026. 03 — 2026. 06",
    experience: "안드로이드 앱에서 배터리 측정값을 수집해 서버로 보내는 기능과 진단 결과 화면을 개발했습니다.",
    stack: ["Kotlin", "Jetpack Compose", "Room", "WorkManager", "AWS IoT MQTT"],
    highlights: [
      "앱을 화면에 띄워 두지 않아도 측정값을 계속 수집하도록 했습니다.",
      "진단 결과가 바로 도착하지 않으면 앱이 서버에서 다시 조회하도록 했습니다.",
    ],
  },
];
