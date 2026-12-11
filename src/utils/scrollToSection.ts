export function sectionScrollOffset() {
  return (document.querySelector("header")?.offsetHeight ?? 0) + 8;
}

export function scrollToSection(id: string, behavior: ScrollBehavior) {
  const target = document.getElementById(id);
  if (!target) return;

  const top = target.getBoundingClientRect().top + window.scrollY - sectionScrollOffset();

  window.scrollTo({ top: Math.max(0, top), behavior });
}
