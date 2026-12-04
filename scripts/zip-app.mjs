import { execFile } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";

const run = promisify(execFile);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const releaseDir = path.join(root, "release");
const appDir = path.join(releaseDir, "Rempart");
const zipPath = path.join(releaseDir, "Rempart-windows-x64.zip");

if (!fs.existsSync(path.join(appDir, "Rempart.exe"))) {
  console.error("release/Rempart/Rempart.exe introuvable : lancez d'abord npm run app:build");
  process.exit(1);
}

fs.rmSync(zipPath, { force: true });

const systemRoot = process.env.SystemRoot || "C:\\Windows";
const env = { ...process.env, REMPART_SRC: appDir, REMPART_DST: zipPath };

try {
  await run(path.join(systemRoot, "System32", "tar.exe"), ["-a", "-c", "-f", zipPath, "-C", releaseDir, "Rempart"]);
} catch {
  const powershell = path.join(systemRoot, "System32", "WindowsPowerShell", "v1.0", "powershell.exe");
  await run(
    powershell,
    [
      "-NoProfile",
      "-ExecutionPolicy",
      "Bypass",
      "-Command",
      "Compress-Archive -LiteralPath $env:REMPART_SRC -DestinationPath $env:REMPART_DST -Force",
    ],
    { env, maxBuffer: 64 * 1024 * 1024 },
  );
}

const megabytes = fs.statSync(zipPath).size / 1024 / 1024;
console.log(`Archive prête : ${zipPath} (${megabytes.toFixed(1)} Mo)`);
