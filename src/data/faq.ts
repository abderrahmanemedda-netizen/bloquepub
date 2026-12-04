export const faqCategories = [
  "Toutes",
  "Installation",
  "Fonctionnement",
  "Confidentialité",
  "Licence et projet",
] as const;

export type FaqCategory = (typeof faqCategories)[number];

export interface FaqItem {
  question: string;
  answer: string;
  category: Exclude<FaqCategory, "Toutes">;
}

export const faqs: FaqItem[] = [
  {
    category: "Installation",
    question: "Rempart est-il réellement gratuit ?",
    answer:
      "Oui. Le cœur du produit est gratuit, sans publicité et sans limite de durée. Les offres payantes financent le développement et ajoutent la synchronisation, les profils multiples et le support prioritaire. Vous pouvez aussi compiler le logiciel vous-même depuis les sources.",
  },
  {
    category: "Installation",
    question: "Quelles plateformes sont prises en charge ?",
    answer:
      "Windows, macOS, GNU/Linux, Android, iOS ainsi que les navigateurs Chrome, Firefox et Edge via une extension. Cette vitrine ne distribue qu'un seul fichier : l'application Windows Rempart, qui est ce site lui-même, servi hors ligne. Les bloqueurs, eux, se téléchargent directement depuis les sources officielles de projets libres réels.",
  },
  {
    category: "Installation",
    question: "Faut-il des droits administrateur ?",
    answer:
      "Sur ordinateur, l'installation crée un service système pour filtrer toutes les applications : des droits administrateur sont donc demandés une seule fois. L'extension de navigateur, elle, s'installe sans privilèges particuliers.",
  },
  {
    category: "Fonctionnement",
    question: "Pourquoi certaines publicités passent-elles encore ?",
    answer:
      "Un site peut servir ses publicités depuis le même domaine que son contenu. Dans ce cas, aucune liste générique ne peut le bloquer sans casser le site. Utilisez le bouton « Signaler » pour proposer une règle, ou créez un filtre personnalisé en deux clics.",
  },
  {
    category: "Fonctionnement",
    question: "Rempart ralentit-il la navigation ?",
    answer:
      "Non : le moteur de filtrage répond en moins d'une milliseconde. En bloquant les scripts de publicité et de mesure d'audience, Rempart accélère même l'affichage de la majorité des sites.",
  },
  {
    category: "Fonctionnement",
    question: "Que se passe-t-il si un site refuse de s'afficher ?",
    answer:
      "Certains éditeurs détectent les bloqueurs et affichent un mur d'attente. Vous pouvez désactiver Rempart pour ce site depuis le tableau de bord, en un clic. Le réglage est mémorisé uniquement sur votre appareil.",
  },
  {
    category: "Fonctionnement",
    question: "Peut-on utiliser Rempart en mode privé ?",
    answer:
      "Oui. Ajoutez simplement l'extension à la liste des extensions autorisées en navigation privée, puis choisissez les listes à appliquer dans ce mode.",
  },
  {
    category: "Confidentialité",
    question: "Quelles données Rempart collecte-t-il ?",
    answer:
      "Aucune. Pas de compte, pas d'identifiant unique, pas de rapport d'usage. Les statistiques de blocage restent dans une base locale sur votre appareil et vous pouvez les effacer à tout moment.",
  },
  {
    category: "Confidentialité",
    question: "Le filtrage passe-t-il par un serveur distant ?",
    answer:
      "Non. Sur les ordinateurs, le filtrage est entièrement local. Sur Android, la protection utilise un VPN local : tout le trafic reste sur l'appareil, aucune donnée n'est envoyée vers l'extérieur.",
  },
  {
    category: "Confidentialité",
    question: "Les mises à jour de listes sont-elles sûres ?",
    answer:
      "Les listes sont téléchargées par HTTPS et vérifiées par signature avant application. Vous pouvez aussi épingler une version précise et désactiver les mises à jour automatiques.",
  },
  {
    category: "Licence et projet",
    question: "Sous quelle licence Rempart est-il publié ?",
    answer:
      "L'essentiel du code est distribué sous licence GNU GPL-3.0 : vous pouvez l'utiliser, l'étudier, le modifier et le redistribuer, à condition de conserver la même licence pour les œuvres dérivées.",
  },
  {
    category: "Licence et projet",
    question: "Puis-je participer au projet ?",
    answer:
      "Oui. Le projet accepte les contributions de code, de traduction, de documentation et de listes de filtres. La page « Le projet » détaille le processus : discussion préalable, petite fusion, revue par deux personnes.",
  },
  {
    category: "Licence et projet",
    question: "Ce site est-il le site officiel de Rempart ?",
    answer:
      "Non : il s'agit d'un travail individuel réalisé dans le cadre du module Logiciel libre. La marque Rempart et ses offres sont des éléments de démonstration ; la page Téléchargement renvoie en revanche vers les sites officiels de vrais projets libres (AdGuard Home, AdAway, uBlock Origin, AdGuard pour iOS).",
  },
  {
    category: "Licence et projet",
    question: "Comment signaler un problème de sécurité ?",
    answer:
      "Écrivez-moi via la page Contact avec le sujet « Sécurité ». Les rapports responsables sont traités de manière confidentielle, avec un délai de réponse cible de 72 heures.",
  },
];
