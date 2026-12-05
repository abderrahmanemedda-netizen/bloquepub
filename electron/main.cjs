const { app, BrowserWindow, shell } = require("electron");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");

const DEV_URL = "http://localhost:5173";
const SITE_CANDIDATES = [path.join(__dirname, "site"), path.join(__dirname, "..", "app-site")];
const SITE_ROOT = SITE_CANDIDATES.find((candidate) => fs.existsSync(candidate)) || SITE_CANDIDATES[1];

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
};

function resolveFile(urlPath) {
  const clean = decodeURIComponent(urlPath.split("?")[0].split("#")[0]);
  const candidate = path.normalize(path.join(SITE_ROOT, clean));
  if (candidate !== SITE_ROOT && !candidate.startsWith(SITE_ROOT + path.sep)) return null;
  return fs.existsSync(candidate) && fs.statSync(candidate).isFile() ? candidate : null;
}

const server = http.createServer((request, response) => {
  const file = resolveFile(request.url || "/") || path.join(SITE_ROOT, "index.html");

  fs.readFile(file, (error, data) => {
    if (error) {
      response.writeHead(500, { "content-type": "text/plain; charset=utf-8" });
      response.end("Fichier introuvable : lancez npm run build:app avant l'application.");
      return;
    }
    const type = MIME_TYPES[path.extname(file).toLowerCase()] || "application/octet-stream";
    response.writeHead(200, { "content-type": type, "cache-control": "no-store" });
    response.end(data);
  });
});

function startServer() {
  return new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => resolve(`http://127.0.0.1:${server.address().port}/`));
  });
}

async function createWindow(url) {
  const win = new BrowserWindow({
    title: "Bloquepub",
    width: 1360,
    height: 900,
    minWidth: 940,
    minHeight: 620,
    show: false,
    autoHideMenuBar: true,
    backgroundColor: "#020617",
  });

  win.once("ready-to-show", () => win.show());
  win.webContents.setWindowOpenHandler(({ url: target }) => {
    if (/^https?:\/\//.test(target)) void shell.openExternal(target);
    return { action: "deny" };
  });

  await win.loadURL(url);
  return win;
}

app.whenReady().then(async () => {
  const baseUrl = app.isPackaged ? await startServer() : DEV_URL;
  const route = process.env.BLOQUEPUB_ROUTE;
  const url = route && route.startsWith("/") ? new URL(route, baseUrl).toString() : baseUrl;
  const win = await createWindow(url);

  if (process.env.BLOQUEPUB_SMOKE) {
    try {
      const report = await win.webContents.executeJavaScript(
        "JSON.stringify({ title: document.title, h1: document.querySelector('h1')?.textContent || null, links: document.querySelectorAll('a').length })"
      );
      process.stdout.write(`SMOKE ${url} ${report}\n`);
    } catch (error) {
      process.stdout.write(`SMOKE_ERROR ${url} ${String(error)}\n`);
    }
    app.exit(0);
    return;
  }

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) void createWindow(url);
  });
}).catch((error) => {
  process.stderr.write(`Démarrage impossible : ${String(error)}\n`);
  app.exit(1);
});

app.on("window-all-closed", () => {
  server.close();
  if (process.platform !== "darwin") app.quit();
});
