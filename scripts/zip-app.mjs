import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";

const run = promisify(execFile);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const releaseDir = path.join(root, "release");
const appDir = path.join(releaseDir, "Bloquepub");
const zipPath = path.join(releaseDir, "Bloquepub-windows-x64.zip");

if (!fs.existsSync(path.join(appDir, "Bloquepub.exe"))) {
  console.error("release/Bloquepub/Bloquepub.exe introuvable : lancez d'abord npm run app:build");
  process.exit(1);
}

fs.rmSync(zipPath, { force: true });

const systemRoot = process.env.SystemRoot || "C:\\Windows";
const env = { ...process.env, BLOQUEPUB_SRC: appDir, BLOQUEPUB_DST: zipPath };

try {
  await run(path.join(systemRoot, "System32", "tar.exe"), ["-a", "-c", "-f", zipPath, "-C", releaseDir, "Bloquepub"]);
} catch {
  const powershell = path.join(systemRoot, "System32", "WindowsPowerShell", "v1.0", "powershell.exe");
  await run(
    powershell,
    [
      "-NoProfile",
      "-ExecutionPolicy",
      "Bypass",
      "-Command",
      "Compress-Archive -LiteralPath $env:BLOQUEPUB_SRC -DestinationPath $env:BLOQUEPUB_DST -Force",
    ],
    { env, maxBuffer: 64 * 1024 * 1024 },
  );
}

const megabytes = fs.statSync(zipPath).size / 1024 / 1024;

const hash = createHash("sha256").update(fs.readFileSync(zipPath)).digest("hex").toUpperCase();
const hashPath = `${zipPath}.sha256`;
fs.writeFileSync(hashPath, `${hash}  Bloquepub-windows-x64.zip\n`);

console.log(`Archive prête : ${zipPath} (${megabytes.toFixed(1)} Mo)`);
console.log(`Empreinte     : ${hashPath}`);
