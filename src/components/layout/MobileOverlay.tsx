'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { useRouter, usePathname } from 'next/navigation';

interface MobileOverlayProps {
  open: boolean;
  onClose: () => void;
}

export function MobileOverlay({ open, onClose }: MobileOverlayProps) {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  function switchLocale() {
    const next = locale === 'ro' ? 'en' : 'ro';
    const newPath = pathname.replace(`/${locale}`, `/${next}`);
    router.push(newPath);
    onClose();
  }

  const navLinks = [
    { href: `/${locale}/#despre`, label: t('despre'), index: 0 },
    { href: `/${locale}/#servicii`, label: t('servicii'), index: 1 },
    { href: `/${locale}/#proiecte`, label: t('proiecte'), index: 2 },
    { href: `/${locale}/#contact`, label: t('contact'), index: 3 },
  ];

  return (
    <>
      <style>{`
        @keyframes menuSlideIn {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .mobile-nav-link {
          opacity: 0;
          animation: menuSlideIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .mobile-nav-link-0 { animation-delay: 0.18s; }
        .mobile-nav-link-1 { animation-delay: 0.26s; }
        .mobile-nav-link-2 { animation-delay: 0.34s; }
        .mobile-nav-link-3 { animation-delay: 0.42s; }
        .mobile-overlay-footer {
          opacity: 0;
          animation: menuSlideIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.52s forwards;
        }
        .mobile-link-line::after {
          content: '';
          display: block;
          height: 1px;
          background: rgba(46,204,138,0.18);
          margin-top: 0.15em;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .mobile-link-line:hover::after,
        .mobile-link-line:focus-visible::after {
          transform: scaleX(1);
        }
      `}</style>

      <div
        aria-hidden={!open}
        aria-modal={open}
        role="dialog"
        className="fixed inset-0 z-[100] flex flex-col"
        style={{
          backgroundColor: '#12110f',
          transform: open ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
          /* subtle noise texture via SVG data-uri */
          backgroundImage: `
            radial-gradient(ellipse 80% 60% at 110% 10%, rgba(46,204,138,0.07) 0%, transparent 60%),
            radial-gradient(ellipse 60% 70% at -10% 90%, rgba(46,204,138,0.04) 0%, transparent 60%),
            url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")
          `,
        }}
      >
        {/* Top bar */}
        <div
          className="container-g flex items-center justify-between"
          style={{ height: '4.5rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
        >
          <Link href={`/${locale}/`} onClick={onClose}>
            {/* White-tinted logo for dark bg */}
            <Image
              src="/brand_assets/glomar.png"
              alt="Glomar Solutions"
              width={130}
              height={36}
              className="h-9 w-auto"
              style={{ filter: 'brightness(0) invert(1)' }}
            />
          </Link>

          {/* Close — animated X */}
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="cursor-pointer relative w-9 h-9 flex items-center justify-center rounded-full"
            style={{ border: '1px solid rgba(255,255,255,0.12)' }}
          >
            <span
              style={{
                display: 'block',
                position: 'absolute',
                width: 18,
                height: 1.5,
                background: '#ffffff',
                transform: 'rotate(45deg)',
              }}
            />
            <span
              style={{
                display: 'block',
                position: 'absolute',
                width: 18,
                height: 1.5,
                background: '#ffffff',
                transform: 'rotate(-45deg)',
              }}
            />
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex-1 flex flex-col justify-center container-g" style={{ gap: '0.1rem', paddingBottom: '3rem' }}>
          {navLinks.map((link) => (
            <div
              key={link.href}
              className={`mobile-nav-link mobile-nav-link-${link.index}`}
              style={open ? undefined : { animationPlayState: 'paused' }}
            >
              <Link
                href={link.href}
                onClick={onClose}
                className="mobile-link-line group block py-3 font-[family-name:var(--font-display)] font-normal"
                style={{
                  fontSize: 'clamp(2rem, 9vw, 2.6rem)',
                  color: '#f0ede8',
                  letterSpacing: '-0.03em',
                  lineHeight: 1.15,
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#2ECC8A')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#f0ede8')}
              >
                <span
                  style={{
                    display: 'inline-block',
                    transition: 'transform 0.3s cubic-bezier(0.22,1,0.36,1)',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateX(6px)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateX(0)')}
                >
                  {link.label}
                </span>
              </Link>
              {/* divider */}
              <div style={{ height: 1, background: 'rgba(255,255,255,0.06)' }} />
            </div>
          ))}
        </nav>

        {/* Footer row */}
        <div
          className="mobile-overlay-footer container-g pb-16 flex items-center justify-between"
          style={open ? undefined : { animationPlayState: 'paused' }}
        >
          <button
            onClick={switchLocale}
            aria-label={`Switch to ${locale === 'ro' ? 'English' : 'Romanian'}`}
            className="cursor-pointer flex items-center gap-3 font-[family-name:var(--font-body)] text-[0.75rem] tracking-[0.18em] uppercase font-medium"
            style={{ color: 'rgba(255,255,255,0.55)' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#2ECC8A')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 36,
                height: 36,
                borderRadius: '50%',
                border: '1px solid rgba(255,255,255,0.25)',
                fontSize: '0.65rem',
                letterSpacing: '0.08em',
                flexShrink: 0,
              }}
            >
              {locale === 'ro' ? 'EN' : 'RO'}
            </span>
            <span>{locale === 'ro' ? 'English' : 'Română'}</span>
          </button>

          <span
            className="font-[family-name:var(--font-body)] text-[0.6rem] tracking-[0.12em] uppercase"
            style={{ color: 'rgba(255,255,255,0.2)' }}
          >
            Glomar Solutions
          </span>
        </div>
      </div>
    </>
  );
}
