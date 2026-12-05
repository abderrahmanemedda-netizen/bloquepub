import { cp, mkdir, readdir, rename, rm, access, readFile, writeFile, stat } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const runtime = path.join(root, "node_modules", "electron", "dist");
const site = path.join(root, "app-site");
const out = path.join(root, "release", "Bloquepub");

const required = [
  [runtime, "node_modules/electron/dist (exécutez node node_modules/electron/install.js)"],
  [site, "app-site (exécutez npm run build:app)"],
];

for (const [folder, hint] of required) {
  try {
    await access(folder);
  } catch {
    console.error(`Entrée manquante : ${folder} → ${hint}`);
    process.exit(1);
  }
}

await mkdir(out, { recursive: true });

// Le runtime n'est copié que si le fichier manque : certains fichiers Electron
// (default_app.asar) restent verrouillés par Windows entre deux exécutions.
const skipExisting = async (source) => {
  const relative = path.relative(runtime, source);
  if (!relative) return true;
  try {
    await stat(path.join(out, relative));
    return false;
  } catch {
    return true;
  }
};

await cp(runtime, out, { recursive: true, filter: skipExisting });

const bloquepubExe = path.join(out, "Bloquepub.exe");
const electronExe = path.join(out, "electron.exe");

if (!(await exists(bloquepubExe))) {
  await rename(electronExe, bloquepubExe);
} else {
  // La copie ci-dessus ramène electron.exe à chaque build : 250 Mo de doublon
  // dans l'archive si on ne le retire pas.
  await rm(electronExe, { force: true });
}

const appDir = path.join(out, "resources", "app");
await rm(appDir, { recursive: true, force: true });
await mkdir(appDir, { recursive: true });
await cp(path.join(root, "electron", "main.cjs"), path.join(appDir, "main.cjs"));
await cp(site, path.join(appDir, "site"), { recursive: true });

const pkg = JSON.parse(await readFile(path.join(root, "package.json"), "utf8"));
await writeFile(
  path.join(appDir, "package.json"),
  `${JSON.stringify({ name: "bloquepub-app", productName: "Bloquepub", version: pkg.version, main: "main.cjs" }, null, 2)}\n`
);

const entries = await readdir(out);
console.log(`Application Windows prête : ${out}`);
console.log(`${entries.length} éléments, exécutables : ${entries.filter((name) => name.endsWith(".exe")).join(", ") || "aucun"}`);
console.log(`Double-cliquez sur ${path.join(out, "Bloquepub.exe")}`);

async function exists(target) {
  try {
    await stat(target);
    return true;
  } catch {
    return false;
  }
}
