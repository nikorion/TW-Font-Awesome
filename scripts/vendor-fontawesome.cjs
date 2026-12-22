#!/usr/bin/env node
"use strict";

// Builds src/font-awesome/styles/font-awesome.css from the @fortawesome/fontawesome-free
// devDependency: the base stylesheet and the three styles, with their WOFF2 fonts embedded in
// base64 so that a single-file wiki shows its icons offline. The files are not modified
// otherwise. The version 4 and 5 compatibility sheets are left out: the icon names of version 5
// are aliases in the base stylesheet. It also copies the licence, which must travel with the
// fonts, and updates the version in the readme and licence tiddlers.

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const PACKAGE = path.join(ROOT, "node_modules", "@fortawesome", "fontawesome-free");
const PLUGIN = path.join(ROOT, "src", "font-awesome");
const SHEETS = ["fontawesome", "solid", "regular", "brands"];

const read = (file) => fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");

function fail(message) {
  console.error(message);
  process.exit(1);
}

const version = JSON.parse(read(path.join(PACKAGE, "package.json"))).version;

let fonts = 0;
const css = SHEETS.map((name) =>
  read(path.join(PACKAGE, "css", `${name}.min.css`)).trimEnd().replace(/url\(\.\.\/webfonts\/([\w-]+\.woff2)\)/g, (_, file) => {
    fonts += 1;
    return `url(data:font/woff2;base64,${fs.readFileSync(path.join(PACKAGE, "webfonts", file)).toString("base64")})`;
  }),
).join("\n");
if (fonts !== 3 || css.includes("../webfonts/")) {
  fail(`Expected 3 fonts to embed, found ${fonts}: check the new shape of the stylesheets.`);
}

fs.mkdirSync(path.join(PLUGIN, "styles"), { recursive: true });
fs.writeFileSync(path.join(PLUGIN, "styles", "font-awesome.css"), `${css}\n`);
fs.mkdirSync(path.join(PLUGIN, "licences"), { recursive: true });
fs.writeFileSync(path.join(PLUGIN, "licences", "font-awesome.txt"), `${read(path.join(PACKAGE, "LICENSE.txt")).trimEnd()}\n`);

const mark = /Font Awesome Free \d+\.\d+\.\d+/;
for (const lang of ["en-GB", "fr-FR"]) {
  for (const name of ["readme", "licence"]) {
    const file = path.join(PLUGIN, "language", lang, `${name}.tid`);
    const before = read(file);
    if (!mark.test(before)) fail(`${file}: version not found.`);
    fs.writeFileSync(file, before.replace(mark, () => `Font Awesome Free ${version}`));
  }
}

console.log(`Font Awesome Free ${version}: ${Math.round(css.length / 1024)} KB`);
