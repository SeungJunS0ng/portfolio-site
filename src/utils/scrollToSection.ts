export function sectionScrollOffset() {
  return (document.querySelector("header")?.offsetHeight ?? 0) + 8;
}
