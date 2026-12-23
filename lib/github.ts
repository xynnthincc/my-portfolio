export interface GitHubLanguageStat {
  name: string;
  percentage: number;
  color: string;
}

export interface GitHubContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubStatsData {
  login: string;
  name: string;
  avatarUrl: string;
  bio: string | null;
  company: string | null;
  location: string | null;
  blog: string | null;
  publicRepos: number;
  followers: number;
  following: number;
  htmlUrl: string;
  languages: GitHubLanguageStat[];
  contributions: {
    total: number;
    weeks: GitHubContributionDay[][];
  } | null;
}

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178C6",
  JavaScript: "#EAB308",
  Python: "#3572A5",
  PHP: "#6B72B8",
  HTML: "#E34C26",
  CSS: "#7C5CBF",
  Kotlin: "#A97BFF",
  Dart: "#00B4AB",
  Java: "#B07219",
  Go: "#00ADD8",
  "C++": "#F34B7D",
  C: "#6E7681",
  "C#": "#178600",
  Solidity: "#8B8B8B",
  Vue: "#41B883",
  Blade: "#F7523F",
  Shell: "#89E051",
};

interface GitHubUserResponse {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  company: string | null;
  location: string | null;
  blog: string | null;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
}

interface GitHubRepoResponse {
  language: string | null;
  fork: boolean;
}

interface ContributionsApiResponse {
  total?: Record<string, number>;
  contributions?: Array<{
    date: string;
    count: number;
    level: number;
  }>;
}

export async function getGitHubStats(
  username = "xynnthincc"
): Promise<GitHubStatsData | null> {
  try {
    const headers: HeadersInit = {
      Accept: "application/vnd.github+json",
      "User-Agent": "zakii-portfolio",
    };

    const [userRes, reposRes, contribRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`, {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`, {
        next: { revalidate: 3600 },
      }).catch(() => null),
    ]);

    if (!userRes.ok) return null;
    const user = (await userRes.json()) as GitHubUserResponse;

    let languages: GitHubLanguageStat[] = [];
    if (reposRes.ok) {
      const repos = (await reposRes.json()) as GitHubRepoResponse[];
      const counts: Record<string, number> = {};
      for (const repo of repos) {
        if (!repo.fork && repo.language) {
          counts[repo.language] = (counts[repo.language] ?? 0) + 1;
        }
      }
      const totalRepos = Object.values(counts).reduce((a, b) => a + b, 0);
      if (totalRepos > 0) {
        languages = Object.entries(counts)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 6)
          .map(([name, count]) => ({
            name,
            percentage: Math.max(1, Math.round((count / totalRepos) * 100)),
            color: LANGUAGE_COLORS[name] ?? "var(--color-accent)",
          }));
      }
    }

    let contributions: GitHubStatsData["contributions"] = null;
    if (contribRes && contribRes.ok) {
      const json = (await contribRes.json()) as ContributionsApiResponse;
      if (Array.isArray(json.contributions) && json.contributions.length > 0) {
        const total =
          json.total?.lastYear ??
          json.contributions.reduce((sum, day) => sum + day.count, 0);

        const days: GitHubContributionDay[] = json.contributions.map((d) => ({
          date: d.date,
          count: d.count,
          level: Math.min(4, Math.max(0, d.level)) as 0 | 1 | 2 | 3 | 4,
        }));

        // Group into weeks (7 days per column) starting on Sunday
        const weeks: GitHubContributionDay[][] = [];
        for (let i = 0; i < days.length; i += 7) {
          weeks.push(days.slice(i, i + 7));
        }

        contributions = { total, weeks };
      }
    }

    return {
      login: user.login,
      name: user.name || user.login,
      avatarUrl: user.avatar_url,
      bio: user.bio,
      company: user.company,
      location: user.location,
      blog: user.blog ? user.blog.trim() : null,
      publicRepos: user.public_repos,
      followers: user.followers,
      following: user.following,
      htmlUrl: user.html_url,
      languages,
      contributions,
    };
  } catch {
    return null;
  }
}
