import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';

export function Footer() {
  const t = useTranslations('footer');
  const locale = useLocale();

  return (
    <footer style={{ backgroundColor: '#1a1a1a' }} className="pt-16 pb-8">
      <style>{`
        .footer-link { color: rgba(255,255,255,0.38); transition: color 200ms; }
        .footer-link:hover { color: rgba(255,255,255,0.75); }
      `}</style>
      <div className="container-g">
        <div
          className="grid gap-12 pb-12"
          style={{
            gridTemplateColumns: 'repeat(3, 1fr)',
            borderBottom: '1px solid rgba(255,255,255,0.10)',
          }}
        >
          {/* Brand column */}
          <div className="flex flex-col gap-5 col-span-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand_assets/glomar-fin-white-logo.png"
              alt="Glomar Solutions"
              style={{ height: 'auto', width: 'auto', maxWidth: '160px' }}
            />
            <p
              className="font-[family-name:var(--font-body)] text-sm leading-relaxed max-w-xs"
              style={{ color: 'rgba(255,255,255,0.32)' }}
            >
              {t('description')}
            </p>
            <div className="flex flex-col gap-2 mt-2">
              <p
                className="font-[family-name:var(--font-body)] text-[0.65rem] tracking-[0.18em] uppercase"
                style={{ color: 'rgba(255,255,255,0.22)' }}
              >
                Protecția consumatorului
              </p>
            <div className="flex gap-4 items-center">
              <a
                href="https://anpc.ro/ce-este-sal/"
                target="_blank"
                rel="noopener noreferrer"
                className="opacity-70 hover:opacity-100 transition-opacity duration-200"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/brand_assets/anpc-sal.png"
                  alt="ANPC SAL — Soluționarea Alternativă a Litigiilor"
                  style={{ height: '35px', width: 'auto' }}
                />
              </a>
              <a
                href="https://consumer-redress.ec.europa.eu/site-relocation_en?event=main.home2.show&lng=RO"
                target="_blank"
                rel="noopener noreferrer"
                className="opacity-70 hover:opacity-100 transition-opacity duration-200"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/brand_assets/anpc-sol.png"
                  alt="ANPC SOL — Soluționarea Online a Litigiilor"
                  style={{ height: '35px', width: 'auto' }}
                />
              </a>
            </div>
            </div>
          </div>

          {/* Nav column */}
          <div className="flex flex-col gap-4">
            <p
              className="font-[family-name:var(--font-body)] text-[0.65rem] tracking-[0.2em] uppercase font-medium"
              style={{ color: 'rgba(255,255,255,0.22)' }}
            >
              {t('navLabel')}
            </p>
            <nav className="flex flex-col gap-3">
              {[
                { href: `/${locale}/#despre`, label: t('link1') },
                { href: `/${locale}/#servicii`, label: t('link2') },
                { href: `/${locale}/#proiecte`, label: t('link3') },
                { href: `/${locale}/#contact`, label: t('link4') },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="footer-link font-[family-name:var(--font-body)] text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p
            className="font-[family-name:var(--font-body)] text-xs"
            style={{ color: 'rgba(255,255,255,0.20)' }}
          >
            {t('copyright')}
          </p>
          <nav className="flex gap-5 flex-wrap">
            <Link
              href={`/${locale}/termeni`}
              className="footer-link font-[family-name:var(--font-body)] text-xs"
            >
              {t('linkTermeni')}
            </Link>
            <Link
              href={`/${locale}/confidentialitate`}
              className="footer-link font-[family-name:var(--font-body)] text-xs"
            >
              {t('linkConfidentialitate')}
            </Link>
            <Link
              href={`/${locale}/cookie`}
              className="footer-link font-[family-name:var(--font-body)] text-xs"
            >
              {t('linkCookie')}
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
