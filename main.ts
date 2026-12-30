// Count CSV fields per line: one more than the commas that
// sit outside double-quoted sections. Inside a quoted section
// a doubled double-quote is one literal quote, so it must not
// close the section; a lone quote toggles in and out. An empty
// line has no outside commas, so it counts as one empty field.

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

const inputName = readdirSync("/input").filter((name) => name.endsWith(".in")).sort()[0];
const text = readFileSync("/input/" + inputName, "utf8");

function fieldCount(line: string): number {
  let commas = 0;
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (quoted && line[i + 1] === '"') i++;
      else quoted = !quoted;
    } else if (ch === "," && !quoted) {
      commas++;
    }
  }
  return commas + 1;
}

// Revision: only the final newline is a terminator; a blank
// line in the middle still counts as one empty field, and a
// trailing carriage return never changes a field count.
const lines = text === "" ? [] : text.replace(/\n$/, "").split("\n");
const counts = lines.map((line) => String(fieldCount(line)));

mkdirSync("/output", { recursive: true });
const outputName = inputName.slice(0, -3) + ".out";
writeFileSync("/output/" + outputName, counts.length ? counts.join("\n") + "\n" : "", "utf8");
