// Typographic touches applied at render time so the copy in content.js
// can stay plain: curly apostrophes and en dashes in number ranges.
export function typeset(text) {
  return text
    .replace(/(\w)'(\w)/g, "$1\u2019$2")
    .replace(/(\d)-(\d)/g, "$1\u2013$2");
}
