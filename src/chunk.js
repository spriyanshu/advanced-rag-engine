// Fixed-size character chunking with overlap.
// Overlap keeps context that would otherwise be cut at chunk boundaries.
export function chunkText(text, { chunkSize = 500, overlap = 50 } = {}) {
  if (overlap >= chunkSize) throw new Error("overlap must be smaller than chunkSize");

  const clean = text.replace(/\s+/g, " ").trim();
  const chunks = [];
  const step = chunkSize - overlap;

  for (let start = 0; start < clean.length; start += step) {
    chunks.push({
      id: chunks.length,
      start,
      text: clean.slice(start, start + chunkSize),
    });
    if (start + chunkSize >= clean.length) break;
  }

  return chunks;
}
