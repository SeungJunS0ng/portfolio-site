import type { Project } from "../types";
import hyundaiPartsIcon from "../assets/icons/hyundai-parts.png";
import majungIcon from "../assets/icons/majung.svg";
import fleafleaIcon from "../assets/icons/fleaflea.png";
import monitoringIcon from "../assets/icons/monitoring.svg";
import batteryIcon from "../assets/icons/battery-insight.png";

export const projects: Project[] = [
  {
    id: "hyundai-parts-erp",
    title: "현대파츠 ERP",
    icon: hyundaiPartsIcon,
    badge: "Backend · Infra",
    description: "본사와 지점이 부품 가격과 재고를 확인하고 주문부터 입출고까지 관리하는 자동차 부품 ERP입니다.",
    period: "2026. 11 — 현재",
    experience: "5인 팀에서 부품 관리와 직원 알림 서비스를 개발했습니다. AWS에 공용 개발 환경을 구축하고 Jenkins로 6개 서비스의 블루·그린 배포와 롤백 절차를 통일했습니다.",
    stack: ["Java", "Spring Boot", "PostgreSQL", "SSE", "Jenkins", "AWS EC2", "k6"],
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
          { title: "알림 목록 응답 시간 개선 전후 비교", url: "https://github.com/Hyundai-Autoever-4th-ERP/infra/wiki/business-load-test-results#알림-개선-후-aws-250명-재검증" },
          { title: "새 버전이 켜졌는데 주문 목록을 열 수 있을까?", url: "/archive/ce678338-4b37-4472-a502-3bd49101a167" },
          { title: "주문 승인을 두 번 보내도 알림은 한 건이어야 한다", url: "/archive/817379d5-e8bd-4693-a490-381a662324a6" },
          { title: "인프라 위키", url: "https://github.com/Hyundai-Autoever-4th-ERP/infra/wiki" },
        ],
      },
    ],
    highlights: [
      "입고 알림 직후 직원 40명의 목록 조회가 몰렸습니다. 알림 저장 후 SSE 신호를 4명씩 10ms 간격으로 나눠 보냈습니다.",
      "AWS 250명 부하 테스트에서 알림 목록 API의 응답 시간(p95)이 77.56ms에서 32.39ms로 58.2% 줄었습니다.",
      "Outbox로 발송을 재시도하고, 직원별로 중복 알림을 걸러냈습니다.",
    ],
  },
  {
    id: "majung",
    title: "마중",
    icon: majungIcon,
    badge: "Backend · 차량 앱 · iOS",
    description: "차로 데리러 갈 때, 기다리는 사람은 휴대폰에서 차의 위치와 도착 예정 시간을 보고 운전자는 내비 화면에서 상대가 출발할 준비를 마쳤는지 확인할 수 있습니다.",
    period: "2026. 10 — 2026. 11",
    experience: "차량 앱에서 내비게이션의 도착 예정 시간을 읽어 탑승자에게 전달하는 서버를 개발했습니다. 이후 SwiftUI로 탑승자용 iOS 앱을 만들었습니다.",
    stack: ["Kotlin", "Android Automotive OS", "Spring Boot", "PostgreSQL", "SSE", "SwiftUI", "ActivityKit"],
    linkGroups: [
      {
        title: "코드",
        links: [
          { title: "차량 앱", url: "https://github.com/majung-team/majung-vehicle-app" },
          { title: "백엔드", url: "https://github.com/majung-team/majung-backend" },
          { title: "탑승자 웹", url: "https://github.com/majung-team/majung-web" },
          { title: "iOS 앱", url: "https://github.com/majung-team/majung-ios" },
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
      "웹과 iOS 앱은 SSE 신호를 받으면 최신 픽업 상태를 다시 조회합니다. iPhone 잠금 화면에서도 도착 예정 시간을 확인할 수 있습니다.",
      "픽업을 마치거나 취소하면 해당 탑승자와의 차량 위치 공유도 끝납니다.",
    ],
  },
  {
    id: "fleaflea",
    title: "플리플리",
    icon: fleafleaIcon,
    badge: "Backend",
    description: "친구를 링크로 초대해 서로 물건을 사고팔거나 빌려주는 장터입니다.",
    period: "2026. 09 — 2026. 11",
    experience: "장터와 거래 도감, 상품 댓글 API와 일대일 채팅을 개발했습니다. GCP에서 블루·그린 배포와 데이터베이스 백업·복원을 자동화했습니다.",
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
          { title: "DB 행 잠금과 Redisson 비교 실험", url: "https://github.com/hyundai-autoever-team3/fleaflea-backend/wiki/DB-락만으로도-변경을-지킬-수-있을까" },
          { title: "플리플리 위키", url: "https://github.com/hyundai-autoever-team3/fleaflea-backend/wiki" },
        ],
      },
    ],
    highlights: [
      "장터 제목과 소개를 동시에 수정하면 100번 중 52번은 한쪽 변경이 사라졌습니다. DB 행 잠금을 적용한 뒤에는 100번 모두 제목과 소개가 함께 저장됐습니다.",
      "구매자와 판매자가 서로 다른 서버에 연결돼 있어도 메시지가 상대방에게 전달되도록 했습니다.",
    ],
  },
  {
    id: "monitoring-dashboard",
    title: "산업 장비 통합 모니터링 대시보드",
    icon: monitoringIcon,
    badge: "Backend",
    description: "여러 산업 장비의 작동 상태와 센서 측정값을 한 화면에서 확인하는 서비스입니다.",
    period: "2026. 03 — 2026. 06",
    experience: "장비와 센서를 등록하고 측정값을 수집하는 서버를 개발해 배포했습니다.",
    stack: ["Java", "Spring Boot", "JPA", "PostgreSQL", "Redis", "MQTT", "WebSocket"],
    linkGroups: [
      {
        title: "코드",
        links: [
          { title: "백엔드 저장소", url: "https://github.com/SeungJunS0ng/DashBoard/tree/develop" },
          { title: "팀 저장소", url: "https://github.com/jaewoongyoo/2026_Capstone_Team1" },
        ],
      },
    ],
    highlights: [
      "새 장비의 첫 측정값이 누락되지 않도록 MQTT 메시지를 받으면 장비와 센서를 먼저 등록한 뒤 측정값을 저장했습니다.",
      "화면을 열면 마지막 측정값이 먼저 보이고, 새 값이 들어오면 새로고침 없이 바뀝니다.",
    ],
  },
  {
    id: "battery-insight",
    title: "Battery Insight",
    icon: batteryIcon,
    badge: "Android",
    description: "기기에서 측정한 데이터로 배터리의 건강 상태를 확인하는 앱입니다.",
    period: "2026. 03 — 2026. 06",
    experience: "안드로이드 앱에서 배터리 측정값을 수집해 서버로 보내는 기능과 진단 결과 화면을 개발했습니다.",
    stack: ["Kotlin", "Jetpack Compose", "Room", "WorkManager", "AWS IoT MQTT"],
    linkGroups: [
      {
        title: "코드",
        links: [
          { title: "Android 앱", url: "https://github.com/jaewoongyoo/2026-HSU-CSE_Graduation_Project-BMS/tree/develop/android" },
          { title: "팀 저장소", url: "https://github.com/jaewoongyoo/2026-HSU-CSE_Graduation_Project-BMS" },
        ],
      },
    ],
    highlights: [
      "백그라운드에서 전압·전류·온도를 수집하고, MQTT 연결이나 전송에 실패하면 HTTP로 다시 전송하도록 했습니다.",
      "진단 결과가 바로 도착하지 않으면 앱이 서버에서 다시 조회하도록 했습니다.",
    ],
  },
];
