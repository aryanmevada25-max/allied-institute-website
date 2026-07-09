import { cn } from '@/lib/utils';

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  headingId?: string;
};

export function SectionHeading({ eyebrow, title, description, className, headingId }: SectionHeadingProps) {
  return (
    <div className={cn('max-w-3xl', className)}>
      {eyebrow ? (
        <p className="text-xs font-extrabold uppercase tracking-[0.28em] text-accentGold sm:tracking-[0.32em]">{eyebrow}</p>
      ) : null}
      <h2 id={headingId} className="mt-4 text-balance font-display text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description ? <p className="mt-5 text-base leading-8 text-gray md:text-lg">{description}</p> : null}
    </div>
  );
}
