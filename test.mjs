// Tests for the trades data, the generated prompts and the README. Run: node test.mjs (Node 18 or newer, no dependencies).
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";

import { prompts, readTrades, render, WORDS } from "./scripts/build.mjs";

const here = (p) => fileURLToPath(new URL(p, import.meta.url));
const trades = readTrades();
const readme = readFileSync(here("./README.md"), "utf8");
let passed = 0;
const test = (name, fn) => {
  fn();
  passed += 1;
  console.log(`ok - ${name}`);
};

test("every generated file is in step with data/trades.json", () => {
  for (const [path, text] of render(trades)) assert.equal(readFileSync(here(`./${path}`), "utf8"), text, `${path}: run node scripts/build.mjs`);
});

test("thirteen trades, each with every field, a ViewGum ideas page and a README row", () => {
  assert.equal(trades.length, 13);
  assert.equal(new Set(trades.map((t) => t.kind)).size, trades.length);
  for (const t of trades) {
    for (const k of ["kind", "name", "plural", "wants", "leaveOut", "page", "topic", "photo", "ask"]) assert.ok(typeof t[k] === "string" && t[k].trim().length > 0, `${t.kind} ${k}`);
    assert.match(t.name, /^an? /, `${t.kind} name takes an article`);
    assert.equal(t.page, `https://viewgum.com/for/${t.kind}`);
    assert.ok(readme.includes(`(prompts/${t.kind}.md)`) && readme.includes(`(${t.page})`), `README row for ${t.kind}`);
  }
});

test("every prompt names the audience or the ask, keeps the trade's leave-out line, and ends on a check or a limit", () => {
  for (const t of trades) {
    const [script, photo, posts, topics] = prompts(t);
    assert.match(script.text, /Who will watch: /);
    assert.ok(script.text.includes(`[${t.ask}]`) && photo.text.includes(`[${t.ask}]`), t.kind);
    assert.ok(script.text.includes(`${WORDS[30]} words`) && photo.text.includes(`${WORDS[15]} words`), t.kind);
    for (const p of [script, photo, posts]) assert.ok(p.text.includes(`Leave out: ${t.leaveOut}`), `${t.kind} ${p.id}`);
    assert.match(script.text.split("\n").at(-1), /^Before you answer, count the words/);
    assert.match(posts.text.split("\n").at(-1), /^Before you answer, check/);
    assert.match(photo.text, /^\[Attach a photo: /);
    assert.match(topics.text, /Leave out anything that needs a price, a date or a promise/);
  }
});

test("no long dashes, no unclosed brackets and no exclamation marks in anything a reader sees", () => {
  const texts = [readme, ...render(trades).filter(([path]) => path.endsWith(".md")).map(([, text]) => text), ...prompts(trades[0]).map((p) => p.text)];
  for (const text of texts) {
    assert.doesNotMatch(text, /[\u2013\u2014]/);
    assert.doesNotMatch(text.replace(/```[\s\S]*?```/g, ""), /!(?!\[)/);
    for (const line of text.split("\n")) assert.equal((line.match(/\[/g) ?? []).length, (line.match(/\]/g) ?? []).length, line);
  }
});

console.log(`\n${passed} passed`);
