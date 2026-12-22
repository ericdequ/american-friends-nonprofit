import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { site } from "../content/site.ts";

// The "Privacy and cookies" page has to stay true to what the site does.
// This fails when the page, its cookies section or a link to it goes missing,
// or when something the page says the site does not do is added to the code.

function walk(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  });
}
const read = (file) => readFileSync(file, "utf8");
const isReal = (value) => Boolean(value) && !value.trim().startsWith("[");

// 1. The page exists and has the parts visitors are sent to.
const privacyPage = "app/privacy/page.tsx";
assert.ok(existsSync(privacyPage), "The privacy page (app/privacy/page.tsx) is missing");
const page = read(privacyPage);
for (const heading of ["What this site collects", "Cookies and browser storage", "Your choices", "Contact"]) {
  assert.ok(page.includes(heading), `The privacy page has no "${heading}" part`);
}
assert.match(page, /id: "cookies",\s+heading: "Cookies and browser storage"/, 'The cookies part must carry id="cookies"');
assert.match(page, /<h2 id=\{section\.id\}/, "The privacy page headings no longer carry their id");
assert.match(page, /sets no cookies and keeps nothing in your browser/);
assert.ok(page.includes("Vercel"), "The privacy page does not name the hosting company");
for (const name of ["WhatsApp", "Facebook", "X"]) {
  assert.ok(new RegExp(`\\b${name}\\b`).test(page), `The privacy page does not name ${name} (share buttons)`);
}

// 2. Every page links to it, with the same words.
const pages = walk("app").filter((path) => /(^|\/)page\.tsx$/.test(path));
assert.ok(pages.length >= 4, "Expected the home, gallery, donate and privacy pages");
for (const file of pages) {
  const content = read(file);
  assert.match(content, /href="\/privacy#cookies"/, `${file} does not link to /privacy#cookies`);
  assert.match(content, />\s*Privacy and cookies\s*</, `${file} has no "Privacy and cookies" link text`);
}

// 3. Nothing the page rules out has been added.
const code = [
  ...[...walk("app"), ...walk("content")].filter((path) => /\.(tsx?|css|mjs|js)$/.test(path)),
  ...walk("public").filter((path) => /\.(html?|js|css)$/.test(path)),
  "next.config.ts",
];
const tracker =
  /googletagmanager\.com|google-analytics\.com|gtag\(|@vercel\/(analytics|speed-insights)|@next\/third-parties|connect\.facebook\.net|fbq\(|hotjar|clarity\.ms|plausible\.io|posthog|measurementId/i;
for (const file of code) {
  const content = read(file);
  assert.doesNotMatch(content, /fonts\.googleapis\.com|fonts\.gstatic\.com/, `${file} loads a font from Google. Use next/font, which serves it from this site`);
  assert.doesNotMatch(content, tracker, `${file} adds analytics or a tracker. The privacy page says the site has none`);
  assert.doesNotMatch(content, /localStorage|sessionStorage|document\.cookie|cookies\(\)/, `${file} keeps something in the browser. Say so on the privacy page, then update this check`);
}
assert.doesNotMatch(read("package.json"), /analytics|gtag|pixel|posthog|plausible/i, "package.json adds an analytics package");

// 4. A donation link cannot go live without the company being named on the page.
const d = site.donate;
const donationLinks = [d.embedCode, d.embedUrl, d.primaryUrl, d.monthlyUrl, ...d.options.map((option) => option.url)].filter(
  (value) => /https?:\/\//.test(value),
);
if (donationLinks.length) {
  assert.ok(isReal(d.provider), "A donation link is set. Name the company in content/site.ts → donate.provider so the privacy page can name it");
}
assert.match(page, /isReal\(d\.provider\)/, "The privacy page no longer takes the donation company's name from content/site.ts");

console.log(
  `Privacy checks passed: ${pages.length} pages link to /privacy#cookies, no Google Fonts, trackers or browser storage in ${code.length} files, donations ${donationLinks.length ? `handled by ${d.provider}` : "not connected"}.`,
);
