import { mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";

const require = createRequire(import.meta.url);
const platformData = process.platform === "darwin"
  ? path.join(os.homedir(), "Library", "Application Support", "Daymark")
  : process.platform === "win32"
    ? path.join(process.env.APPDATA || path.join(os.homedir(), "AppData", "Roaming"), "Daymark")
    : path.join(process.env.XDG_DATA_HOME || path.join(os.homedir(), ".local", "share"), "daymark");

if (!process.env.TODO_DB_PATH) {
  process.env.TODO_DB_PATH = path.join(platformData, "todos.sqlite");
  console.log(`Using local task database: ${process.env.TODO_DB_PATH}`);
}

if (!path.isAbsolute(process.env.TODO_DB_PATH)) {
  console.error("TODO_DB_PATH must be an absolute path.");
  process.exit(1);
}

try {
  mkdirSync(path.dirname(process.env.TODO_DB_PATH), { recursive: true });
} catch (error) {
  console.error(`Cannot create the database directory: ${error instanceof Error ? error.message : String(error)}`);
  process.exit(1);
}

const nextBin = require.resolve("next/dist/bin/next");
const [command = "dev", ...args] = process.argv.slice(2);
const child = spawn(process.execPath, [nextBin, command, "--hostname", "127.0.0.1", ...args], {
  stdio: "inherit",
  env: process.env,
});
child.on("error", (error) => {
  console.error(`Could not start Next.js: ${error.message}`);
  process.exitCode = 1;
});
child.on("exit", (code, signal) => {
  process.exitCode = signal ? 1 : code ?? 1;
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => child.kill(signal));
}
