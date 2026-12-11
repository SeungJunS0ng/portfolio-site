import type { Project } from "../types";

export const fleaWiki = "https://github.com/hyundai-autoever-team3/fleaflea-backend/wiki";
export const fleaRecords = [
  { title: "두 사람이 동시에 수정하면 무엇이 남을까?", page: "Redis-분산-락-도입과-k6-시나리오-테스트" },
  { title: "수정 순서를 지키는 두 방법 비교", page: "DB-락만으로도-변경을-지킬-수-있을까" },
  { title: "서버 이전과 데이터 복원 기록", page: "AWS에서-GCP로-옮기고-배포까지-정리하기" },
];

export const projects: Project[] = [
  {
    id: "fleaflea",
    title: "플리플리",
    badge: "Backend",
    description: "팔거나 빌려줄 물건을 올리고, 링크로 친구를 초대해 작은 장터를 여는 서비스입니다.",
    period: "2026. 09 — 2026. 11",
    role: "상품 등록·장터 관리·1:1 채팅 개발",
    experience: "친구를 초대해 장터를 열고 상품을 등록하는 기능의 서버를 개발했습니다. 구매자와 판매자가 서로 다른 서버에 연결돼 있어도 1:1 메시지를 주고받을 수 있게 했습니다.",
    stack: ["Java", "Spring Boot", "JPA", "QueryDSL", "PostgreSQL", "Redis", "WebSocket", "k6", "AWS", "GCP"],
    link: "https://github.com/hyundai-autoever-team3/fleaflea-backend",
    records: fleaRecords.map(({ title, page }) => ({ title, url: fleaWiki + "/" + page })),
    highlights: [
      "두 사람이 장터 제목과 소개를 동시에 고쳐도 두 변경이 모두 남도록 수정 순서를 조정했습니다.",
      "서로 다른 서버에 접속한 사람끼리도 채팅 메시지를 주고받도록 연결했습니다.",
    ],
    status: "서버 운영 종료 · 2026년 12월",
  },
  {
    id: "monitoring-dashboard",
    title: "산업 장비 통합 모니터링 대시보드",
    badge: "Backend",
    description: "여러 장비의 작동 상태와 센서 측정값을 한 화면에서 확인하는 서비스입니다.",
    period: "2026. 03 — 2026. 06",
    role: "장비 데이터 수집·저장 및 서버 배포",
    experience: "산업 장비의 센서 측정값을 수집하고 저장하는 서버를 개발해 배포했습니다. 대시보드를 열면 최근 측정값이 먼저 보이고, 새 값이 들어올 때마다 화면이 갱신되도록 했습니다.",
    stack: ["Java", "Spring Boot", "JPA", "PostgreSQL", "Redis", "MQTT"],
    link: "https://github.com/SeungJunS0ng/DashBoard/tree/develop",
    highlights: [
      "장비와 센서를 등록하고 검색하는 기능을 만들었습니다.",
      "장비 정보는 최신 값으로 갱신하고, 센서 측정값은 시간에 따른 변화를 볼 수 있도록 계속 쌓았습니다.",
      "화면을 열면 최근 측정값을 먼저 보여주고, 새 측정값이 들어오면 화면을 갱신했습니다.",
    ],
  },
  {
    id: "battery-insight",
    title: "Battery Insight",
    badge: "Android",
    description: "기기에서 수집한 배터리 데이터를 서버로 보내고, 분석한 배터리 건강 상태를 보여주는 안드로이드 앱입니다.",
    period: "2026. 03 — 2026. 06",
    role: "배터리 측정·전송 및 결과 화면 개발",
    experience: "안드로이드 앱에서 배터리 측정값을 수집해 서버로 보내고 진단 결과를 보여주는 기능을 개발했습니다. 실시간 연결로 결과가 도착하지 않으면 앱이 서버에 다시 요청하도록 했습니다.",
    stack: ["Kotlin", "Jetpack Compose", "Room", "WorkManager", "AWS IoT MQTT"],
    highlights: [
      "안드로이드에서 읽은 배터리 측정값을 서버로 전송했습니다.",
      "실시간 연결로 결과를 받지 못하면 서버에 다시 조회하도록 했습니다.",
      "앱을 화면에 띄우지 않았을 때 데이터 수집이 중단되는 문제를 해결했습니다.",
    ],
  },
];
