import { cn } from '@/lib/utils';

type GlassCardProps = {
  children: React.ReactNode;
  className?: string;
};

export function GlassCard({ children, className }: GlassCardProps) {
  return (
    <div
      className={cn(
        'rounded-3xl border border-white/10 bg-surface/70 shadow-glass backdrop-blur-xl',
        'before:pointer-events-none before:absolute before:inset-px before:rounded-[calc(1.5rem-1px)] before:bg-gradient-to-br before:from-white/10 before:to-transparent',
        'relative overflow-hidden',
        className,
      )}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
}
