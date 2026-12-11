#!/usr/bin/env node
// Builds prompts/<kind>.md and data/prompts.json from data/trades.json. Run: node scripts/build.mjs (or --check to fail when the
// generated files are out of date). Node 18 or newer, no dependencies.
import { readFileSync, realpathSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = new URL("../", import.meta.url);
const at = (p) => fileURLToPath(new URL(p, root));

/** Words read aloud in English at 150 to 196 words a minute: 15 and 30 seconds. */
export const WORDS = { 15: "37 to 49", 30: "75 to 98" };

const SCRIPTS_REPO = "https://github.com/viewgum/small-business-video-scripts";
const own = (name) => name.replace(/^an? /, "my ");

/** The four prompts for one trade, each a title and the text to paste. */
export function prompts(t) {
  const mine = own(t.name);
  return [
    {
      id: "script",
      title: "A 30-second video script",
      text: [
        `Write a 30-second vertical video script for ${mine}.`,
        "Business: [name] in [town or area].",
        `Who will watch: people near [area] on TikTok, Instagram Reels and YouTube Shorts. ${t.wants}`,
        `What I want them to do: [${t.ask}].`,
        `Topic: [a question customers ask you, such as ${t.topic}].`,
        `Rules: open on the question in the first line, with no greeting and no business name. Plain words. ${WORDS[30]} words. One ask at the end. Leave out: ${t.leaveOut}`,
        "Then give me three other first lines.",
        "Before you answer, count the words and list every claim I should check.",
      ].join("\n"),
    },
    {
      id: "photo",
      title: "A 15-second script from a photo",
      text: [
        `[Attach a photo: ${t.photo}.]`,
        `Write a 15-second vertical video script about this photo for ${mine}.`,
        "Business: [name] in [town or area].",
        `What I want viewers to do: [${t.ask}].`,
        `Rules: the first line names one thing you can see in the photo. Use only what is in the photo and what I tell you: no made-up details, prices or results. ${WORDS[15]} words. Leave out: ${t.leaveOut}`,
        "Then tell me anything in the photo you were unsure about.",
      ].join("\n"),
    },
    {
      id: "posts",
      title: "Post copy for each app",
      text: [
        `Here is the script of a vertical video for ${mine}: [paste the script].`,
        "Write the post copy for each app: a short title for YouTube Shorts, and a caption each for TikTok, Instagram Reels and Facebook Reels, each with three to five hashtags, one of them the town or area.",
        `Keep every claim the script makes and add none. Leave out: ${t.leaveOut}`,
        "Before you answer, check each title and caption against that list.",
      ].join("\n"),
    },
    {
      id: "topics",
      title: "A month of video topics",
      text: [
        `I run ${t.name} in [area]. ${t.wants}`,
        `List 12 questions people ask before they hire or visit ${t.name} like mine, in the words they would use.`,
        "For each one, give a first line for a 30-second video and the one thing to do at the end.",
        "Leave out anything that needs a price, a date or a promise I have not given you.",
      ].join("\n"),
    },
  ];
}

const title = (plural) => `GPT-6.3 prompts for ${plural}`;

/** prompts/<kind>.md for one trade. */
export function renderTrade(t, hasScript) {
  const source = t.leaveOutSource ? ` Lead-safe certification: see [EPA's Renovation, Repair and Painting rules](${t.leaveOutSource}).` : "";
  return [
    `# ${title(t.plural)}`,
    "",
    `Four prompts to paste into GPT-6.3 Astra (or any chat model) for ${t.plural}: a script, a script from a photo, post copy and a month`,
    "of topics. Swap each [bracket] for your own facts and read every line before you post.",
    "",
    `**Who is watching.** ${t.wants}`,
    "",
    `**Leave out.** ${t.leaveOut}${source}`,
    "",
    ...prompts(t).flatMap((p) => [`## ${p.title}`, "", "```text", p.text, "```", ""]),
    "## More",
    "",
    `- Video ideas for ${t.plural}: ${t.page}`,
    ...(hasScript ? [`- A fill-in 30-second script for ${t.name} and a script checker: ${SCRIPTS_REPO}`] : [`- A script checker for local business scripts: ${SCRIPTS_REPO}`]),
    "- How the prompts are built, and what GPT-6.3 Astra does and does not make: [README](../README.md)",
    "",
  ].join("\n");
}

const SCRIPT_KINDS = new Set(["hair-salons", "restaurants", "cafes", "dentists", "realtors", "plumbers", "hvac", "roofers", "landscapers", "auto-repair", "commercial-cleaning", "accountants"]);

/** Every generated file: its path and its text. */
export function render(trades) {
  const files = trades.map((t) => [`prompts/${t.kind}.md`, renderTrade(t, SCRIPT_KINDS.has(t.kind))]);
  const json = trades.map((t) => ({ kind: t.kind, name: t.name, page: t.page, prompts: prompts(t).map(({ id, title: name, text }) => ({ id, title: name, text })) }));
  files.push(["data/prompts.json", `${JSON.stringify(json, null, 2)}\n`]);
  return files;
}

export const readTrades = () => JSON.parse(readFileSync(at("data/trades.json"), "utf8"));

const main = process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url));
if (main) {
  const check = process.argv.includes("--check");
  let stale = 0;
  for (const [path, text] of render(readTrades())) {
    let now = null;
    try {
      now = readFileSync(at(path), "utf8");
    } catch {}
    if (now === text) continue;
    if (check) {
      console.error(`out of date: ${path}`);
      stale += 1;
    } else writeFileSync(at(path), text);
  }
  if (stale) process.exit(1);
}
