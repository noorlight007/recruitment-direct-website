// Capitalise the important words of a heading (UK headline style).
// Short joining words stay lower case unless they start the heading.
// Words that already contain capitals (RD1, CSCS, UK, McDonald) are left as written.
const SMALL_WORDS = new Set([
  "a", "an", "and", "as", "at", "but", "by", "for", "from", "in", "into",
  "nor", "of", "on", "or", "per", "the", "to", "via", "vs", "with",
]);

export function titleCase(text: string): string {
  let first = true;
  return text.replace(/[A-Za-z][A-Za-z'’]*/g, (word, offset: number) => {
    const isFirst = first;
    first = false;
    if (/[A-Z]/.test(word)) return word;
    // keep hyphenated/apostrophe tails ("re-use", "don't") natural
    const prev = text[offset - 1];
    if (prev === "-" || prev === "'" || prev === "’") return word;
    const prevNonSpace = text.slice(0, offset).trimEnd().slice(-1);
    const afterColon = prevNonSpace === ":" || prevNonSpace === "—" || prevNonSpace === "|";
    if (!isFirst && !afterColon && SMALL_WORDS.has(word)) return word;
    return word.charAt(0).toUpperCase() + word.slice(1);
  });
}
