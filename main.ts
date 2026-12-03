import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Kandidat alasan, dari yang paling generik ke yang paling spesifik.
// Yang dipilih harus punya adegan konkret dan pukulan di akhir kalimat.
const candidates: string[] = [
  "Sorry, I was busy and only had time for one letter.",
  "I read all three paragraphs, felt them in my sternum, and planned to process it in the shower for 6 to 8 business days, but that felt too formal to type.",
  "Your three paragraphs deserved a hug, a TED Talk, and a spreadsheet of feelings; I had 4% battery, shampoo in my eyes, and the emotional range of a parking meter, so k was the whole TED Talk.",
  "I read all three paragraphs in the shower, shampoo in my eyes, crying by paragraph two, holding the shampoo bottle like a microphone for a TED Talk I was never going to give, so my soapy elbow typed k.",
];

// Pilihan akhir: adegan shower-nya paling konkret, dan "soapy elbow typed k"
// menjelaskan kenapa balasannya cuma satu huruf.
const entry: string = candidates[3];

if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}
const length = [...entry].length;
if (length < 1 || length > 280) {
  throw new Error(`entry length ${length} is outside 1..280`);
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
console.log(`wrote ${length} chars to ${outPath}`);
