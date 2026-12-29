export type Certification = {
  name: string;
  organization: string;
  acquiredAt: string;
  isPlaceholder?: boolean;
};

export type AwardActivity = {
  id: string;
  category: "수상" | "대외활동";
  title: string;
  subtitle?: string;
  organization: string;
  date: string;
  description: string;
  projectId?: string;
};

type ProjectLink = { title: string; url: string };

export type Project = {
  id: string;
  title: string;
  icon: string;
  badge?: string;
  award?: string;
  description: string;
  period: string;
  experience: string;
  stack: string[];
  link?: string;
  demo?: string;
  linkGroups?: { title: string; links: ProjectLink[] }[];
  highlights: string[];
};

export type NavigationItem = {
  id: string;
  label: string;
};

export type ArchiveStatus = "resolved" | "unresolved";

export type ArchivePost = {
  id: string;
  title: string;
  content: string;
  code_language: string;
  code: string;
  tags: string[];
  status: ArchiveStatus;
  created_at: string;
  updated_at?: string;
  comment_count?: number;
};

export type ArchivePostSummary = Pick<
  ArchivePost,
  "id" | "title" | "tags" | "status" | "created_at"
> & {
  excerpt: string;
  comment_count: number;
};

export type ArchivePostsPage = {
  posts: ArchivePostSummary[];
  hasNextPage: boolean;
};

export type ArchiveComment = {
  id: string;
  post_id: string;
  author_name: string;
  content: string;
  code_language: string;
  code: string;
  created_at: string;
  updated_at?: string;
};

export type ArchivePostInput = Pick<
  ArchivePost,
  "title" | "content" | "code_language" | "code" | "tags"
>;
