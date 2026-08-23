import { GithubMark } from "./icons/GithubMark";

export function Footer() {
  return (
    <footer className="border-t border-box-border px-6 py-6 sm:px-8">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 text-xs text-box-text-muted">
        <span className="font-mono text-box-text">pqbtc-fuzz</span>
        <GithubMark className="h-4 w-4 text-box-text-muted" />
      </div>
    </footer>
  );
}
