export const desktopApp = {
  name: "Rempart pour Windows",
  archive: "Rempart-windows-x64.zip",
  executable: "Rempart.exe",
  size: "151 Mo",
  license: "GPL-3.0",
  system: "Windows 10 / 11, 64 bits",
  repository: "https://github.com/abderrahmanemedda-netizen/rempart",
  releases: "https://github.com/abderrahmanemedda-netizen/rempart/releases",
  download:
    "https://github.com/abderrahmanemedda-netizen/rempart/releases/latest/download/Rempart-windows-x64.zip",
  description:
    "Le site que vous consultez, compilé puis emballé dans Electron : un fichier exécutable qui ouvre la vitrine depuis un serveur local, sans connexion internet, sans installation et sans compte.",
  highlights: [
    "Fonctionne hors ligne : le site est servi depuis le dossier de l'application",
    "Aucune installation : on extrait le dossier et on double-clique",
    "Aucune donnée envoyée, aucun service contacté au démarrage",
  ],
  steps: [
    "Téléchargez l'archive Rempart-windows-x64.zip.",
    "Extraitez le dossier Rempart entier : l'exécutable seul ne fonctionne pas, il a besoin des fichiers voisins.",
    "Double-cliquez sur Rempart.exe : la fenêtre s'ouvre sur le site, hors ligne.",
  ],
  warning:
    "Windows SmartScreen peut afficher « l'application n'est pas courante » : le binaire n'est pas signé numériquement, ce qui est normal pour un rendu étudiant. Cliquez sur Plus d'informations puis Exécuter quand même.",
  honesty:
    "Rempart.exe est une vitrine : il affiche ce site, il ne bloque aucune publicité. Pour bloquer réellement, prenez un des projets libres proposés ci-dessus.",
};
