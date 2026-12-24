import type { ArchivePostSummary, ArchiveStatus } from "../../types";

export const notificationArticle: ArchivePostSummary = {
  id: "erp-notification-load",
  title: "현대파츠 ERP · 입고 알림을 보냈는데 왜 알림 목록 조회가 느려졌을까?",
  excerpt: "창고에서 입고 처리를 한 번 했는데, 본사 직원 40명의 화면에서 알림 목록을 거의 동시에 다시 불러왔습니다. 처음에는 알림 40건을 한꺼번에 저장하느라 데이터베이스 연결이 부족해졌다고 생각했습니다.",
  tags: ["현대파츠 ERP", "실시간 알림", "SSE", "부하 테스트"],
  status: "resolved",
  created_at: "2026-12-24T10:29:00+09:00",
  comment_count: 0,
};

const filePosts = [
  {
    summary: notificationArticle,
    load: () => import("./erp-notification-load.md?raw"),
  },
];

export function findFilePost(id: string) {
  return filePosts.find(({ summary }) => summary.id === id);
}

export function mergeArchivePosts(posts: ArchivePostSummary[], status: ArchiveStatus | null) {
  // 파일로 관리하는 글은 Supabase의 페이지 크기와 다음 페이지 계산에 포함하지 않는다.
  const merged = [...posts];
  for (const { summary } of filePosts) {
    if (status && status !== summary.status) continue;
    if (posts.some((post) => post.title === summary.title)) continue;
    const published = Date.parse(summary.created_at);
    const index = merged.findIndex((post) => Date.parse(post.created_at) < published);
    merged.splice(index < 0 ? merged.length : index, 0, summary);
  }
  return merged;
}
