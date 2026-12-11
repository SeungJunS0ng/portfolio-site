import { useEffect, useState } from "react";

export function useActiveSection(sectionIds: string[], enabled: boolean) {
  const [activeSection, setActiveSection] = useState(sectionIds[0] ?? "");

  useEffect(() => {
    if (!enabled) return;

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section) => section !== null);

    const updateActiveSection = () => {
      const activationLine = window.innerHeight * 0.35;
      const atBottom = window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      // A short final section can reach the end of the page before crossing the activation line.
      const currentSection = atBottom
        ? sections.at(-1)
        : sections.findLast((section) => section.getBoundingClientRect().top <= activationLine);

      setActiveSection((currentSection ?? sections[0])?.id ?? "");
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [sectionIds, enabled]);

  return activeSection;
}
