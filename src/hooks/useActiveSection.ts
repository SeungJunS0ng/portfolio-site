import { useEffect, useState } from "react";

import { sectionScrollOffset } from "../utils/scrollToSection";

export function useActiveSection(sectionIds: string[], enabled: boolean) {
  const [activeSection, setActiveSection] = useState(sectionIds[0] ?? "");

  useEffect(() => {
    if (!enabled) return;

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section) => section !== null);

    const lastSection = sections.at(-1);
    const updateActiveSection = () => {
      const activationLine = sectionScrollOffset() + 1;
      const atBottom = window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      // A short final section can reach the end of the page before crossing the activation line.
      const lastBounds = lastSection?.getBoundingClientRect();
      const lastSectionInView = lastBounds && lastBounds.top >= 0 && lastBounds.bottom <= window.innerHeight;
      const currentSection = atBottom || (window.scrollY > 0 && lastSectionInView)
        ? lastSection
        : sections.findLast((section) => section.getBoundingClientRect().top <= activationLine);

      setActiveSection((currentSection ?? sections[0])?.id ?? "");
    };

    updateActiveSection();
    const observer = new ResizeObserver(updateActiveSection);
    sections.forEach((section) => observer.observe(section));
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [sectionIds, enabled]);

  return activeSection;
}
