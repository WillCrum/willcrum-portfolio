// Figma's PDF export sometimes omits characters from the text layer (the slide
// still looks right). Where a line has plainly lost characters compared with
// what can be read from the image, use the recognized line instead.
const squash = (text) => text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

/** Length of the longest common subsequence. */
function common(a, b) {
  let previous = new Array(b.length + 1).fill(0);
  for (const char of a) {
    const next = [0];
    for (let j = 1; j <= b.length; j++) {
      next[j] = char === b[j - 1] ? previous[j - 1] + 1 : Math.max(previous[j], next[j - 1]);
    }
    previous = next;
  }
  return previous[b.length];
}

/**
 * lines: [{ text, box: [left, top, width, height] }] from the PDF, in percent.
 * seen:  [{ text, x, y }] recognized in the image (left edge and vertical
 *        centre, percent). Matching on the left edge matters: a damaged line
 *        measures narrower than it looks.
 */
export function repairText(lines, seen) {
  const used = new Set();
  return lines.map(({ text, box: [left, top, width, height] }) => {
    const have = squash(text);
    // Too little to identify which recognized line it belongs to.
    if (have.length < 3) return text;
    const nearby = seen.filter(
      (s) =>
        !used.has(s) &&
        // Lost leading characters shift the measured start to the right.
        s.x >= left - 6 &&
        s.x <= left + width + 1 &&
        s.y >= top - height / 4 &&
        s.y <= top + height * 1.25,
    );
    // Already readable: the image shows nothing more for this line.
    if (nearby.some((s) => squash(s.text) === have)) return text;

    // Of the recognized lines the PDF text is (almost) a shortened version of,
    // take the closest. A badly damaged line leaves only scraps, so it is
    // allowed a looser match.
    const match = nearby
      .filter((s) => {
        const got = squash(s.text);
        const needed = got.length > have.length * 1.6 ? 0.7 : 0.9;
        return got.length > have.length && common(have, got) >= have.length * needed;
      })
      .sort((a, b) => Math.abs(a.x - left) - Math.abs(b.x - left))[0];
    if (!match) return text;
    used.add(match);
    // Recognition reads the capital I in "UI" as a lowercase L.
    return match.text.replace(/\bUl\b/g, "UI");
  });
}
