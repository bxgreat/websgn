interface Crumb {
  href?: string;
  label: string;
}

interface AdminPageHeaderProps {
  title: string;
  description?: string;
  breadcrumbs?: Crumb[];
  actions?: React.ReactNode;
}

import Link from 'next/link';

export default function AdminPageHeader({
  title,
  description,
  breadcrumbs,
  actions,
}: AdminPageHeaderProps) {
  return (
    <header className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-2">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-navy-500">
              {breadcrumbs.map((c, i) => (
                <li key={i} className="flex items-center gap-1.5">
                  {c.href ? (
                    <Link href={c.href} className="hover:text-gold-600">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-navy-700">{c.label}</span>
                  )}
                  {i < breadcrumbs.length - 1 && (
                    <span className="text-navy-300">/</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <h1 className="font-serif text-2xl font-bold text-navy-900 md:text-3xl">
          {title}
        </h1>
        {description && (
          <p className="mt-1.5 text-sm text-navy-600 md:text-base">{description}</p>
        )}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </header>
  );
}
