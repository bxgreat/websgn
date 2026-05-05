import Link from 'next/link';

interface Crumb {
  href?: string;
  label: string;
}

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs?: Crumb[];
}

export default function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden gradient-navy text-white">
      <div className="absolute inset-0 pattern-dots opacity-30" aria-hidden />
      <div
        className="absolute -top-24 right-0 h-72 w-72 rounded-full bg-gold-500/15 blur-3xl"
        aria-hidden
      />
      <div className="relative container-custom py-16 md:py-24">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-navy-200">
              {breadcrumbs.map((c, i) => (
                <li key={i} className="flex items-center gap-2">
                  {c.href ? (
                    <Link href={c.href} className="hover:text-gold-400">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-gold-400">{c.label}</span>
                  )}
                  {i < breadcrumbs.length - 1 && (
                    <span className="text-navy-400">/</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        {eyebrow && (
          <span className="badge !bg-white/10 !text-gold-300 !ring-gold-500/30">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
            {eyebrow}
          </span>
        )}
        <h1 className="mt-4 font-serif text-4xl font-bold leading-tight text-balance md:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-navy-100 md:text-lg">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
