export function Badge({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <span className={`inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full ${className}`}>{children}</span>;
}