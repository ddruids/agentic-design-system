#!/usr/bin/env node

import { existsSync, mkdirSync, cpSync, readdirSync } from "fs";
import { join, dirname } from "path";
import { homedir } from "os";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const home = homedir();
const claudeDir = join(home, ".claude");
const agentsDir = join(claudeDir, "agents");
const skillsDir = join(claudeDir, "skills");
const skillDest = join(skillsDir, "design-system-orchestrator");

const srcAgents = join(__dirname, "agents");
const srcSkill = join(__dirname, "skills", "design-system-orchestrator");

console.log("\n  Agentic Design System\n");

// Create directories
mkdirSync(agentsDir, { recursive: true });
mkdirSync(skillsDir, { recursive: true });

// Install agents
const agentFiles = readdirSync(srcAgents).filter((f) => f.endsWith(".md"));
let installed = 0;
let skipped = 0;

for (const file of agentFiles) {
  const dest = join(agentsDir, file);
  if (existsSync(dest)) {
    console.log(`  skip  ${file} (already exists)`);
    skipped++;
  } else {
    cpSync(join(srcAgents, file), dest);
    console.log(`  add   ${file}`);
    installed++;
  }
}

// Install skill (always overwrite to get latest)
cpSync(srcSkill, skillDest, { recursive: true });
console.log(`  add   design-system-orchestrator skill`);

const tokenCount = readdirSync(
  join(srcSkill, "references", "tokens")
).filter((f) => f.endsWith(".md")).length;
console.log(`  add   ${tokenCount} token references`);

console.log(
  `\n  Done. ${installed} agents installed, ${skipped} skipped, 1 skill added.`
);
console.log(`\n  Agents:  ${agentsDir}`);
console.log(`  Skill:   ${skillDest}\n`);

if (skipped > 0) {
  console.log(
    `  To overwrite existing agents, delete them first and re-run.\n`
  );
}
