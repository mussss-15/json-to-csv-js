#!/usr/bin/env node
"use strict";

const fs = require("node:fs");

function usage() {
  console.log(`Usage: node json-to-csv.js [file.json]

Convert a flat JSON array of objects into properly escaped CSV output.`);
}

const esc = (v) => {
  const s = v == null ? "" : String(v);
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h")) {
  usage();
  process.exit(0);
}

const raw = args[0] && args[0] !== "-" ? fs.readFileSync(args[0], "utf8") : fs.readFileSync(0, "utf8");
const data = JSON.parse(raw);
if (!Array.isArray(data) || !data.length) process.exit(0);

const cols = [...new Set(data.flatMap((o) => Object.keys(o)))];
console.log(cols.map(esc).join(","));
for (const row of data) {
  console.log(cols.map((c) => esc(row[c])).join(","));
}
