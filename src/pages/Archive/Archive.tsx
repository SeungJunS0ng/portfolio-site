import { Link, useSearchParams } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { useArchivePosts } from "../../hooks/useArchivePosts";
import { mergeArchivePosts } from "../../data/archive";
import { useUpdateArchivePostStatus } from "../../hooks/useUpdateArchivePostStatus";
import styles from "./Archive.module.css";
import { ArchiveCard } from "./components/ArchiveCard/ArchiveCard";
import type { ArchiveStatus } from "../../types";
import { AdminPasswordModal } from "./components/AdminPasswordModal/AdminPasswordModal";

export function Archive() {
  const [params, setParams] = useSearchParams();
  const filter = params.get("status");
  const status = filter === "resolved" || filter === "unresolved" ? filter : null;
  const {
    data,
    isPending,
    refetch,
    isError,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useArchivePosts(status);
  const updateStatus = useUpdateArchivePostStatus();
  const loadMoreRef = useRef<HTMLDivElement>(null);
  const [statusTarget, setStatusTarget] = useState<{
    id: string;
    status: ArchiveStatus;
  } | null>(null);

  function handleFilterClick(nextStatus: ArchiveStatus) {
    const next = new URLSearchParams(params);
    if (nextStatus === status) next.delete("status");
    else next.set("status", nextStatus);
    setParams(next, { preventScrollReset: true });
  }

  function handleStatusToggle(postId: string, currentStatus: ArchiveStatus) {
    setStatusTarget({ id: postId, status: currentStatus });
  }

  const posts = mergeArchivePosts(data?.pages.flatMap((page) => page.posts) ?? [], status);

  useEffect(() => {
    const target = loadMoreRef.current;
    if (!target || !hasNextPage || isFetchingNextPage) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) fetchNextPage();
      },
      { rootMargin: "240px" },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  return (
    <main className={`${styles.page} page-enter`}>
      <section className={styles.content}>
        <p className="section-label">06 / ARCHIVE</p>
        <div className={styles.titleRow}>
          <h1>개발 기록</h1>
        </div>

        <div
          className={styles.filters}
          role="group"
          aria-label="해결 상태 필터"
        >
          <button
            type="button"
            className={`${styles.filterButton} ${status === "resolved" ? styles.selected : ""}`}
            aria-pressed={status === "resolved"}
            onClick={() => handleFilterClick("resolved")}
          >
            해결완료
          </button>
          <button
            type="button"
            className={`${styles.filterButton} ${status === "unresolved" ? styles.selected : ""}`}
            aria-pressed={status === "unresolved"}
            onClick={() => handleFilterClick("unresolved")}
          >
            미해결
          </button>
        </div>

        {isPending && (
          <div className={styles.skeletonList} role="status">
            <span className={styles.srOnly}>글을 불러오는 중입니다.</span>
            <div className={styles.skeletonCard} aria-hidden="true" />
            <div className={styles.skeletonCard} aria-hidden="true" />
          </div>
        )}

        {isError && (
          <p role="alert">
            글 목록을 불러오지 못했습니다. <button type="button" onClick={() => void refetch()}>다시 불러오기</button>
          </p>
        )}

        {updateStatus.isError && (
          <p role="alert">상태를 변경하지 못했습니다. 다시 시도해주세요.</p>
        )}

        {!isPending && !isError && (
          <>
            {posts.length === 0 ? (
              <p>
                {status === null
                  ? "등록된 글이 없습니다."
                  : "선택한 상태의 글이 없습니다."}
              </p>
            ) : (
              <>
                <ul className={styles.list}>
                  {posts.map((post) => (
                    <li key={post.id}>
                      <ArchiveCard
                        post={post}
                        isStatusUpdating={updateStatus.isPending}
                        onStatusToggle={handleStatusToggle}
                      />
                    </li>
                  ))}
                </ul>
                {hasNextPage && (
                  <div ref={loadMoreRef} className={styles.loadMoreIndicator} role="status">
                    {isFetchingNextPage ? "글을 더 불러오는 중입니다." : ""}
                  </div>
                )}
              </>
            )}
          </>
        )}

        {statusTarget && (
          <AdminPasswordModal
            title={statusTarget.status === "resolved" ? "미해결로 변경할까요?" : "해결완료로 처리할까요?"}
            description={statusTarget.status === "resolved" ? "언제든 다시 해결완료로 변경할 수 있습니다." : "언제든 다시 미해결로 변경할 수 있습니다."}
            confirmLabel="저장"
            isPending={updateStatus.isPending}
            onClose={() => setStatusTarget(null)}
            onConfirm={() => {
              const password = window.prompt("관리자 비밀번호를 입력하세요.");
              if (!password) return;

              updateStatus.mutate(
                {
                  id: statusTarget.id,
                  status: statusTarget.status === "resolved" ? "unresolved" : "resolved",
                  password,
                },
                { onSuccess: () => setStatusTarget(null) },
              );
            }}
          />
        )}
        <footer className={styles.archiveFooter}>
          <Link to="/">홈으로 돌아가기</Link>
          <Link to="/archive/new" state={{ backTo: "/archive" }}>새 글 작성</Link>
        </footer>
      </section>
    </main>
  );
}
