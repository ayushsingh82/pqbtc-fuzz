import { GithubMark } from "./icons/GithubMark";

const REPO_URL = "https://github.com/ayushsingh82/pqbtc-fuzz";

export function Footer() {
  return (
    <footer className="border-t border-box-border px-6 py-6 sm:px-8">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 text-xs text-box-text-muted">
        <span className="font-mono text-box-text">pqbtc-fuzz</span>
        <a
          href={REPO_URL}
          target="_blank"
          rel="noreferrer"
          aria-label="pqbtc-fuzz on GitHub"
          className="flex items-center gap-1.5 text-box-text-muted transition-colors hover:text-highlight"
        >
          <GithubMark className="h-4 w-4" />
          <span>GitHub</span>
        </a>
      </div>
    </footer>
  );
}
