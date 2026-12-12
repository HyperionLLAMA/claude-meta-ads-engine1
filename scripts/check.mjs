#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const errors = [];

const normalizeLf = (buf) => buf.toString("utf8").replace(/\r\n/g, "\n");
const readLf = (filePath) => normalizeLf(fs.readFileSync(filePath));

/**
 * Minimal zero-dependency ZIP reader supporting Store (0) and Deflate (8).
 */
function readZipEntries(zipPath) {
  const buf = fs.readFileSync(zipPath);
  let eocdOffset = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65557); i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocdOffset = i;
      break;
    }
  }
  if (eocdOffset === -1) {
    throw new Error(`Invalid zip (no EOCD): ${zipPath}`);
  }

  const totalEntries = buf.readUInt16LE(eocdOffset + 10);
  const cdOffset = buf.readUInt32LE(eocdOffset + 16);
  const entries = new Map();
  let ptr = cdOffset;

  for (let n = 0; n < totalEntries; n++) {
    if (buf.readUInt32LE(ptr) !== 0x02014b50) {
      throw new Error(`Invalid central directory header in ${zipPath}`);
    }
    const method = buf.readUInt16LE(ptr + 10);
    const compressedSize = buf.readUInt32LE(ptr + 20);
    const nameLen = buf.readUInt16LE(ptr + 28);
    const extraLen = buf.readUInt16LE(ptr + 30);
    const commentLen = buf.readUInt16LE(ptr + 32);
    const localHeaderOffset = buf.readUInt32LE(ptr + 42);
    const name = buf.toString("utf8", ptr + 46, ptr + 46 + nameLen);
    ptr += 46 + nameLen + extraLen + commentLen;

    if (name.endsWith("/")) continue;

    if (buf.readUInt32LE(localHeaderOffset) !== 0x04034b50) {
      throw new Error(`Invalid local file header for ${name} in ${zipPath}`);
    }
    const localNameLen = buf.readUInt16LE(localHeaderOffset + 26);
    const localExtraLen = buf.readUInt16LE(localHeaderOffset + 28);
    const dataStart = localHeaderOffset + 30 + localNameLen + localExtraLen;
    const raw = buf.subarray(dataStart, dataStart + compressedSize);

    let data;
    if (method === 0) {
      data = Buffer.from(raw);
    } else if (method === 8) {
      data = zlib.inflateRawSync(raw);
    } else {
      throw new Error(`Unsupported zip compression method ${method} for ${name}`);
    }
    entries.set(name, data);
  }
  return entries;
}

function listFilesRecursive(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...listFilesRecursive(full));
    } else if (entry.isFile() && entry.name !== ".DS_Store") {
      out.push(full);
    }
  }
  return out;
}

