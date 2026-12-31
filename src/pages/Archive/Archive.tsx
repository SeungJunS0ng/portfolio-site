import { Link, useSearchParams } from "react-router-dom";
import { useEffect, useMemo, useRef, useState } from "react";
import { useArchivePosts } from "../../hooks/useArchivePosts";
import { mergeArchivePosts } from "../../data/archive";
import { useUpdateArchivePostStatus } from "../../hooks/useUpdateArchivePostStatus";
import {
  findProjectForArchivePost,
  getArchiveFilterProjects,
} from "../../utils/archiveProject";
import styles from "./Archive.module.css";
import { ArchiveCard } from "./components/ArchiveCard/ArchiveCard";
import type { ArchiveStatus } from "../../types";
import { AdminPasswordModal } from "./components/AdminPasswordModal/AdminPasswordModal";

const filterProjects = getArchiveFilterProjects();

export function Archive() {
  const [params, setParams] = useSearchParams();
  const filter = params.get("status");
  const status = filter === "resolved" || filter === "unresolved" ? filter : null;
  const selectedProjectId = params.get("project");
  const selectedTag = params.get("tag");
  const isAdmin = params.get("admin") === "1";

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

  function updateSearchParam(key: string, value: string | null) {
    const next = new URLSearchParams(params);
    if (!value) next.delete(key);
    else next.set(key, value);
    setParams(next, { preventScrollReset: true });
  }

  function handleFilterClick(nextStatus: ArchiveStatus) {
    updateSearchParam("status", nextStatus === status ? null : nextStatus);
  }

  function handleProjectClick(projectId: string | null) {
    updateSearchParam(
      "project",
      projectId === selectedProjectId ? null : projectId,
    );
  }

  function handleTagClick(tag: string) {
    updateSearchParam("tag", tag === selectedTag ? null : tag);
  }

  function handleResetFilters() {
    const next = new URLSearchParams();
    if (isAdmin) next.set("admin", "1");
    setParams(next, { preventScrollReset: true });
  }

  function handleStatusToggle(postId: string, currentStatus: ArchiveStatus) {
    setStatusTarget({ id: postId, status: currentStatus });
  }

  const mergedPosts = useMemo(
    () => mergeArchivePosts(data?.pages.flatMap((page) => page.posts) ?? [], status),
    [data, status],
  );

  const filteredPosts = useMemo(() => {
    return mergedPosts.filter((post) => {
      if (selectedProjectId) {
        const matched = findProjectForArchivePost(post);
        if (matched?.id !== selectedProjectId) return false;
      }
      if (selectedTag) {
        const hasTag = post.tags.some(
          (t) => t.toLowerCase() === selectedTag.toLowerCase(),
        );
        if (!hasTag) return false;
      }
      return true;
    });
  }, [mergedPosts, selectedProjectId, selectedTag]);

  const hasClientFilter = Boolean(selectedProjectId || selectedTag);

  useEffect(() => {
    if (hasClientFilter && hasNextPage && !isFetchingNextPage && !isPending) {
      void fetchNextPage();
    }
  }, [hasClientFilter, hasNextPage, isFetchingNextPage, isPending, fetchNextPage]);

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
        <p className={styles.subtitle}>
          배포 이후 발생한 성능 병목, 데이터 정합성, 외부 시스템 예외를 가설·실험·수치로 검증한 백엔드 엔지니어링 기록입니다.
        </p>

        <div className={styles.filterPanel}>
          <div
            className={styles.filters}
            role="group"
            aria-label="프로젝트 필터"
          >
            <button
              type="button"
              className={`${styles.filterButton} ${!selectedProjectId ? styles.selected : ""}`}
              aria-pressed={!selectedProjectId}
              onClick={() => handleProjectClick(null)}
            >
              전체
            </button>
            {filterProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                className={`${styles.filterButton} ${selectedProjectId === project.id ? styles.selected : ""}`}
                aria-pressed={selectedProjectId === project.id}
                onClick={() => handleProjectClick(project.id)}
              >
                <img src={project.icon} alt="" width="16" height="16" />
                {project.title}
              </button>
            ))}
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
            {selectedTag && (
              <button
                type="button"
                className={`${styles.filterButton} ${styles.selected} ${styles.tagChip}`}
                onClick={() => updateSearchParam("tag", null)}
                aria-label={`${selectedTag} 태그 필터 해제`}
              >
                #{selectedTag} <span aria-hidden="true">×</span>
              </button>
            )}
          </div>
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
            {filteredPosts.length === 0 ? (
              <div className={styles.emptyState}>
                <p>
                  {hasClientFilter || status !== null
                    ? "선택한 조건에 맞는 글이 없습니다."
                    : "등록된 글이 없습니다."}
                </p>
                {(hasClientFilter || status !== null) && (
                  <button
                    type="button"
                    className={styles.resetButton}
                    onClick={handleResetFilters}
                  >
                    필터 초기화
                  </button>
                )}
              </div>
            ) : (
              <>
                <ul className={styles.list}>
                  {filteredPosts.map((post) => (
                    <li key={post.id}>
                      <ArchiveCard
                        post={post}
                        project={findProjectForArchivePost(post)}
                        activeTag={selectedTag}
                        isAdmin={isAdmin}
                        isStatusUpdating={updateStatus.isPending}
                        onStatusToggle={handleStatusToggle}
                        onTagClick={handleTagClick}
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
          {isAdmin && (
            <Link to="/archive/new" state={{ backTo: "/archive?admin=1" }}>새 글 작성</Link>
          )}
        </footer>
      </section>
    </main>
  );
}
