import { ArchiveBackLink } from "./ArchiveBackLink";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Link, useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useState } from "react";
import { useArchiveAction } from "../../hooks/useArchiveAction";
import { useArchiveComments } from "../../hooks/useArchiveComments";
import { useArchivePost } from "../../hooks/useArchivePost";
import { findFilePost } from "../../data/archive";
import { findProjectForArchivePost } from "../../utils/archiveProject";
import type { ArchiveStatus } from "../../types";
import { AdminPasswordModal } from "./components/AdminPasswordModal/AdminPasswordModal";
import { CommentForm } from "./components/CommentForm/CommentForm";
import { ErpNotificationVisuals } from "./components/ErpNotificationVisuals";
import styles from "./ArchiveDetail.module.css";

type AdminAction = "status" | "delete";

export function ArchiveDetail() {
  const { id = "" } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const fromProject = useLocation().state?.backTo === "/";
  const [params] = useSearchParams();
  const isAdmin = params.get("admin") === "1";
  const { data: post, isPending, isError } = useArchivePost(id);
  const isFilePost = Boolean(findFilePost(id));
  const { data: comments = [], isPending: isCommentsPending } = useArchiveComments(isFilePost ? "" : id);
  const action = useArchiveAction();
  const [adminAction, setAdminAction] = useState<AdminAction | null>(null);
  const relatedProject = post ? findProjectForArchivePost(post) : null;

  const backLink = (
    <ArchiveBackLink className={styles.back} to={fromProject ? "/" : "/archive"}>
      {fromProject ? "프로젝트로 돌아가기" : "목록으로 돌아가기"}
    </ArchiveBackLink>
  );

  function handleAdminAction() {
    if (!post || !adminAction) return;
    const password = window.prompt("관리자 비밀번호를 입력하세요.");
    if (!password) return;
    if (adminAction === "delete") {
      action.mutate({ action: "deletePost", id: post.id, password }, { onSuccess: () => navigate("/archive") });
      return;
    }
    const status: ArchiveStatus = post.status === "resolved" ? "unresolved" : "resolved";
    action.mutate({ action: "updateStatus", id: post.id, status, password }, { onSuccess: () => setAdminAction(null) });
  }

  return (
    <main className={`${styles.page} page-enter`}>
      <section className={styles.content}>
        {backLink}
        {!id ? <p>잘못된 접근입니다.</p> : isPending ? <p>불러오는 중입니다.</p> : isError ? <p role="alert">글을 불러오지 못했습니다.</p> : !post ? <p>존재하지 않거나 삭제된 글입니다.</p> : (
          <>
            <article className={styles.post}>
              <div className={styles.postHeader}>
                <div>
                  <div className={styles.metaRow}>
                    <p className={styles.status}>{post.status === "resolved" ? "해결완료" : "미해결"}</p>
                    {relatedProject && (
                      <Link className={styles.projectPill} to={`/#${relatedProject.id}`}>
                        <img src={relatedProject.icon} alt="" width="14" height="14" />
                        <span>{relatedProject.title}</span>
                      </Link>
                    )}
                  </div>
                  <h1>{post.title}</h1>
                </div>
                {!isFilePost && isAdmin && <div className={styles.actions}>
                  <Link to={`/archive/${post.id}/edit`} state={{ backTo: `/archive/${post.id}?admin=1` }}>수정</Link>
                  <button type="button" onClick={() => setAdminAction("status")}>상태 변경</button>
                  <button type="button" onClick={() => setAdminAction("delete")}>삭제</button>
                </div>}
              </div>
              <div className={styles.markdown}>
                <ReactMarkdown
                  disallowedElements={isFilePost ? undefined : ["img"]}
                  remarkPlugins={[remarkGfm]}
                  components={{
                    a: ({ href, children, title }) => /^https?:\/\//i.test(href ?? "")
                      ? <a href={href} title={title} target="_blank" rel="noopener noreferrer">{children}<span aria-label="새 탭에서 열기"> ↗</span></a>
                      : <a href={href} title={title}>{children}</a>,
                  }}
                >
                  {post.content}
                </ReactMarkdown>
              </div>
              {post.id === "erp-notification-load" && <ErpNotificationVisuals />}
              {post.code && <section className={styles.codeSection}><p>{post.code_language}</p><pre><code>{post.code}</code></pre></section>}
              <footer className={styles.footer}>
                <ul>
                  {post.tags.map((tag) => (
                    <li key={tag}>
                      <Link className={styles.tagLink} to={`/archive?tag=${encodeURIComponent(tag)}`}>
                        #{tag}
                      </Link>
                    </li>
                  ))}
                </ul>
                <time dateTime={post.created_at}>작성일 {new Date(post.created_at).toLocaleDateString("ko-KR", { year: "numeric", month: "2-digit", day: "2-digit", timeZone: "Asia/Seoul" })}</time>
              </footer>
              {relatedProject && (
                <aside className={styles.relatedProject} aria-label="관련 프로젝트">
                  <div className={styles.relatedProjectBody}>
                    <div className={styles.relatedProjectTitle}>
                      <img src={relatedProject.icon} alt="" width="20" height="20" />
                      <strong>{relatedProject.title}</strong>
                      {relatedProject.badge && <span className={styles.relatedBadge}>{relatedProject.badge}</span>}
                      <span className={styles.relatedPeriod}>{relatedProject.period}</span>
                    </div>
                    <p>{relatedProject.description}</p>
                  </div>
                  <Link className={styles.relatedLink} to={`/#${relatedProject.id}`}>
                    프로젝트 보기 <span aria-hidden="true">→</span>
                  </Link>
                </aside>
              )}
              {backLink}
            </article>
            {!isFilePost && <section className={styles.comments}>
              <h2>답변 {comments.length}</h2>
              <CommentForm
                isPending={action.isPending}
                errorMessage={action.isError ? "답변을 저장하지 못했습니다." : undefined}
                onSubmit={(authorName, content, codeLanguage, code, password) => action.mutate({ action: "createComment", postId: post.id, authorName, content, codeLanguage, code, password })}
              />
              {isCommentsPending ? <p>답변을 불러오는 중입니다.</p> : <ul className={styles.commentList}>{comments.map((comment) => <li key={comment.id}><strong>{comment.author_name}</strong><p>{comment.content}</p>{comment.code && <section className={styles.commentCode}><span>{comment.code_language}</span><pre><code>{comment.code}</code></pre></section>}<time dateTime={comment.created_at}>{new Date(comment.created_at).toLocaleDateString("ko-KR", { timeZone: "Asia/Seoul" })}</time></li>)}</ul>}
            </section>}
          </>
        )}
      </section>
      {post && adminAction && <AdminPasswordModal
        title={adminAction === "delete" ? "글을 삭제할까요?" : post.status === "resolved" ? "미해결 처리하시겠습니까?" : "해결완료 처리하시겠습니까?"}
        description={adminAction === "delete" ? "삭제한 글과 답변은 되돌릴 수 없습니다." : post.status === "resolved" ? "언제든 다시 해결완료로 변경할 수 있습니다." : "언제든 다시 미해결로 변경할 수 있습니다."}
        confirmLabel="저장"
        isPending={action.isPending}
        onClose={() => setAdminAction(null)}
        onConfirm={handleAdminAction}
      />}
    </main>
  );
}
