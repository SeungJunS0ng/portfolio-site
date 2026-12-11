import { Link } from "react-router-dom";
import type { NavigationItem } from "../../../types";
import styles from "./Navigation.module.css";

type NavigationProps = {
  items: NavigationItem[];
  activeId: string;
  onNavigateIntent?: (id: string) => void;
};

export function Navigation({
  items,
  activeId,
  onNavigateIntent,
}: NavigationProps) {
  return (
    <nav aria-label="주요 메뉴">
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item.id}>
            <Link
              aria-current={activeId === item.id ? (item.id === "archive" ? "page" : "location") : undefined}
              className={activeId === item.id ? styles.active : ""}
              onMouseEnter={() => onNavigateIntent?.(item.id)}
              onFocus={() => onNavigateIntent?.(item.id)}
              to={item.id === "archive" ? "/archive" : "/#" + item.id}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
