import type { IconName } from "../components/Icon";

export type PlatformId = "windows" | "macos" | "linux" | "android" | "ios" | "extension";

export interface ProjectLink {
  label: string;
  url: string;
}

export interface PlatformProject {
  name: string;
  tagline: string;
  description: string;
  license: string;
  homepage: string;
  source: string;
  download: string;
  downloadLabel: string;
  direct?: string;
  directNote?: string;
  stores?: ProjectLink[];
  note?: string;
}

export interface Platform {
  id: PlatformId;
  label: string;
  icon: IconName;
  project: PlatformProject;
  highlights: string[];
  requirements: string[];
}

export const platforms: Platform[] = [
  {
    id: "windows",
    label: "Windows",
    icon: "monitor",
    project: {
      name: "AdGuard Home",
      tagline: "Bloqueur réseau pour toute la maison",
      description:
        "Serveur DNS filtrant, open source : une fois installé sur ce PC, un NAS ou un routeur, il bloque publicités et traqueurs pour tous les appareils du réseau. Tout se configure depuis une interface web locale.",
      license: "GPL-3.0",
      homepage: "https://adguard.com/en/adguard-home/overview.html",
      source: "https://github.com/AdguardTeam/AdGuardHome",
      download: "https://adguard.com/en/adguard-home/overview.html",
      downloadLabel: "Télécharger AdGuard Home",
      direct: "https://github.com/AdguardTeam/AdGuardHome/releases/latest/download/AdGuardHome_windows_amd64.zip",
      directNote:
        "Le clic télécharge AdGuardHome_windows_amd64.zip, la dernière version publiée dans le dépôt GitHub officiel.",
    },
    highlights: [
      "Protège tous les appareils du réseau, pas seulement ce PC",
      "Interface web d'administration hébergée localement",
      "Aucun compte ni service cloud requis",
    ],
    requirements: [
      "Windows 10 ou 11 (64 bits)",
      "Droits administrateur pour installer le service",
      "Ports 53 et 3000 libres sur la machine",
    ],
  },
  {
    id: "macos",
    label: "macOS",
    icon: "monitor",
    project: {
      name: "AdGuard Home",
      tagline: "Bloqueur réseau pour toute la maison",
      description:
        "Le même serveur DNS filtrant, distribué pour macOS. Il filtre les requêtes de tous vos appareils et s'administre depuis un navigateur, sans application propriétaire ni abonnement.",
      license: "GPL-3.0",
      homepage: "https://adguard.com/en/adguard-home/overview.html",
      source: "https://github.com/AdguardTeam/AdGuardHome",
      download: "https://adguard.com/en/adguard-home/overview.html",
      downloadLabel: "Télécharger AdGuard Home",
      direct: "https://github.com/AdguardTeam/AdGuardHome/releases/latest/download/AdGuardHome_darwin_amd64.zip",
      directNote:
        "Le clic télécharge AdGuardHome_darwin_amd64.zip depuis le dépôt officiel ; sur Apple Silicon, le binaire s'exécute via Rosetta 2.",
    },
    highlights: [
      "Fonctionne sur Mac Intel et Apple Silicon",
      "Réglages centralisés dans un tableau de bord local",
      "Listes de filtres personnalisables et importables",
    ],
    requirements: [
      "macOS 12 ou version ultérieure",
      "Droits administrateur pour le service",
      "Ports 53 et 3000 libres sur la machine",
    ],
  },
  {
    id: "linux",
    label: "GNU/Linux",
    icon: "terminal",
    project: {
      name: "AdGuard Home",
      tagline: "Bloqueur réseau pour toute la maison",
      description:
        "Paquet autonome pensé pour les serveurs et les routeurs : AdGuard Home fournit un résolveur DNS filtrant avec statistiques, listes personnalisées et interface web, publié sous licence libre.",
      license: "GPL-3.0",
      homepage: "https://adguard.com/en/adguard-home/overview.html",
      source: "https://github.com/AdguardTeam/AdGuardHome",
      download: "https://adguard.com/en/adguard-home/overview.html",
      downloadLabel: "Télécharger AdGuard Home",
      direct: "https://github.com/AdguardTeam/AdGuardHome/releases/latest/download/AdGuardHome_linux_amd64.tar.gz",
      directNote:
        "Le clic télécharge AdGuardHome_linux_amd64.tar.gz depuis le dépôt officiel ; les paquets arm64 et armv7 sont disponibles dans les versions publiées.",
    },
    highlights: [
      "Binaire unique, adapté aux distributions courantes",
      "S'intègre à un serveur existant ou à un routeur",
      "Journal de requêtes consultable localement",
    ],
    requirements: [
      "Distribution 64 bits récente",
      "systemd recommandé pour le service",
      "Ports 53 et 3000 libres sur la machine",
    ],
  },
  {
    id: "android",
    label: "Android",
    icon: "smartphone",
    project: {
      name: "AdAway",
      tagline: "Bloqueur open source pour Android",
      description:
        "Application libre qui bloque les publicités à l'échelle du système, via le fichier hosts ou un VPN local. Distribuée sur F-Droid, sans traqueur ni compte, avec des sources de listes entièrement personnalisables.",
      license: "GPL-3.0",
      homepage: "https://adaway.org/",
      source: "https://github.com/AdAway/AdAway",
      download: "https://f-droid.org/packages/org.adaway/",
      downloadLabel: "Télécharger l'APK AdAway",
      direct: "https://f-droid.org/repo/org.adaway_60104.apk",
      directNote:
        "Le clic télécharge l'APK AdAway 6.1.4 depuis le dépôt F-Droid officiel. Pensez à installer F-Droid pour recevoir les mises à jour.",
    },
    highlights: [
      "Filtrage local, sans serveur distant",
      "Fonctionne sans root grâce au mode VPN local",
      "Listes de blocage personnalisables et sauvegardables",
    ],
    requirements: [
      "Android 8.0 ou version ultérieure",
      "F-Droid installé pour recevoir les mises à jour",
      "Autoriser une connexion VPN locale",
    ],
  },
  {
    id: "ios",
    label: "iOS",
    icon: "smartphone",
    project: {
      name: "AdGuard pour iOS",
      tagline: "Blocage natif dans Safari",
      description:
        "Bloqueur gratuit intégré aux règles de contenu de Safari. L'application est gratuite sur l'App Store et son code source est publié sur GitHub : idéal pour étudier la mise en œuvre sur iOS.",
      license: "GPL-3.0",
      homepage: "https://adguard.com/",
      source: "https://github.com/AdguardTeam/AdguardForiOS",
      download: "https://github.com/AdguardTeam/AdguardForiOS/releases",
      downloadLabel: "Installer depuis l'App Store",
      direct: "https://apps.apple.com/fr/app/id1047223162",
      directNote:
        "Le clic ouvre la fiche App Store d'AdGuard pour iOS, où l'installation se fait en quelques secondes.",
      note: "Sur iPhone, l'installation passe généralement par l'App Store ; les versions de développement et le code se trouvent sur GitHub.",
    },
    highlights: [
      "Blocage natif dans Safari, sans VPN",
      "Listes de filtres mises à jour automatiquement",
      "Application de configuration légère",
    ],
    requirements: [
      "iOS 16 ou version ultérieure",
      "Safari",
      "Autoriser le profil de blocage dans Réglages",
    ],
  },
  {
    id: "extension",
    label: "Extensions",
    icon: "grid",
    project: {
      name: "uBlock Origin",
      tagline: "L'extension de blocage de référence",
      description:
        "Extension libre et réputée pour sa légèreté, disponible sur Firefox et les navigateurs Chromium. La variante « Lite » couvre les navigateurs limités à Manifest V3, comme Chrome.",
      license: "GPL-3.0",
      homepage: "https://github.com/gorhill/uBlock",
      source: "https://github.com/gorhill/uBlock",
      download: "https://github.com/gorhill/uBlock/releases",
      downloadLabel: "Télécharger uBlock Origin",
      direct: "https://addons.mozilla.org/firefox/downloads/latest/ublock-origin/latest.xpi",
      directNote:
        "Le clic télécharge l'extension .xpi (Firefox) depuis le magasin officiel de Mozilla ; les boutons ci-dessous couvrent Chrome et Edge.",
      stores: [
        { label: "Firefox (Mozilla)", url: "https://addons.mozilla.org/firefox/addon/ublock-origin/" },
        {
          label: "Chrome (uBO Lite)",
          url: "https://chromewebstore.google.com/detail/ublock-origin-lite/ddkjiahejlhfcafbddmgiahcphecmpfh",
        },
      ],
    },
    highlights: [
      "Blocage réseau et nettoyage cosmétique",
      "Filtres personnalisés avancés",
      "Très faible consommation de mémoire",
    ],
    requirements: [
      "Firefox récent pour uBlock Origin",
      "Chrome ou Edge récents pour uBlock Origin Lite",
      "Aucun compte à créer",
    ],
  },
];

export const installSteps = [
  {
    title: "Choisissez un projet",
    description: "Comparez la licence, les plateformes prises en charge et l'activité du dépôt avant de vous lancer.",
  },
  {
    title: "Passez par la source officielle",
    description: "Téléchargez uniquement depuis le site du projet ou son dépôt GitHub / F-Droid, jamais depuis un miroir inconnu.",
  },
  {
    title: "Activez vos listes",
    description: "Sélectionnez les listes de filtres recommandées, puis ajustez-les à votre usage et à votre confort.",
  },
];
