import { desktopApp } from "./desktopApp";

const handle = "abderrahmanemedda-netizen";

export const author = {
  name: "Abderrahmane Medda",
  handle,
  level: "Licence 1 — Mathématiques & Informatique",
  school: "École Supérieure des Sciences et Technologies, Alger",
  schoolShort: "ESST Alger",
  schoolUrl: "https://esst-sup.com/",
  focus: "Développement web et logiciels libres",
  profile: `https://github.com/${handle}`,
  profileRepo: `https://github.com/${handle}/${handle}`,
  repositories: `https://github.com/${handle}?tab=repositories`,
  project: desktopApp.repository,
  releases: desktopApp.releases,
  issues: `${desktopApp.repository}/issues`,
  apiUser: `https://api.github.com/users/${handle}`,
  apiRepos: `https://api.github.com/users/${handle}/repos?per_page=10&sort=pushed`,
};
