import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true,
    port: 5173,
    strictPort: true,
    open: true,
    // Les assemblages de l'application écrasent des fichiers verrouillés dans release/ :
    // sans cette exclusion, le surveillant de Vite plante le serveur de développement.
    watch: { ignored: ["**/release/**", "**/app-site/**", "**/dist/**"] },
  },
  preview: { host: true, port: 4173, strictPort: true, open: true },
});
