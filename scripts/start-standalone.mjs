import { cpSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { spawn } from "node:child_process";

const candidates = [
  ".next/standalone/server.js",
  ".next/standalone/apps/website/server.js",
];

const serverPath = candidates.find((candidate) => existsSync(candidate));

if (!serverPath) {
  console.error("Next standalone server was not found. Run `npm run build` first.");
  process.exit(1);
}

const serverDir = dirname(serverPath);
const staticSource = ".next/static";
const staticTarget = join(serverDir, ".next", "static");
const publicSource = "public";
const publicTarget = join(serverDir, "public");

if (existsSync(staticSource) && !existsSync(staticTarget)) {
  mkdirSync(dirname(staticTarget), { recursive: true });
  cpSync(staticSource, staticTarget, { recursive: true });
}

if (existsSync(publicSource) && !existsSync(publicTarget)) {
  cpSync(publicSource, publicTarget, { recursive: true });
}

const child = spawn(process.execPath, [serverPath], {
  stdio: "inherit",
  env: {
    ...process.env,
    HOSTNAME: process.env.HOSTNAME ?? "0.0.0.0",
    PORT: process.env.PORT ?? "3000",
  },
});

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code ?? 0);
});
