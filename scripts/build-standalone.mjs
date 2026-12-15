#!/usr/bin/env node
// Builds `sunward.html` — a single self-contained file that runs straight from
// disk (file://) with no web server. It bundles the app as a classic IIFE script
// and inlines the CSS and locally bundled fonts, so browsers never hit the
// ES-module CORS restriction that applies to file:// pages.
import { build } from 'vite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'dist-standalone');

await build({
  root,
  configFile: path.join(root, 'vite.standalone.config.js'),
  logLevel: 'warn',
});

const htmlPath = path.join(outDir, 'index.html');
let html = fs.readFileSync(htmlPath, 'utf8');
const js = fs.readFileSync(path.join(outDir, 'app.js'), 'utf8');
const css = fs.readFileSync(path.join(outDir, 'assets', 'style.css'), 'utf8');

// Inline the stylesheet in place of its <link>.
const cssLinkRe = /<link[^>]+rel="stylesheet"[^>]*>/;
if (!cssLinkRe.test(html)) throw new Error('standalone: stylesheet link not found');
html = html.replace(cssLinkRe, () => `<style>\n${css.replace(/<\/style/gi, '<\\/style')}\n</style>`);

// Inline the IIFE bundle as a classic script (not type="module").
const scriptRe = /<script[^>]*src="\.\/app\.js"[^>]*><\/script>/;
if (!scriptRe.test(html)) throw new Error('standalone: app script tag not found');
const safeJs = js
  .replace(/<\/script/gi, '<\\/script')
  .replace(/<!--/g, '<\\!--');
// The app must run after <body> exists: the original module script was deferred,
// so drop it from <head> and re-insert it as a classic inline script at the end
// of <body> (where it executes once the canvas and #ui-root are in the DOM).
const bodyEndRe = /<\/body>/;
if (!bodyEndRe.test(html)) throw new Error('standalone: closing body tag not found');
html = html.replace(scriptRe, '');
html = html.replace(bodyEndRe, () => `<script>\n${safeJs}\n</script>\n</body>`);

html = html.replace('<title>Sunward — ', '<title>Sunward (standalone) — ');

const targets = [path.join(root, 'sunward.html')];
const distDir = path.join(root, 'dist');
if (fs.existsSync(distDir)) targets.push(path.join(distDir, 'sunward.html'));
for (const target of targets) fs.writeFileSync(target, html);

fs.rmSync(outDir, { recursive: true, force: true });
const mb = (Buffer.byteLength(html) / 1048576).toFixed(2);
console.log(`standalone build -> sunward.html (${mb} MB, fully offline / file:// compatible)`);
