#!/usr/bin/env node

import {
  existsSync,
  mkdirSync,
  cpSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from "fs";
import { join, dirname } from "path";
import { homedir } from "os";
import { fileURLToPath } from "url";
import { createInterface } from "readline";

const __dirname = dirname(fileURLToPath(import.meta.url));
const home = homedir();
const cwd = process.cwd();

const srcAgents = join(__dirname, "agents");
const srcSkill = join(__dirname, "skills", "design-system-orchestrator");
const srcTokens = join(srcSkill, "references", "tokens");

const platforms = {
  "claude-code": {
    name: "Claude Code",
    agentsDir: join(home, ".claude", "agents"),
    skillDir: join(home, ".claude", "skills", "design-system-orchestrator"),
    supportsSkills: true,
  },
  cursor: {
    name: "Cursor",
    rulesDir: join(cwd, ".cursor", "rules"),
    supportsSkills: false,
  },
  windsurf: {
    name: "Windsurf",
    rulesDir: join(cwd, ".windsurf", "rules"),
    supportsSkills: false,
  },
  copilot: {
    name: "GitHub Copilot",
    instructionsDir: join(cwd, ".github", "instructions"),
    supportsSkills: false,
  },
  lovable: {
    name: "Lovable",
    rulesDir: cwd,
    rulesFile: "AGENTS.md",
    singleFile: true,
    supportsSkills: false,
  },
  gemini: {
    name: "Gemini",
    rulesDir: join(cwd, ".gemini"),
    rulesFile: "AGENTS.md",
    singleFile: true,
    supportsSkills: false,
  },
};

function ask(question) {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer.trim());
    });
  });
}

function getAgentFiles() {
  return readdirSync(srcAgents).filter((f) => f.endsWith(".md"));
}

function getTokenFiles() {
  return readdirSync(srcTokens).filter((f) => f.endsWith(".md"));
}

function stripFrontmatter(content) {
  if (content.startsWith("---")) {
    const end = content.indexOf("---", 3);
    if (end !== -1) {
      return content.slice(end + 3).trimStart();
    }
  }
  return content;
}

function extractName(content) {
  const match = content.match(/^name:\s*(.+)$/m);
  return match ? match[1].trim() : null;
}

function installClaudeCode(config) {
  mkdirSync(config.agentsDir, { recursive: true });

  const agentFiles = getAgentFiles();
  let installed = 0;
  let skipped = 0;

  for (const file of agentFiles) {
    const dest = join(config.agentsDir, file);
    if (existsSync(dest)) {
      console.log(`  skip  ${file} (already exists)`);
      skipped++;
    } else {
      cpSync(join(srcAgents, file), dest);
      console.log(`  add   ${file}`);
      installed++;
    }
  }

  cpSync(srcSkill, config.skillDir, { recursive: true });
  console.log(`  add   design-system-orchestrator skill`);

  const tokenCount = getTokenFiles().length;
  console.log(`  add   ${tokenCount} token references`);

  console.log(
    `\n  Done. ${installed} agents installed, ${skipped} skipped, 1 skill added.`
  );
  console.log(`\n  Agents:  ${config.agentsDir}`);
  console.log(`  Skill:   ${config.skillDir}\n`);
}

function installMultiFile(config) {
  const rulesDir = config.rulesDir;
  mkdirSync(rulesDir, { recursive: true });

  const agentFiles = getAgentFiles();
  const tokenFiles = getTokenFiles();
  let installed = 0;

  // Copy agents as rule files (strip Claude-specific frontmatter)
  for (const file of agentFiles) {
    const content = readFileSync(join(srcAgents, file), "utf-8");
    const name = extractName(content) || file.replace(".md", "");
    const cleaned = stripFrontmatter(content);
    const dest = join(rulesDir, `ds-${file}`);
    writeFileSync(dest, cleaned);
    console.log(`  add   ds-${file}`);
    installed++;
  }

  // Copy token references
  const tokensDir = join(rulesDir, "design-system-tokens");
  mkdirSync(tokensDir, { recursive: true });
  for (const file of tokenFiles) {
    cpSync(join(srcTokens, file), join(tokensDir, file));
  }
  console.log(`  add   ${tokenFiles.length} token references`);

  console.log(`\n  Done. ${installed} agents + tokens installed to ${rulesDir}\n`);
}

function installSingleFile(config) {
  const rulesDir = config.rulesDir;
  mkdirSync(rulesDir, { recursive: true });

  const agentFiles = getAgentFiles();
  const tokenFiles = getTokenFiles();

  let combined = "# Agentic Design System\n\n";
  combined += "Multi-agent design system with specialized agents for documentation, tokens, consistency, UX copy, implementation, and validation.\n\n";
  combined += "---\n\n";

  // Agents
  combined += "# Agents\n\n";
  for (const file of agentFiles) {
    const content = readFileSync(join(srcAgents, file), "utf-8");
    const cleaned = stripFrontmatter(content);
    combined += cleaned + "\n---\n\n";
  }

  // Tokens
  combined += "# Token Reference\n\n";
  for (const file of tokenFiles) {
    const content = readFileSync(join(srcTokens, file), "utf-8");
    combined += content + "\n---\n\n";
  }

  // Orchestrator
  const skillContent = readFileSync(join(srcSkill, "SKILL.md"), "utf-8");
  combined += "# Orchestrator\n\n";
  combined += stripFrontmatter(skillContent);

  const dest = join(rulesDir, config.rulesFile);
  writeFileSync(dest, combined);

  console.log(`  add   ${dest}`);
  console.log(
    `\n  Done. ${agentFiles.length} agents + ${tokenFiles.length} token refs combined into ${config.rulesFile}\n`
  );
}

async function main() {
  const flagArg = process.argv[2];

  console.log("\n  Agentic Design System\n");

  let platform = flagArg;

  if (!platform || !platforms[platform]) {
    console.log("  Platforms:\n");
    console.log("    1. Claude Code       ~/.claude/agents/ + ~/.claude/skills/");
    console.log("    2. Cursor            .cursor/rules/");
    console.log("    3. Windsurf          .windsurf/rules/");
    console.log("    4. GitHub Copilot    .github/instructions/");
    console.log("    5. Lovable           AGENTS.md (single file)");
    console.log("    6. Gemini            .gemini/AGENTS.md (single file)");
    console.log("");

    const choice = await ask("  Select platform (1-6): ");
    const map = {
      1: "claude-code",
      2: "cursor",
      3: "windsurf",
      4: "copilot",
      5: "lovable",
      6: "gemini",
    };
    platform = map[choice];

    if (!platform) {
      console.log("\n  Invalid selection.\n");
      process.exit(1);
    }
  }

  const config = platforms[platform];
  console.log(`\n  Installing for ${config.name}...\n`);

  if (platform === "claude-code") {
    installClaudeCode(config);
  } else if (config.singleFile) {
    installSingleFile(config);
  } else {
    installMultiFile(config);
  }
}

main();
