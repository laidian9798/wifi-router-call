// The Funniest One-Line Excuse Your Wi-Fi Router Gave for
// Dropping Your Call — entry writer.
//
// The excuse, in the router's own voice:
//
//   Setup:  "Your laptop started downloading the entire season."
//           The router opens like a witness giving evidence, not
//           like a device confessing a fault. Note the scale it
//           chooses: not an episode, not a film, the *entire
//           season* — one greedy download swallowing the whole
//           pipe at once. Anyone who has watched a call freeze
//           while a progress bar gallops in another room already
//           knows this household crime scene.
//
//   Turn:   "I had to choose. I chose."
//           Here the router stops being plumbing and becomes a
//           judge. Bandwidth was finite, two demands arrived,
//           and it performed triage — calmly, deliberately, and
//           not in your favour. The dropped call was not an
//           accident or a weak signal; it was a verdict. The
//           comedy sits in that deadpan moral weight: a plastic
//           box with blinking lights speaking like someone who
//           made a hard decision and would make it again.
//
// The rhythm matters as much as the words. One long evidence
// sentence, then two short ones that shrink as the router's
// conscience does: the obligation ("I had to choose.") and
// then the bare act ("I chose."). Nothing after that — no
// apology, no explanation of which side won, because the
// silence where your call used to be already told you. The
// guards below protect that shape: the season must be named
// before the choosing starts, the choosing must be stated
// before it is done, and the final two words must land last
// with nothing trailing behind them to soften the verdict.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your laptop started downloading the entire season. I had to choose. I chose.";

function fail(reason: string): never {
  throw new Error(`entry line rejected: ${reason}`);
}

function validate(line: string): void {
  // Contest envelope: one line, 1-160 characters, not blank.
  if (line.length < 1 || line.length > 160) {
    fail(`length ${line.length} is outside 1-160`);
  }
  if (line.trim().length === 0) {
    fail("line must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    fail("line must be a single line, with no line breaks");
  }
  if (line !== line.trim()) {
    fail("line must not have leading or trailing whitespace");
  }
  if (/\t| {2,}/.test(line)) {
    fail("line must use single spaces only, no tabs or double spaces");
  }
  // Printable ASCII only, so the line the judge reads is exactly
  // the line validated here — no smart quotes or emoji that
  // could render differently elsewhere.
  if (!/^[\x20-\x7e]+$/.test(line)) {
    fail("line must be printable ASCII only");
  }

  // Nothing promotional may ride along: no links, no handles,
  // no wallet addresses in either common shape.
  if (/https?:\/\/|www\.|\.(com|net|org|io|fun|xyz)\b/i.test(line)) {
    fail("line must not contain a link");
  }
  if (/@\w/.test(line)) {
    fail("line must not contain a handle");
  }
  if (/0x[0-9a-fA-F]{20,}/.test(line) || /\b[1-9A-HJ-NP-Za-km-z]{32,}\b/.test(line)) {
    fail("line must not contain a wallet address");
  }

  // Three-sentence structure: the evidence, the obligation,
  // the verdict. Exactly three periods, and the last one is
  // the final character so "I chose." lands with nothing
  // after it — an apology tacked on would ruin the deadpan.
  const periods = [...line].filter((ch) => ch === ".").length;
  if (periods !== 3) {
    fail(`expected exactly three sentences, found ${periods} periods`);
  }
  if (!line.endsWith("I chose.")) {
    fail("line must end on the verdict: I chose.");
  }
  const sentences = line.split(". ");
  if (sentences.length !== 3) {
    fail(`expected three sentences, split found ${sentences.length}`);
  }
  const [setup, obligation, verdict] = sentences;
  if (setup !== "Your laptop started downloading the entire season") {
    fail("setup sentence drifted from the finalised wording");
  }
  if (obligation !== "I had to choose") {
    fail("obligation sentence drifted from the finalised wording");
  }
  if (verdict !== "I chose.") {
    fail("verdict sentence drifted from the finalised wording");
  }

  // Key phrases must appear in story order: the culprit, the
  // greedy act, its absurd scale, the forced decision, and
  // only then the decision itself. In particular "entire
  // season" must arrive before "I chose" — the reader has to
  // feel the pipe clog before the router passes sentence.
  const beats = [
    "Your laptop",
    "downloading",
    "entire season",
    "I had to choose",
    "I chose",
  ];
  let cursor = -1;
  for (const beat of beats) {
    const at = line.indexOf(beat);
    if (at === -1) fail(`missing key phrase: ${beat}`);
    if (at <= cursor) fail(`key phrase out of order: ${beat}`);
    cursor = at;
  }

  // Voice checks: the router blames your hardware in second
  // person, then speaks for itself in first person twice —
  // once for the duty, once for the deed. A third "I" would
  // start explaining, and this router does not explain.
  if (!line.startsWith("Your laptop ")) {
    fail("excuse must open by naming your laptop");
  }
  const firstPerson = line.split(" ").filter((w) => w === "I").length;
  if (firstPerson !== 2) {
    fail(`expected exactly two first-person "I", found ${firstPerson}`);
  }
  // The choose/chose pair is the hinge: present-tense duty in
  // the middle sentence, past-tense act in the last. Each form
  // appears exactly once, in that order.
  if (line.indexOf("choose") === -1 || line.indexOf("chose") === -1) {
    fail("both choose and chose must appear");
  }
  if (line.indexOf("choose") > line.indexOf("chose")) {
    fail("choose must come before chose");
  }
  // The comment above promises each form exactly once, but
  // presence-plus-order alone would let a repeat slip through
  // (a second "chose" would turn the verdict into a stutter).
  // Count whole-word occurrences so duty and deed each get
  // precisely one utterance.
  const chooseCount = (line.match(/\bchoose\b/g) ?? []).length;
  const choseCount = (line.match(/\bchose\b/g) ?? []).length;
  if (chooseCount !== 1 || choseCount !== 1) {
    fail(
      `expected choose/chose exactly once each, ` +
        `found choose=${chooseCount}, chose=${choseCount}`,
    );
  }

  // Word budget: thirteen words carry the whole trial —
  // evidence, duty, verdict. More would plead; fewer would
  // lose the season that clogged the pipe.
  const words = line.split(" ");
  if (words.length !== 13) {
    fail(`expected 13 words, found ${words.length}`);
  }
  if (words.some((word) => word.length === 0)) {
    fail("empty word from stray spacing");
  }
}

validate(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");

// Write the line exactly as validated, with no trailing
// newline added, so the file on disk and the contest entry
// are the same bytes, character for character.
const expected = Buffer.from(LINE, "utf8");
writeFileSync(outputPath, expected);

// Read it back and compare byte for byte. The contest is
// judged on the file, not on our intentions, so success is
// only reported once the bytes on disk are proven to be the
// bytes that passed validation — which also makes repeat
// runs produce identical output every time.
const onDisk = readFileSync(outputPath);
if (!onDisk.equals(expected)) {
  fail(
    `read-back mismatch: wrote ${expected.length} bytes, ` +
      `read ${onDisk.length} bytes from ${outputPath}`,
  );
}

console.log(`Wrote ${outputPath} (${expected.length} bytes):`);
console.log(onDisk.toString("utf8"));
