import { useState, useEffect } from 'react';
import { GitHubRepoItem } from '../types/portfolio';
import { fallbackGitHubRepos } from '../data/githubRepos';

export function useGitHubRepos(username: string) {
  const [repos, setRepos] = useState<GitHubRepoItem[]>(fallbackGitHubRepos);
  const [loading, setLoading] = useState<boolean>(true);
  const [isFallback, setIsFallback] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // If username is empty or placeholder, use fallback immediately
    if (!username || username === 'YOUR_GITHUB_USERNAME') {
      setRepos(fallbackGitHubRepos);
      setLoading(false);
      setIsFallback(true);
      return;
    }

    let isMounted = true;
    setLoading(true);
    setError(null);

    async function fetchRepos() {
      try {
        const response = await fetch(
          `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=6`,
          {
            headers: {
              Accept: 'application/vnd.github.v3+json',
            },
          }
        );

        if (!response.ok) {
          throw new Error(`GitHub API returned status ${response.status}`);
        }

        const data: GitHubRepoItem[] = await response.json();
        if (isMounted) {
          // Sort by stars + recency
          const sorted = data.sort((a, b) => b.stargazers_count - a.stargazers_count);
          setRepos(sorted);
          setIsFallback(false);
          setLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          console.warn('Using fallback GitHub repos due to fetch issue:', err);
          setRepos(fallbackGitHubRepos);
          setIsFallback(true);
          setError(err instanceof Error ? err.message : 'Failed to fetch repositories');
          setLoading(false);
        }
      }
    }

    fetchRepos();

    return () => {
      isMounted = false;
    };
  }, [username]);

  return { repos, loading, isFallback, error };
}
