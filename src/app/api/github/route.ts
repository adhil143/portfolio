import { cacheLife } from "next/cache";

const GITHUB_USER = "adhil143";

interface GitHubUserResponse {
  login: string;
  name: string | null;
  bio: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  location: string | null;
  blog: string | null;
  created_at: string;
}

interface GitHubRepoResponse {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  homepage: string | null;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
  topics?: string[];
}

interface GitHubEventResponse {
  id: string;
  type: string;
  created_at: string;
  repo: {
    name: string;
  };
}

async function fetchGitHubSnapshot() {
  "use cache";
  cacheLife("minutes");

  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "adhil-portfolio-app",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const [userRes, reposRes, eventsRes] = await Promise.all([
    fetch(`https://api.github.com/users/${GITHUB_USER}`, { headers }),
    fetch(
      `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`,
      { headers }
    ),
    fetch(`https://api.github.com/users/${GITHUB_USER}/events/public?per_page=12`, {
      headers,
    }),
  ]);

  if (!userRes.ok || !reposRes.ok) {
    throw new Error(
      `GitHub API returned status ${userRes.status}/${reposRes.status}`
    );
  }

  const user = (await userRes.json()) as GitHubUserResponse;
  const repos = (await reposRes.json()) as GitHubRepoResponse[];
  const events = eventsRes.ok
    ? ((await eventsRes.json()) as GitHubEventResponse[])
    : [];

  const ownRepos = repos.filter((repo) => !repo.fork);

  const languageCounts: Record<string, number> = {};
  let totalStars = 0;
  let totalForks = 0;

  for (const repo of ownRepos) {
    totalStars += repo.stargazers_count;
    totalForks += repo.forks_count;
    if (repo.language) {
      languageCounts[repo.language] = (languageCounts[repo.language] || 0) + 1;
    }
  }

  const languages = Object.entries(languageCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, count]) => ({ name, count }));

  return {
    profile: {
      login: user.login,
      name: user.name || "Adhil",
      bio: user.bio,
      avatarUrl: user.avatar_url,
      htmlUrl: user.html_url,
      publicRepos: user.public_repos,
      followers: user.followers,
      following: user.following,
      location: user.location,
    },
    stats: {
      totalStars,
      totalForks,
      languages,
    },
    recentRepos: ownRepos.slice(0, 6).map((repo) => ({
      id: repo.id,
      name: repo.name,
      htmlUrl: repo.html_url,
      homepage: repo.homepage,
      description: repo.description,
      language: repo.language,
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      updatedAt: repo.updated_at,
    })),
    recentEvents: events.slice(0, 5).map((ev) => ({
      id: ev.id,
      type: ev.type,
      repo: ev.repo.name,
      createdAt: ev.created_at,
    })),
    fetchedAt: new Date().toISOString(),
  };
}

export async function GET() {
  try {
    const data = await fetchGitHubSnapshot();
    return Response.json(data, { status: 200 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to load GitHub data";
    return Response.json(
      { error: "Unable to reach GitHub API right now.", detail: message },
      { status: 502 }
    );
  }
}

