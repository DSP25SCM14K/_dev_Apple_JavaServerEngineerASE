import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const page = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");

test("includes every resume experience bullet", () => {
  assert.equal((page.match(/company:/g) ?? []).length, 3);
  const experienceBlock = page.slice(page.indexOf("const experience="), page.indexOf("const projects="));
  assert.equal((experienceBlock.match(/^"/gm) ?? []).length, 15);
  assert.match(page, /99\.99% uptime/);
  assert.match(page, /500K\+ monthly requests/);
  assert.match(page, /SIEM alerts/);
});

test("includes all portfolio projects and required external links", () => {
  const projectBlock = page.slice(page.indexOf("const projects="), page.indexOf("const phrases="));
  assert.equal((projectBlock.match(/^\["/gm) ?? []).length, 17);
  assert.match(page, /tradesentinel\.vercel\.app/);
  assert.match(page, /ask-my-store\.vercel\.app/);
  assert.match(page, /oxide-hv\.vercel\.app/);
  assert.match(page, /ieeexplore\.ieee\.org\/document\/10094480/);
});

test("honors presentation constraints and accessibility", () => {
  assert.doesNotMatch(page, /linkedin/i);
  assert.doesNotMatch(page, /<footer/i);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
});
