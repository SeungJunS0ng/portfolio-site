import { Component, type ReactNode, lazy, Suspense, useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  createBrowserRouter,
  Outlet,
  RouterProvider,
  ScrollRestoration,
  useLocation,
} from "react-router-dom";
import { Header } from "./components/common/Header/Header";
import { navigation } from "./data/navigation";
import { useActiveSection } from "./hooks/useActiveSection";
import { Home } from "./pages/Home/Home";

const homeSectionIds = navigation.filter(({ id }) => id !== "archive").map(({ id }) => id);

const Archive = lazy(() =>
  import("./pages/Archive/Archive").then(({ Archive: Page }) => ({ default: Page })),
);
const ArchiveDetail = lazy(() =>
  import("./pages/Archive/ArchiveDetail").then(({ ArchiveDetail: Page }) => ({ default: Page })),
);
const ArchiveEdit = lazy(() =>
  import("./pages/Archive/ArchiveEdit").then(({ ArchiveEdit: Page }) => ({ default: Page })),
);
const ArchiveWrite = lazy(() =>
  import("./pages/Archive/ArchiveWrite").then(({ ArchiveWrite: Page }) => ({ default: Page })),
);

class RouteErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return <main className="route-loading" role="alert">
        <p>화면을 불러오지 못했습니다.</p>
        <button onClick={() => window.location.reload()}>다시 불러오기</button>
      </main>;
    }
    return this.props.children;
  }
}

function ArchiveLoadingFallback() {
  return (
    <main className="route-loading" role="status">
      <span className="route-loading__label">Archive 화면을 불러오는 중입니다.</span>
      <div className="route-loading__content" aria-hidden="true">
        <div className="route-loading__title" />
        <div className="route-loading__filters" />
        <div className="route-loading__card" />
        <div className="route-loading__card" />
      </div>
    </main>
  );
}

function AppLayout() {
  const location = useLocation();
  const queryClient = useQueryClient();
  const activeSection = useActiveSection(homeSectionIds, location.pathname === "/");

  const prefetchArchive = useCallback((id: string) => {
    if (id !== "archive") return;

    // Navigation has its own error state if this optional prefetch fails.
    void Promise.all([
      import("./pages/Archive/Archive"),
      import("./hooks/useArchivePosts").then(({ archivePostsQueryOptions }) =>
        queryClient.prefetchInfiniteQuery(archivePostsQueryOptions(null))),
    ]).catch(() => {});
  }, [queryClient]);

  return (
    <>
      <Header
        items={navigation}
        activeId={location.pathname.startsWith("/archive") ? "archive" : activeSection}
        onNavigateIntent={prefetchArchive}
      />
      <RouteErrorBoundary key={location.pathname}>
        <Suspense fallback={<ArchiveLoadingFallback />}>
          <Outlet />
        </Suspense>
      </RouteErrorBoundary>
      <ScrollRestoration />
    </>
  );
}

const router = createBrowserRouter([{
  element: <AppLayout />,
  children: [
    { path: "/", element: <Home /> },
    { path: "/archive", element: <Archive /> },
    { path: "/archive/new", element: <ArchiveWrite /> },
    { path: "/archive/:id", element: <ArchiveDetail /> },
    { path: "/archive/:id/edit", element: <ArchiveEdit /> },
  ],
}]);

export default function App() {
  return <RouterProvider router={router} />;
}
