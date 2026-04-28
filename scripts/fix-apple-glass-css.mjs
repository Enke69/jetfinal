import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const srcPath = path.join(
  root,
  "node_modules/apple-liquid-glass-ui/dist/index.css",
);
const outPath = path.join(root, "src/styles/apple-liquid-glass-ui-bundle.css");

let s = fs.readFileSync(srcPath, "utf8");
const bad = '@import "./tokens.css";';
if (!s.includes(bad)) {
  throw new Error(`Expected substring not found: ${bad}`);
}
s = s.split(bad).join("");
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, s);
console.log("Wrote", outPath, "bytes", Buffer.byteLength(s));
