import { useEffect, useState } from "react";
import {
  getGitHubActivity,
  peekGitHubActivity,
  type GitHubActivityData,
} from "@/lib/githubData";

interface GitHubActivityState {
  data: GitHubActivityData | null;
  loading: boolean;
  error: string | null;
}

export function useGitHubActivity(): GitHubActivityState {
  const [state, setState] = useState<GitHubActivityState>(() => {
    const cached = peekGitHubActivity();
    if (cached?.fresh) {
      return { data: cached.data, loading: false, error: null };
    }
    return { data: cached?.data ?? null, loading: true, error: null };
  });

  useEffect(() => {
    let active = true;

    // Resolves synchronously from cache when it is still fresh, so no network
    // request is made within the 3-hour TTL.
    getGitHubActivity()
      .then(({ data }) => {
        if (active) {
          setState({ data, loading: false, error: null });
        }
      })
      .catch((error: unknown) => {
        if (!active) return;
        console.warn("GitHub activity data could not be loaded.", error);
        setState((previous) => ({
          data: previous.data,
          loading: false,
          error: "GitHub activity is temporarily unavailable. Please check back later.",
        }));
      });

    return () => {
      active = false;
    };
  }, []);

  return state;
}
