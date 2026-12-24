export function archivePreview(excerpt: string): string {
  // 목록에는 본문 첫 150자만 오므로 다음 소제목이나 잘린 문장이 섞일 수 있다.
  const firstParagraph = excerpt.trim().split(/\r?\n\s*\r?\n|\r?\n(?=#{1,6}(?:\s|$))/)[0];
  const text = firstParagraph
    .replace(/^#{1,6}\s+/, "")
    .replace(/!?\[([^\]]+)\]\([^)]*(?:\)|$)/g, "$1")
    .replace(/\*\*|__|~~|`+/g, "")
    .replace(/\s+/g, " ")
    .trim();

  const complete = text.match(/^.*[.!?。！？](?=\s|$)/u)?.[0];
  return complete || text;
}
