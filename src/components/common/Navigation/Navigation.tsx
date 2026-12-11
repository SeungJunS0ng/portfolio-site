import type { NavigationItem } from "../../../types";
import styles from "./Navigation.module.css";

type NavigationProps = {
  items: NavigationItem[];
  activeId: string;
  onNavigate: (id: string) => void;
  onNavigateIntent?: (id: string) => void;
};

export function Navigation({
  items,
  activeId,
  onNavigate,
  onNavigateIntent,
}: NavigationProps) {
  return (
    <nav aria-label="주요 메뉴">
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item.id}>
            <button
              aria-current={activeId === item.id ? (item.id === "archive" ? "page" : "location") : undefined}
              className={activeId === item.id ? styles.active : ""}
              onMouseEnter={() => onNavigateIntent?.(item.id)}
              onFocus={() => onNavigateIntent?.(item.id)}
              onClick={() => onNavigate(item.id)}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
