export function scrollToSection(id: string, behavior: ScrollBehavior) {
  const target = document.getElementById(id);
  if (!target) return;

  const top = target.getBoundingClientRect().top + window.scrollY - (document.querySelector("header")?.offsetHeight ?? 0) - 8;

  window.scrollTo({ top: Math.max(0, top), behavior });
}
