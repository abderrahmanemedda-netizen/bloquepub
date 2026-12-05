export const desktopApp = {
  name: "Bloquepub pour Windows",
  version: "1.0.0",
  setup: "Bloquepub-Setup.bat",
  archive: "Bloquepub-windows-x64.zip",
  hashFile: "Bloquepub-windows-x64.zip.sha256",
  executable: "Bloquepub.exe",
  installDir: "%LOCALAPPDATA%\\Bloquepub",
  size: "151 Mo",
  license: "GPL-3.0",
  system: "Windows 10 / 11, 64 bits",
  repository: "https://github.com/abderrahmanemedda-netizen/bloquepub",
  releases: "https://github.com/abderrahmanemedda-netizen/bloquepub/releases",
  setupDownload:
    "https://github.com/abderrahmanemedda-netizen/bloquepub/releases/latest/download/Bloquepub-Setup.bat",
  archiveDownload:
    "https://github.com/abderrahmanemedda-netizen/bloquepub/releases/latest/download/Bloquepub-windows-x64.zip",
  description:
    "Un installeur de quelques kilo-octets : il télécharge l'archive signée par empreinte SHA-256, l'extrait dans votre session, crée le raccourci du menu Démarrer et lance Bloquepub. Aucune installation n'est nécessaire pour l'exécuter, aucun service système n'est créé.",
  highlights: [
    "S'installe sans droits administrateur, dans %LOCALAPPDATA%\\Bloquepub",
    "Archive vérifiée par empreinte SHA-256 avant extraction",
    "Fonctionne ensuite hors ligne, sans compte et sans envoi de données",
  ],
  status:
    "État d'avancement : cette version installe l'interface, le tableau de bord et la gestion des listes de filtres. Le moteur qui applique réellement le blocage est la phase 2 de la feuille de route — Bloquepub ne bloque donc pas encore les publicités.",
  warning:
    "Windows SmartScreen peut afficher « l'application n'est pas courante » : le binaire n'est pas signé numériquement, ce qui est normal pour un rendu étudiant. Cliquez sur Plus d'informations puis Exécuter quand même.",
  manualNote:
    "Vous pouvez aussi télécharger l'archive vous-même, extraire le dossier Bloquepub n'importe où, et double-cliquer sur Bloquepub.exe. L'exécutable seul ne fonctionne pas : il a besoin des fichiers voisins.",
};
