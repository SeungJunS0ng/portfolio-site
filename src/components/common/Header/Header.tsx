import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import type { NavigationItem } from "../../../types";
import { Navigation } from "../Navigation/Navigation";
import styles from "./Header.module.css";

type HeaderProps = {
  items: NavigationItem[];
  activeId: string;
  onNavigateIntent?: (id: string) => void;
};

export function Header({
  items,
  activeId,
  onNavigateIntent,
}: HeaderProps) {
  const header = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const element = header.current;
    if (!element) return;
    const update = () => document.documentElement.style.setProperty("--header-height", element.offsetHeight + "px");
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <header ref={header} className={styles.header}>
      <Link className={styles.logo} to="/">
        <img src="/favicon.svg" alt="" className={styles.logoIcon} />
        Portfolio<span>.</span>
      </Link>
      <Navigation
        items={items}
        activeId={activeId}
        onNavigateIntent={onNavigateIntent}
      />
    </header>
  );
}
