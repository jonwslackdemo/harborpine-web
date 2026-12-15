// Site checks with no dependencies: run with `npm test`.
// 1. Every page has a <title>, a meta description and lang="en".
// 2. Every local link, script, stylesheet and image points at a file that exists.
// 3. Every <img> has an alt attribute (alt="" is allowed for decorative images).
// 4. Images in assets/img are under 500 KB.
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join, dirname } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const pages = readdirSync(root).filter((f) => f.endsWith(".html"));
const problems = [];

for (const page of pages) {
  const html = readFileSync(join(root, page), "utf8");
  if (!/<title>[^<]+<\/title>/.test(html)) problems.push(`${page}: missing <title>`);
  if (!/<meta name="description" content="[^"]+">/.test(html)) problems.push(`${page}: missing meta description`);
  if (!/<html lang="en">/.test(html)) problems.push(`${page}: missing lang="en"`);

  for (const [, attr, value] of html.matchAll(/\s(href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:|#)/.test(value)) continue;
    const file = value.split("#")[0].split("?")[0];
    if (file && !existsSync(join(root, dirname(page), file))) {
      problems.push(`${page}: ${attr}="${value}" points at a missing file`);
    }
  }

  for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\balt="/.test(tag)) problems.push(`${page}: <img> without alt: ${tag.slice(0, 80)}`);
  }
}

const imgDir = join(root, "assets/img");
for (const img of readdirSync(imgDir)) {
  const kb = statSync(join(imgDir, img)).size / 1024;
  if (kb > 500) problems.push(`assets/img/${img}: ${kb.toFixed(0)} KB (limit 500 KB)`);
}

// 5. Every menu price is a finite number.
const menuSrc = readFileSync(join(root, "js/menu-data.js"), "utf8");
const menu = new Function("window", menuSrc + "; return window.MENU;")({});
for (const section of menu) {
  for (const item of section.items) {
    if (typeof item.price !== "number" || !Number.isFinite(item.price)) {
      problems.push(`menu-data.js: "${item.name}" price must be a number, got ${JSON.stringify(item.price)}`);
    }
  }
}

if (problems.length) {
  console.error(`✗ ${problems.length} problem(s):\n` + problems.map((p) => "  - " + p).join("\n"));
  process.exit(1);
}
console.log(`✓ ${pages.length} pages checked: links, images, alt text and metadata look good.`);
