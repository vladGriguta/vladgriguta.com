// Keyword search (BM25) for the demo in the article about diacritics. Both columns use the same
// formula. The only difference is what counts as the same word: `plain` compares letters as they
// are, `folded` compares them after the marks are removed.
export const fold = (text) => text.normalize('NFD').replace(/\p{M}/gu, '');
export const WORD = /[\p{L}\p{N}]+/gu;
export const plain = (word) => word.toLowerCase();
export const folded = (word) => fold(word.toLowerCase());

export function buildSearch(docs, form, k1 = 1.5, b = 0.75) {
  const counts = docs.map((d) => {
    const c = new Map();
    for (const w of `${d.t} ${d.x}`.match(WORD)) c.set(form(w), (c.get(form(w)) || 0) + 1);
    return c;
  });
  const sizes = counts.map((c) => [...c.values()].reduce((a, n) => a + n, 0));
  const mean = sizes.reduce((a, n) => a + n, 0) / sizes.length;
  const inDocs = new Map();
  for (const c of counts) for (const w of c.keys()) inDocs.set(w, (inDocs.get(w) || 0) + 1);
  const weight = (w) => Math.log((docs.length - inDocs.get(w) + 0.5) / (inDocs.get(w) + 0.5) + 1);

  return (question) => {
    const words = [...new Set((question.match(WORD) || []).map(form))];
    const known = words.filter((w) => inDocs.has(w));
    let best = null;
    counts.forEach((c, i) => {
      let score = 0;
      for (const w of known) {
        const n = c.get(w);
        if (n) score += weight(w) * n * (k1 + 1) / (n + k1 * (1 - b + b * sizes[i] / mean));
      }
      if (score > 0 && (!best || score > best.score)) best = { doc: docs[i], score };
    });
    return { doc: best && best.doc, known: new Set(known) };
  };
}

/** What one column shows, as HTML. Used at build time for the first question and in the browser after it.
 *  Words from the question contain only letters and digits (see WORD), so nothing typed can add markup. */
export function resultHtml(question, form, search, t, expected) {
  const { doc, known } = search(question);
  const words = (question.match(WORD) || []).map((w) => (known.has(form(w)) ? `<b>${w}</b>` : `<s>${w}</s>`)).join(' ');
  if (!doc) return `<p class="words">${words}</p><p class="none">${t.none}</p>${expected ? `<p class="verdict no">${t.wrong}</p>` : ''}`;
  const marked = (text) => text.replace(WORD, (w) => (known.has(form(w)) ? `<mark>${w}</mark>` : w));
  const verdict = expected ? `<p class="verdict ${doc.t === expected ? 'yes' : 'no'}">${doc.t === expected ? t.right : t.wrong}</p>` : '';
  return `<p class="words">${words}</p><h4>${marked(doc.t)}${t.gloss ? ` <span>${doc.en}</span>` : ''}</h4><p>${marked(doc.x)}</p>${t.gloss ? `<p class="gloss">${doc.enx}</p>` : ''}${verdict}`;
}