const skillDirs = fs
  .readdirSync(path.join(root, "skills"), { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort();

const sharedFiles = fs
  .readdirSync(path.join(root, "shared"))
  .filter((f) => f.endsWith(".md"))
  .sort();

// 1. Shared sync check
for (const skill of skillDirs) {
  for (const sf of sharedFiles) {
    const src = path.join(root, "shared", sf);
    const dst = path.join(root, "skills", skill, "reference", sf);
    if (!fs.existsSync(dst)) {
      errors.push(`[shared-sync] Missing ${path.relative(root, dst)}`);
    } else if (readLf(src) !== readLf(dst)) {
      errors.push(`[shared-sync] Out of sync: ${path.relative(root, dst)}`);
    }
  }
}

// 2. Reference links & 3. No docs/ in SKILL.md
for (const skill of skillDirs) {
  const skillMd = path.join(root, "skills", skill, "SKILL.md");
  const text = readLf(skillMd);
  for (const m of text.matchAll(/reference\/([a-z0-9-]+\.md)/g)) {
    const refPath = path.join(root, "skills", skill, "reference", m[1]);
    if (!fs.existsSync(refPath)) {
      errors.push(`[ref-link] Broken link in skills/${skill}/SKILL.md: reference/${m[1]}`);
    }
  }
  if (/\bdocs\/[a-z0-9-]+\.md\b/.test(text)) {
    errors.push(`[no-docs-ref] skills/${skill}/SKILL.md references repo-only docs/`);
  }
}

// 4. Markdown table pipe count parity across skills/ and shared/
const mdFiles = [
  ...listFilesRecursive(path.join(root, "shared")),
  ...listFilesRecursive(path.join(root, "skills")),
].filter((f) => f.endsWith(".md"));

for (const file of mdFiles) {
  const lines = readLf(file).split("\n");
  for (let i = 0; i < lines.length - 1; i++) {
    if (/^\|.*\|$/.test(lines[i]) && /^\|[\s\-:|]+\|$/.test(lines[i + 1])) {
      const p1 = (lines[i].match(/\|/g) || []).length;
      const p2 = (lines[i + 1].match(/\|/g) || []).length;
      if (p1 !== p2) {
        errors.push(
          `[table-pipes] ${path.relative(root, file)}:${i + 1} header=${p1} pipes vs sep=${p2} pipes`
        );
      }
    }
  }
}

// 5. Stale <LETTER> <skill-name> cross-references in skills/
const stepMap = {
  "get-started": "A",
  "numbers-first": "B",
  "market-research": "C",
  "offer-check": "D",
  "idea-sheet": "E",
  "hooks-and-scripts": "F",
  "ad-check": "G",
  "creative-brief": "H",
  "produce-ads": "I",
  "account-setup": "J",
  "pixel-and-events": "K",
  "campaign-structure": "L",
  "launch-build": "M",
  "ready-to-launch": "N",
  "tracking-sheet": "O",
  "kill-or-keep": "P",
  "where-its-breaking": "Q",
  "next-iterations": "R",
  "scale-check": "S",
  "why-not-working": "T",
  retargeting: "U",
  "optimise-for-the-goal": "V",
  "weekly-readout": "W",
};

for (const file of listFilesRecursive(path.join(root, "skills")).filter((f) => f.endsWith(".md"))) {
  const lines = readLf(file).split("\n");
  for (let i = 0; i < lines.length; i++) {
    for (const [skill, expected] of Object.entries(stepMap)) {
      const re = new RegExp(`(?<![A-Za-z0-9-])([A-Z])\\s+\`?${skill}\`?`, "g");
      for (const m of lines[i].matchAll(re)) {
        if (m[1] !== expected) {
          errors.push(
            `[stale-letter] ${path.relative(root, file)}:${i + 1} found "${m[1]} ${skill}", expected "${expected} ${skill}"`
          );
        }
      }
    }
  }
}

// 6. Version parity across plugin.json, marketplace.json, README.md
const pluginJson = JSON.parse(readLf(path.join(root, ".claude-plugin", "plugin.json")));
const marketplaceJson = JSON.parse(readLf(path.join(root, ".claude-plugin", "marketplace.json")));
const readme = readLf(path.join(root, "README.md"));
const readmeVerMatch = readme.match(/Version\s+([0-9]+\.[0-9]+\.[0-9]+)/);
const vPlugin = pluginJson.version;
const vMarket = marketplaceJson.plugins?.[0]?.version;
const vReadme = readmeVerMatch?.[1];
if (!vPlugin || vPlugin !== vMarket || vPlugin !== vReadme) {
  errors.push(
    `[version-parity] plugin.json=${vPlugin}, marketplace.json=${vMarket}, README.md=${vReadme}`
  );
}

// 7. Trigger test coverage
const tsvLines = readLf(path.join(root, "tests", "trigger-cases.tsv"))
  .split("\n")
  .filter((l) => l.trim().length > 0);
const testedSkills = new Set(tsvLines.map((l) => l.split("\t")[0]));
for (const skill of skillDirs) {
  if (!testedSkills.has(skill)) {
    errors.push(`[trigger-coverage] Missing from tests/trigger-cases.tsv: ${skill}`);
  }
}

// 8. Dist zip parity (POSIX forward slashes + LF-normalized UTF-8 + all-skills zip)
const allZipPath = path.join(root, "dist", "meta-ads-engine-all-skills.zip");
let allZipEntries = null;
if (!fs.existsSync(allZipPath)) {
  errors.push(`[dist-zip] Missing dist/meta-ads-engine-all-skills.zip`);
} else {
  allZipEntries = readZipEntries(allZipPath);
}

for (const skill of skillDirs) {
  const zipPath = path.join(root, "dist", "skills", `${skill}.zip`);
  if (!fs.existsSync(zipPath)) {
    errors.push(`[dist-zip] Missing dist/skills/${skill}.zip`);
    continue;
  }
  const entries = readZipEntries(zipPath);
  const diskFiles = listFilesRecursive(path.join(root, "skills", skill));
  const expectedMap = new Map();
  for (const df of diskFiles) {
    const rel = path.relative(path.join(root, "skills", skill), df).replace(/\\/g, "/");
    expectedMap.set(`${skill}/${rel}`, readLf(df));
  }

  for (const [k, v] of expectedMap.entries()) {
    if (!entries.has(k)) {
      errors.push(`[dist-zip] Missing entry in ${skill}.zip: ${k}`);
    } else if (normalizeLf(entries.get(k)) !== v) {
      errors.push(`[dist-zip] Content mismatch in ${skill}.zip: ${k}`);
    }
  }
  for (const k of entries.keys()) {
    if (k.includes("\\")) {
      errors.push(`[dist-zip] Non-POSIX backslash in ${skill}.zip: ${k}`);
    }
    if (!expectedMap.has(k)) {
      errors.push(`[dist-zip] Extra entry in ${skill}.zip: ${k}`);
    }
  }

  if (allZipEntries) {
    const key = `skills/${skill}.zip`;
    const diskZipBytes = fs.readFileSync(zipPath);
    if (!allZipEntries.has(key)) {
      errors.push(`[dist-zip] Missing ${key} in dist/meta-ads-engine-all-skills.zip`);
    } else if (!allZipEntries.get(key).equals(diskZipBytes)) {
      errors.push(`[dist-zip] Byte mismatch for ${key} in dist/meta-ads-engine-all-skills.zip`);
    }
  }
}

if (allZipEntries) {
  const expectedAllKeys = new Set(skillDirs.map((s) => `skills/${s}.zip`));
  for (const k of allZipEntries.keys()) {
    if (!expectedAllKeys.has(k)) {
      errors.push(`[dist-zip] Extra entry in dist/meta-ads-engine-all-skills.zip: ${k}`);
    }
  }
}

if (errors.length > 0) {
  console.error(`Check failed with ${errors.length} error(s):`);
  for (const err of errors) console.error("  " + err);
  process.exit(1);
}

console.log(`All 8 checks passed across ${skillDirs.length} skills (v${vPlugin}).`);
