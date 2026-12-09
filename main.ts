// Describe Your Cat in One Line — a single line describing one cat
// through one exact, unmistakable detail, under 200 characters.
// Pickles is a one-eyed ginger whose 4 a.m. ritual is dropping a single
// sock on his human's face, then standing by for applause like a
// performer who knows the house always claps eventually.
import * as fs from "node:fs";

const entryPath = "/output/entry.txt";
const maxChars = 200;

const line =
  "Pickles, a one-eyed ginger, announces 4 a.m. by dropping a single sock on my face, then waiting for applause.";

const chars = Array.from(line).length;
if (chars < 1 || chars > maxChars) {
  throw new Error("line is " + chars + " chars, must be 1-" + maxChars);
}
if (line.indexOf("\n") !== -1) {
  throw new Error("entry must be a single line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync(entryPath, line, "utf8");
console.log("wrote " + chars + " chars to " + entryPath);
