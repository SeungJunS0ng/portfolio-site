import type { Project } from "../types";
import { notificationArticle } from "./archive";
import hyundaiPartsIcon from "../assets/icons/hyundai-parts.png";
import majungIcon from "../assets/icons/majung.svg";
import fleafleaIcon from "../assets/icons/fleaflea.png";
import monitoringIcon from "../assets/icons/monitoring.svg";
import batteryIcon from "../assets/icons/battery-insight.png";
import archiveIcon from "../assets/icons/archive.svg";

export const projects: Project[] = [
  {
    id: "hyundai-parts-erp",
    title: "현대파츠 ERP",
    icon: hyundaiPartsIcon,
    badge: "Backend · Infra",
    award: "우수 프로젝트 표창",
    description: "본사와 지점이 부품 가격과 재고를 확인하고 주문부터 입출고까지 관리하는 자동차 부품 ERP입니다.",
    period: "2026.11 — 2026.12",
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
          { title: "입고 알림을 보냈는데 왜 알림 목록 조회가 느려졌을까?", url: `/archive/${notificationArticle.id}` },
          { title: "알림 목록 응답 시간 개선 전후 비교", url: "https://github.com/Hyundai-Autoever-4th-ERP/infra/wiki/business-load-test-results#알림-개선-후-aws-250명-재검증" },
          { title: "새 버전이 켜졌는데 주문 목록을 열 수 있을까?", url: "/archive/ce678338-4b37-4472-a502-3bd49101a167" },
          { title: "주문 승인을 두 번 보내도 알림은 한 건이어야 한다", url: "/archive/817379d5-e8bd-4693-a490-381a662324a6" },
          { title: "인프라 위키", url: "https://github.com/Hyundai-Autoever-4th-ERP/infra/wiki" },
        ],
      },
    ],
    highlights: [
      "입고 알림을 한 번 보내면 직원 40명의 화면에서 동시에 알림 목록을 다시 불러왔습니다. 조회가 몰리지 않도록 화면 갱신 신호를 4명씩 10ms 간격으로 나눠 보냈습니다.",
      "AWS에서 250명이 동시에 접속했을 때 알림 목록 API 응답 시간(p95)이 77.56ms에서 32.39ms로 58.2% 줄었습니다.",
      "알림 전송에 실패하면 자동으로 다시 보내고, 같은 직원의 알림함에는 한 번만 저장되도록 했습니다.",
    ],
  },
  {
    id: "portfolio-archive",
    title: "웹 포트폴리오 · 기술 블로그 Archive",
    icon: archiveIcon,
    badge: "Frontend · 블로그 플랫폼",
    award: "우수 프로젝트 표창",
    description: "프로젝트 소개와 개발 기록을 한곳에서 볼 수 있는 웹 포트폴리오·기술 블로그입니다. 공식 과제명 ‘블로그 플랫폼 구축 프로젝트’로 팀 앵무포폴단에서 제작했습니다.",
    period: "2026.12",
    experience: "React·TypeScript로 포트폴리오와 개발 기록 아카이브를 구현하고, Supabase(PostgreSQL·Edge Functions)로 글 데이터를 관리했습니다. Vercel에 배포해 운영 중입니다.",
    stack: ["React", "TypeScript", "Supabase", "PostgreSQL", "Vercel"],
    linkGroups: [
      {
        title: "서비스",
        links: [
          { title: "라이브 데모", url: "https://portfolio-site-seungjun1.vercel.app" },
          { title: "아카이브", url: "/archive" },
        ],
      },
      {
        title: "코드",
        links: [
          { title: "GitHub 저장소", url: "https://github.com/SeungJunS0ng/portfolio-site" },
        ],
      },
    ],
    highlights: [
      "프로젝트별 트러블슈팅과 성능 검증 기록을 Archive에 글로 남겨, 포트폴리오 카드에서 관련 기록으로 바로 이동할 수 있게 했습니다.",
      "Supabase PostgreSQL에 아카이브 글을 저장하고 Edge Functions로 조회·관리 기능을 처리했습니다.",
      "현대오토에버 웹&앱 개발 스쿨 4기에서 우수 프로젝트 표창을 받았습니다 (2026.12.29).",
    ],
  },
  {
    id: "majung",
    title: "마중",
    icon: majungIcon,
    badge: "Backend · 차량 앱 · iOS",
    description: "차로 데리러 갈 때, 기다리는 사람은 휴대폰에서 차의 위치와 도착 예정 시간을 보고 운전자는 내비 화면에서 상대가 출발할 준비를 마쳤는지 확인할 수 있습니다.",
    period: "2026.10 — 2026.11",
    experience: "Android Automotive OS 기반 차량 앱과 Spring Boot 백엔드를 개발했습니다. GCP 배포와 데이터베이스 백업·복원 검증을 맡았고, 이후 SwiftUI로 탑승자용 iOS 앱을 만들었습니다.",
    stack: ["Kotlin", "Android Automotive OS", "Spring Boot", "PostgreSQL", "SSE", "SwiftUI", "ActivityKit"],
    linkGroups: [
      {
        title: "서비스",
        links: [{ title: "라이브 데모", url: "https://majung.cloud" }],
      },
      {
        title: "코드와 시연",
        links: [
          { title: "시연 영상", url: "https://github.com/majung-team/majung/blob/main/docs/pickup-demo.md" },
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
      "탑승자가 제안한 장소를 운전자가 수락하면 차량 내비게이션 경로에 반영되도록 했습니다.",
      "Pleos 에뮬레이터에서 내비게이션이 경유지 좌표를 (0, 0)으로 돌려줬습니다. 장소 ID가 일치하는 경유지가 하나일 때만 좌표를 복원하고, 그 외에는 운전자가 다시 선택하도록 했습니다.",
      "차량의 도착 예정 시간과 탑승자의 준비 상태를 실시간으로 동기화했습니다. iPhone 잠금 화면에서도 마지막으로 받은 도착 예정 시간을 볼 수 있습니다.",
    ],
  },
  {
    id: "fleaflea",
    title: "플리플리",
    icon: fleafleaIcon,
    badge: "Backend",
    description: "친구를 링크로 초대해 서로 물건을 사고팔거나 빌려주는 장터입니다.",
    period: "2026.09 — 2026.11",
    experience: "장터와 거래 도감, 상품 댓글 API와 일대일 채팅을 개발했습니다. GCP에서 블루·그린 배포와 데이터베이스 백업·복원을 자동화했습니다.",
    stack: ["Java", "Spring Boot", "JPA", "QueryDSL", "PostgreSQL", "Redis", "WebSocket", "k6", "AWS", "GCP"],
    linkGroups: [
      {
        title: "서비스",
        links: [{ title: "라이브 데모", url: "https://fleaflea.app" }],
      },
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
          { title: "DB 행 잠금 단독과 Redis 병용 비교 (100쌍)", url: "https://github.com/hyundai-autoever-team3/fleaflea-backend/issues/186" },
          { title: "Redis·DB 잠금 도입 전후 비교 (100쌍씩 3회)", url: "https://github.com/hyundai-autoever-team3/fleaflea-backend/pull/169" },
          { title: "플리플리 위키", url: "https://github.com/hyundai-autoever-team3/fleaflea-backend/wiki" },
        ],
      },
    ],
    highlights: [
      "두 사람이 장터 제목과 소개를 동시에 고치면 100쌍 × 3회 테스트에서 회당 92~93건의 수정이 유실됐고, 락 적용 후 0건으로 해결했습니다. 별도 GCP VM 락 비교 실험(일반 조회 대조군 100쌍 중 52쌍 유실)에서는 DB 행 잠금 단독으로도 유실 0건(p95 132.68ms vs Redisson+DB 898.94ms)을 확인했습니다.",
      "구매자와 판매자가 서로 다른 서버에 접속하면 상대방에게 채팅이 도착하지 않았습니다. Redis Pub/Sub으로 서버 간에 새 메시지를 전달해 해결했습니다.",
      "재접속한 채팅 앱이 마지막으로 받은 메시지 ID를 보내면 이후 대화만 불러올 수 있도록 조회 API를 만들었습니다.",
    ],
  },
  {
    id: "monitoring-dashboard",
    title: "산업 장비 통합 모니터링 대시보드",
    icon: monitoringIcon,
    badge: "Backend",
    description: "여러 산업 장비의 작동 상태와 센서 측정값을 한 화면에서 확인하는 서비스입니다.",
    period: "2026.03 — 2026.06",
    experience: "장비와 센서를 등록하고 측정값을 수집하는 서버를 개발해 배포했습니다. 장비 검색과 최신 상태 조회 API를 만들고 위젯에 장비와 센서를 연결하는 구조를 정리했습니다.",
    stack: ["Java", "Spring Boot", "JPA", "PostgreSQL", "Redis", "MQTT", "WebSocket", "MCP"],
    linkGroups: [
      {
        title: "코드",
        links: [
          { title: "백엔드 저장소", url: "https://github.com/SeungJunS0ng/DashBoard" },
          { title: "MCP 서버", url: "https://github.com/SeungJunS0ng/DashBoard/tree/main/mcp-server" },
          { title: "팀 저장소", url: "https://github.com/jaewoongyoo/2026_Capstone_Team1" },
        ],
      },
    ],
    highlights: [
      "등록되지 않은 장비 이름으로 MQTT 메시지가 오면 장비와 센서를 자동 등록해 첫 측정값부터 저장했습니다.",
      "화면을 열면 Redis에 저장한 최신 값을 보여주고, 이후 측정값은 WebSocket으로 전달했습니다.",
      "팀에서 연동한 MCP 서버를 통해 채팅으로 장비와 센서를 조회하고 대시보드 위젯을 추가하거나 수정할 수 있습니다.",
    ],
  },
  {
    id: "battery-insight",
    title: "Battery Insight",
    icon: batteryIcon,
    badge: "Android",
    description: "기기에서 측정한 데이터로 배터리의 건강 상태를 확인하는 앱입니다.",
    period: "2026.03 — 2026.06",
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
