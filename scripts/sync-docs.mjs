// Copies the gateway's user docs into the dashboard, which renders them at /docs.
// Usage: node scripts/sync-docs.mjs [path-to-gateway-docs]  (default ../llm-gateway/docs)
import { cpSync, existsSync, rmSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const source = resolve(process.argv[2] ?? join(root, "..", "llm-gateway", "docs"));
const target = join(root, "src", "features", "docs", "content");

if (!existsSync(join(source, "README.md"))) {
  console.error(`No README.md in ${source}. Pass the gateway's docs folder as the first argument.`);
  process.exit(1);
}

// docs/agents holds notes for coding agents working on the gateway, not for its users.
const internal = join(source, "agents");

rmSync(target, { recursive: true, force: true });
cpSync(source, target, {
  recursive: true,
  filter: (path) => path !== internal && !path.startsWith(internal + sep) && (!path.includes(".") || path.endsWith(".md")),
});
console.log(`Copied ${relative(root, source) || source} to ${relative(root, target)}`);
