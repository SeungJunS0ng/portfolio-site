import styles from "./ArchiveCard.module.css";
import type { ArchivePostSummary, ArchiveStatus, Project } from "../../../../types";
import { Link } from "react-router-dom";
import { archivePreview } from "../../../../utils/archivePreview";
import { findFilePost } from "../../../../data/archive";

type ArchiveCardProps = {
  post: ArchivePostSummary;
  project?: Project | null;
  activeTag?: string | null;
  isAdmin?: boolean;
  isStatusUpdating: boolean;
  onStatusToggle: (postId: string, status: ArchiveStatus) => void;
  onTagClick?: (tag: string) => void;
};

export function ArchiveCard({
  post,
  project,
  activeTag,
  isAdmin = false,
  isStatusUpdating,
  onStatusToggle,
  onTagClick,
}: ArchiveCardProps) {
  const isResolved = post.status === "resolved";
  const isFilePost = Boolean(findFilePost(post.id));
  const statusClass = `${styles.statusButton} ${isResolved ? styles.resolved : ""}`;
  const statusLabel = (
    <>
      <span className={styles.statusIcon} aria-hidden="true">✓</span>
      <span>{isResolved ? "해결완료" : "미해결"}</span>
    </>
  );
  const createdAt = new Date(post.created_at).toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "Asia/Seoul",
  });

  return (
    <article className={styles.card}>
      <div className={styles.body}>
        <div className={styles.header}>
          {project && (
            <Link className={styles.projectPill} to={`/#${project.id}`}>
              <img src={project.icon} alt="" width="14" height="14" />
              <span>{project.title}</span>
            </Link>
          )}
          <h2 className={styles.title}>
            <Link to={`/archive/${post.id}`} state={{ backTo: "/archive" }}>{post.title}</Link>
          </h2>
          {!isFilePost && <p className={styles.commentCount}>답변 {post.comment_count ?? 0}</p>}
        </div>

        <p className={styles.preview}>
          {archivePreview(post.excerpt)}{" "}
          <Link className={styles.moreLink} to={`/archive/${post.id}`} state={{ backTo: "/archive" }}>
            더보기
          </Link>
        </p>

        <div className={styles.footer}>
          <ul className={styles.tags}>
            {post.tags.map((tag) => {
              const isSelected = activeTag?.toLowerCase() === tag.toLowerCase();
              return (
                <li key={tag}>
                  {onTagClick ? (
                    <button
                      type="button"
                      className={`${styles.tagButton} ${isSelected ? styles.tagSelected : ""}`}
                      onClick={() => onTagClick(tag)}
                    >
                      #{tag}
                    </button>
                  ) : (
                    <span>#{tag}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      {isFilePost || !isAdmin ? (
        <span className={statusClass}>{statusLabel}</span>
      ) : (
        <button
          type="button"
          className={statusClass}
          aria-label={`${isResolved ? "미해결" : "해결완료"} 상태로 변경`}
          disabled={isStatusUpdating}
          onClick={() => onStatusToggle(post.id, post.status)}
        >
          {statusLabel}
        </button>
      )}
      <time className={styles.createdAt} dateTime={post.created_at}>
        작성일 {createdAt}
      </time>
    </article>
  );
}
