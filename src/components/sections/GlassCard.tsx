interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
}

export function GlassCard({ children, className = "" }: GlassCardProps) {
  return (
    <div
      className={`glass p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${className}`}
      style={{ borderRadius: "var(--radius)" }}
    >
      {children}
    </div>
  );
}
