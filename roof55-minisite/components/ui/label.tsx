export function Label({ htmlFor, children, className = "" }: { htmlFor?: string; className?: string; children: React.ReactNode }) {
  return <label htmlFor={htmlFor} className={`text-sm text-white/70 ${className}`}>{children}</label>;
}