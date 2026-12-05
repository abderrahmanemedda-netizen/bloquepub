import type { IconName } from "../components/Icon";

export type PlatformId = "windows" | "macos" | "linux" | "android" | "ios" | "extension";

export type AvailabilityStatus = "Disponible" | "En développement" | "À l'étude";

export interface PlatformAvailability {
  id: PlatformId;
  label: string;
  icon: IconName;
  status: AvailabilityStatus;
  engine: string;
  note: string;
}

export const platforms: PlatformAvailability[] = [
  {
    id: "windows",
    label: "Windows",
    icon: "monitor",
    status: "Disponible",
    engine: "Application desktop",
    note: "L'installeur dépose Bloquepub dans votre session, sans droits administrateur et sans service système.",
  },
  {
    id: "macos",
    label: "macOS",
    icon: "monitor",
    status: "En développement",
    engine: "Application desktop",
    note: "Portage Electron en cours ; aucune date de publication n'est annoncée tant que le moteur n'est pas terminé.",
  },
  {
    id: "linux",
    label: "GNU/Linux",
    icon: "terminal",
    status: "En développement",
    engine: "Application desktop",
    note: "Paquets AppImage et .deb prévus, compilables depuis le même dépôt que la version Windows.",
  },
  {
    id: "android",
    label: "Android",
    icon: "smartphone",
    status: "À l'étude",
    engine: "Filtrage par VPN local",
    note: "Repose sur l'API VPN d'Android ; rien ne sera publié hors d'un magasin officiel.",
  },
  {
    id: "ios",
    label: "iOS / iPadOS",
    icon: "smartphone",
    status: "À l'étude",
    engine: "Extension de contenu",
    note: "Les capacités de filtrage autorisées par la plateforme sont plus étroites que sur ordinateur.",
  },
  {
    id: "extension",
    label: "Extension navigateur",
    icon: "grid",
    status: "À l'étude",
    engine: "Règles appliquées dans le navigateur",
    note: "Prévue après le moteur de règles de l'application, pour partager le même format de filtres.",
  },
];

export const installSteps: { title: string; description: string }[] = [
  {
    title: "Téléchargez Bloquepub-Setup.bat",
    description: "Quelques kilo-octets : le script ne contient pas l'application, il va la chercher.",
  },
  {
    title: "L'archive est téléchargée puis vérifiée",
    description: "L'empreinte SHA-256 publiée avec la Release est comparée au fichier reçu, avant toute extraction.",
  },
  {
    title: "Installation dans votre session",
    description: "Les fichiers sont déposés dans %LOCALAPPDATA%\\Bloquepub : aucun droit administrateur, aucun service système.",
  },
  {
    title: "Raccourci et lancement",
    description: "Bloquepub apparaît dans le menu Démarrer et s'ouvre dès la fin de l'installation.",
  },
];
