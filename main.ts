import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const candidates = [
  process.env.MAKEFUN_BOT_DIR,
  here,
  process.cwd(),
].filter(Boolean);

let raw = null;
for (const dir of candidates) {
  const path = join(dir, "POSTS.json");
  if (existsSync(path)) {
    raw = readFileSync(path, "utf8");
    break;
  }
}
if (raw === null) {
  throw new Error("POSTS.json not found next to main.ts");
}

const data = JSON.parse(raw);
const posts = data.posts;
if (!Array.isArray(posts) || posts.length === 0 || posts.length > 4) {
  throw new Error("POSTS.json must list between 1 and 4 posts");
}

const pattern = /^https:\/\/(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/\d+$/;
const seen = new Set();
for (const post of posts) {
  if (typeof post !== "string" || !pattern.test(post)) {
    throw new Error(`Not an X post link: ${post}`);
  }
  if (seen.has(post)) {
    throw new Error(`Duplicate post link: ${post}`);
  }
  seen.add(post);
  console.log(post);
}

const summary = `Marine Photon KQMYQ: ${posts.length} post(s) ready`;
console.log(summary);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outputDir) {
  try {
    mkdirSync(outputDir, { recursive: true });
    writeFileSync(join(outputDir, "posts.txt"), posts.join("\n") + "\n");
    writeFileSync(
      join(outputDir, "result.json"),
      JSON.stringify({ title: "Marine Photon KQMYQ", posts }, null, 2) + "\n",
    );
  } catch {
    console.log("Output directory not writable; links printed above.");
  }
}
