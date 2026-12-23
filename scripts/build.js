import { cpSync, mkdirSync, rmSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, "..");
const distDir = resolve(rootDir, "dist");
const publicDir = resolve(rootDir, "public");
const srcDir = resolve(rootDir, "src");

rmSync(distDir, { recursive: true, force: true });
mkdirSync(distDir, { recursive: true });

cpSync(publicDir, distDir, { recursive: true });
cpSync(srcDir, resolve(distDir, "src"), { recursive: true });

console.log("Build complete: output written to dist/");
