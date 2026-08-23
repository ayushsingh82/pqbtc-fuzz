export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-highlight">
      {children}
    </div>
  );
}
