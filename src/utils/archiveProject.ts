import { projects } from "../data/projects";
import type { Project } from "../types";

const PROJECT_KEYWORDS: Record<string, string[]> = {
  "hyundai-parts-erp": ["현대파츠", "erp", "입고 알림", "주문 승인"],
  majung: ["마중", "majung", "내비", "픽업", "pleos"],
  fleaflea: ["플리플리", "fleaflea", "장터", "마켓", "채팅"],
  "monitoring-dashboard": ["모니터링", "대시보드", "mcp", "secs/gem"],
  "battery-insight": ["battery insight", "배터리", "soh"],
};

type ArchiveLike = {
  id: string;
  title: string;
  tags: string[];
};

export function findProjectForArchivePost(post: ArchiveLike): Project | null {
  const archivePath = `/archive/${post.id}`;

  for (const project of projects) {
    const hasExactLink = project.linkGroups?.some((group) =>
      group.links.some((link) => link.url === archivePath),
    );
    if (hasExactLink) {
      return project;
    }
  }

  const haystack = `${post.title} ${post.tags.join(" ")}`.toLowerCase();
  for (const project of projects) {
    const keywords = PROJECT_KEYWORDS[project.id] ?? [project.title.toLowerCase()];
    if (keywords.some((kw) => haystack.includes(kw))) {
      return project;
    }
  }

  return null;
}

export function getArchiveFilterProjects(): Project[] {
  return projects.filter((project) =>
    project.linkGroups?.some((group) =>
      group.links.some((link) => link.url.startsWith("/archive/")),
    ),
  );
}
