#!/usr/bin/env node
// Checks a visual-study HTML material: self-contained, scripts parse, no placeholders left.
// Usage: node check-html.js <file.html> [more.html ...]   Exit code 1 on any error.
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const files = process.argv.slice(2);
if (!files.length) {
  console.error("usage: node check-html.js <file.html> [more.html ...]");
  process.exit(2);
}

let failed = 0;
for (const file of files) {
  const errors = [], warnings = [];
  let html;
  try { html = fs.readFileSync(file, "utf8"); }
  catch (e) { console.error(`✗ ${file}: cannot read (${e.code || e.message})`); failed++; continue; }

  const lower = html.toLowerCase();
  if (!/^\s*(<!--[\s\S]*?-->\s*)*<!doctype html>/i.test(html)) errors.push("missing <!DOCTYPE html> at the top");
  if (!/<html[^>]*\blang\s*=/i.test(html)) warnings.push("<html> has no lang attribute");
  if (!/<meta[^>]+charset/i.test(html)) errors.push("missing <meta charset>");
  if (!/<meta[^>]+name\s*=\s*["']viewport/i.test(html)) warnings.push("missing viewport meta (bad on phones)");
  const title = /<title>([\s\S]*?)<\/title>/i.exec(html);
  if (!title || !title[1].trim()) errors.push("missing or empty <title>");
  if (!lower.includes("prefers-color-scheme")) warnings.push("no dark-mode styles (prefers-color-scheme)");

  // Placeholders and filler.
  const ph = html.match(/\[\[[^\]]{0,80}\]\]/g);
  if (ph) errors.push(`placeholders left: ${[...new Set(ph)].slice(0, 5).join(", ")}${ph.length > 5 ? " …" : ""}`);
  if (/lorem ipsum/i.test(html)) errors.push('filler text "lorem ipsum"');
  if (/\bTODO\b|\bFIXME\b/.test(html)) warnings.push("TODO/FIXME left in the file");

  // Self-contained: no network resources.
  const net = [];
  const attrRe = /<(script|link|img|iframe|audio|video|source|object|embed)\b[^>]*?\b(src|href|data)\s*=\s*["']?\s*((?:https?:)?\/\/[^"'\s>]+)/gi;
  let m;
  while ((m = attrRe.exec(html))) {
    if (m[1].toLowerCase() === "link" && !/rel\s*=\s*["']?(stylesheet|preload|icon|modulepreload)/i.test(m[0])) continue;
    net.push(`<${m[1]}> ${m[3]}`);
  }
  const cssUrl = /@import\s+(?:url\()?["']?((?:https?:)?\/\/[^"')\s]+)|url\(\s*["']?((?:https?:)?\/\/[^"')\s]+)/gi;
  while ((m = cssUrl.exec(html))) net.push(`css ${m[1] || m[2]}`);
  if (net.length) errors.push(`loads from the network (must be self-contained): ${net.slice(0, 4).join("; ")}`);
  if (/\bfetch\s*\(|XMLHttpRequest|new\s+WebSocket/.test(html)) warnings.push("uses fetch/XHR/WebSocket: will it work offline from file://?");

  // Scripts must parse.
  const scriptRe = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  let n = 0;
  while ((m = scriptRe.exec(html))) {
    const attrs = m[1];
    if (/\bsrc\s*=/.test(attrs)) continue;
    const type = /\btype\s*=\s*["']?([^"'\s>]+)/i.exec(attrs);
    if (type && !/^(text\/javascript|module|application\/javascript)$/i.test(type[1])) continue;
    n++;
    const line = html.slice(0, m.index).split("\n").length;
    let code = m[2];
    if (type && /module/i.test(type[1])) {
      // Modules: drop import/export keywords and allow top-level await, then parse as a script.
      code = "(async () => {\n" + code.replace(/^\s*import\b.*$/gm, "").replace(/^(\s*)export\s+(default\s+)?/gm, "$1") + "\n})";
    }
    try {
      new vm.Script(code, { filename: `${path.basename(file)}:script#${n}` });
    } catch (e) {
      errors.push(`script #${n} (starts at line ${line}) does not parse: ${e.message}`);
    }
  }
  if (n === 0) warnings.push("no inline <script>: is this material interactive?");

  // Duplicate ids break getElementById.
  const ids = {};
  for (const idm of html.matchAll(/\sid\s*=\s*["']([^"']+)["']/g)) ids[idm[1]] = (ids[idm[1]] || 0) + 1;
  const dup = Object.keys(ids).filter((k) => ids[k] > 1);
  if (dup.length) errors.push(`duplicate id(s): ${dup.join(", ")}`);

  const kb = (Buffer.byteLength(html) / 1024).toFixed(1);
  if (errors.length) failed++;
  console.log(`${errors.length ? "✗" : "✓"} ${file} (${kb} KB, ${n} script${n === 1 ? "" : "s"})`);
  for (const e of errors) console.log(`  error: ${e}`);
  for (const w of warnings) console.log(`  warn:  ${w}`);
}
process.exit(failed ? 1 : 0);
