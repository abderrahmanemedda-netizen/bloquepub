import { author } from "../data/author";

export interface GithubProfile {
  login: string;
  name: string | null;
  bio: string | null;
  location: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

export interface GithubRepository {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  fork: boolean;
}

export interface GithubOverview {
  profile: GithubProfile;
  repositories: GithubRepository[];
}

async function getJson<T>(url: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal, headers: { Accept: "application/vnd.github+json" } });
  if (!response.ok) throw new Error(`GitHub a répondu ${response.status}`);
  return (await response.json()) as T;
}

export async function loadGithubOverview(signal: AbortSignal): Promise<GithubOverview> {
  const [profile, repositories] = await Promise.all([
    getJson<GithubProfile>(author.apiUser, signal),
    getJson<GithubRepository[]>(author.apiRepos, signal),
  ]);

  return {
    profile,
    repositories: repositories.filter((repository) => !repository.fork).slice(0, 6),
  };
}

export function formatMonth(date: string): string {
  return new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric" }).format(new Date(date));
}
