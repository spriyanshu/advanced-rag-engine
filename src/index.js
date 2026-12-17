import { loadPdf } from "./loadPdf.js";
import { chunkText } from "./chunk.js";

const pdfPath = process.argv[2] ?? "data/sample.pdf";

const text = await loadPdf(pdfPath);
console.log(`Loaded ${pdfPath}: ${text.length} characters`);

const chunks = chunkText(text, { chunkSize: 500, overlap: 50 });
console.log(`Created ${chunks.length} chunks\n`);

for (const chunk of chunks.slice(0, 3)) {
  console.log(`--- chunk ${chunk.id} (starts at ${chunk.start}) ---`);
  console.log(chunk.text, "\n");
}
