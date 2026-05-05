import Link from 'next/link';
import { siteConfig } from '@/lib/site';

interface LogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export default function Logo({ variant = 'dark', className = '' }: LogoProps) {
  const textColor = variant === 'dark' ? 'text-navy-900' : 'text-white';
  const subColor = variant === 'dark' ? 'text-navy-500' : 'text-navy-200';

  // If a custom logo file is configured in lib/site.ts, use that.
  // Otherwise fall back to the built-in SVG mark.
  const customLogo = siteConfig.logo.src;
  const showText = siteConfig.logo.showText;

  return (
    <Link href="/" className={`flex items-center gap-3 ${className}`}>
      {customLogo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={customLogo}
          alt={siteConfig.logo.alt}
          className="h-11 w-auto object-contain"
        />
      ) : (
        <div className="relative flex h-11 w-11 items-center justify-center rounded-xl gradient-navy shadow-md">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6 text-gold-400"
          >
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
            <path d="M9 7h7" />
            <path d="M9 11h5" />
          </svg>
          <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full gradient-gold ring-2 ring-white" />
        </div>
      )}

      {showText && (siteConfig.logo.brandPrimary || siteConfig.logo.brandSecondary) && (
        <div className="flex flex-col leading-tight">
          {siteConfig.logo.brandPrimary && (
            <span className={`font-serif text-base font-bold tracking-tight ${textColor}`}>
              {siteConfig.logo.brandPrimary}
            </span>
          )}
          {siteConfig.logo.brandSecondary && (
            <span className={`text-xs font-medium uppercase tracking-widest ${subColor}`}>
              {siteConfig.logo.brandSecondary}
            </span>
          )}
        </div>
      )}
    </Link>
  );
}
