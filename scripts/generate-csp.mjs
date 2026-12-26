
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const outputDir = path.resolve(".vercel/output");
const configPath = path.join(outputDir, "config.json");

if (!fs.existsSync(configPath)) {
  throw new Error("Vercel build output not found. Run vercel build first.");
}

function findHtmlFiles(directory) {
  const files = [];

  for (const entry of fs.readdirSync(directory, {
    withFileTypes: true,
  })) {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      files.push(...findHtmlFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      files.push(fullPath);
    }
  }

  return files;
}

const htmlFiles = [
  ...findHtmlFiles(path.join(outputDir, "static")),
  ...findHtmlFiles(path.join(outputDir, "functions")),
];

if (htmlFiles.length === 0) {
  throw new Error("No HTML artifacts found.");
}

const hashes = new Set();
let totalScripts = 0;

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8")
    .replace(/\r\n?/g, "\n");

  const scripts = html.matchAll(
    /<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi
  );

  let fileScripts = 0;

  for (const match of scripts) {
    const attributes = match[1];
    const content = match[2];

    if (/\bsrc\s*=/i.test(attributes)) continue;
    if (!content.trim()) continue;

    const hash = crypto
      .createHash("sha256")
      .update(content, "utf8")
      .digest("base64");

    hashes.add(`'sha256-${hash}'`);

    totalScripts++;
    fileScripts++;
  }

  console.log(
    `${path.relative(outputDir, file)}: ${fileScripts} inline scripts`
  );
}

if (hashes.size === 0) {
  throw new Error("No inline script hashes generated.");
}

const config = JSON.parse(
  fs.readFileSync(configPath, "utf8")
);

const cspRoutes = config.routes.filter(
  (route) => route.headers?.["Content-Security-Policy"]
);

if (cspRoutes.length !== 1) {
  throw new Error("Expected exactly one existing CSP route.");
}

const route = cspRoutes[0];

const existingCsp =
  route.headers["Content-Security-Policy"];

const scriptDirective =
  `script-src 'self' ${[...hashes].sort().join(" ")}`;

if (!/(^|;\s*)script-src\s+[^;]+/.test(existingCsp)) {
  throw new Error("Existing script-src directive not found.");
}

const strictCsp = existingCsp
  .replace(
    /(^|;\s*)script-src\s+[^;]+/,
    (_, prefix) => prefix + scriptDirective
  )
  .trim()
  .replace(/;$/, "");

const reportOnlyCsp =
  strictCsp + "; require-trusted-types-for 'script';";

route.headers["Content-Security-Policy"] = reportOnlyCsp;
delete route.headers["Content-Security-Policy-Report-Only"];

fs.writeFileSync(
  configPath,
  JSON.stringify(config, null, 2) + "\n",
  "utf8"
);

console.log("\n===== CSP GENERATION SUMMARY =====");
console.log(`HTML files scanned: ${htmlFiles.length}`);
console.log(`Inline scripts found: ${totalScripts}`);
console.log(`Unique SHA-256 hashes: ${hashes.size}`);
console.log(`Policy size: ${Buffer.byteLength(reportOnlyCsp)} bytes`);
console.log("Policy mode: Enforced");
console.log("Existing enforced CSP: Replaces");
console.log("Trusted Types: Enforced");
console.log("Vercel configuration updated successfully.");
