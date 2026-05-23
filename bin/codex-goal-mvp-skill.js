#!/usr/bin/env node

const fs = require("fs");
const os = require("os");
const path = require("path");

const packageRoot = path.resolve(__dirname, "..");
const sourceDir = path.join(packageRoot, "skill", "goal-mvp");

const args = new Set(process.argv.slice(2));
const targetArgIndex = process.argv.findIndex((arg) => arg === "--target");
const explicitTarget =
  targetArgIndex !== -1 ? process.argv[targetArgIndex + 1] : undefined;

const targetDir = path.resolve(
  explicitTarget || path.join(os.homedir(), ".codex", "skills", "goal-mvp"),
);

function printHelp() {
  console.log(`GOAL MVP Codex skill installer

Usage:
  npx codex-goal-mvp-skill
  goal-mvp-skill --target /path/to/.codex/skills/goal-mvp

Options:
  --target <dir>  Install into a custom skill directory
  --force         Overwrite an existing installation
  --dry-run       Print what would happen without writing files
  --help          Show this help
`);
}

function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });

  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const sourcePath = path.join(from, entry.name);
    const targetPath = path.join(to, entry.name);

    if (entry.isDirectory()) {
      copyDir(sourcePath, targetPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(sourcePath, targetPath);
    }
  }
}

if (args.has("--help") || args.has("-h")) {
  printHelp();
  process.exit(0);
}

if (!fs.existsSync(sourceDir)) {
  console.error(`Skill source not found: ${sourceDir}`);
  process.exit(1);
}

if (args.has("--dry-run")) {
  console.log(`Would install GOAL MVP skill to: ${targetDir}`);
  process.exit(0);
}

if (fs.existsSync(targetDir) && !args.has("--force")) {
  console.error(`Target already exists: ${targetDir}`);
  console.error("Run again with --force to overwrite it.");
  process.exit(1);
}

fs.rmSync(targetDir, { recursive: true, force: true });
copyDir(sourceDir, targetDir);

console.log(`Installed GOAL MVP skill to: ${targetDir}`);
console.log("Restart Codex if the skill list does not refresh automatically.");
