import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import { BackgroundPaths } from '@/components/ui/background-paths';

export async function generateStaticParams() {
  return [{ locale: 'ro' }, { locale: 'en' }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'confidentialitate' });
  return { title: t('meta.title'), description: t('meta.description') };
}

export default async function ConfidentialitatePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'confidentialitate' });

  const sections = [
    { title: t('s1Title'), body: t('s1Body') },
    { title: t('s2Title'), body: t('s2Body') },
    { title: t('s3Title'), body: t('s3Body') },
    { title: t('s4Title'), body: t('s4Body') },
    { title: t('s5Title'), body: t('s5Body') },
    { title: t('s6Title'), body: t('s6Body') },
    { title: t('s7Title'), body: t('s7Body') },
    { title: t('s8Title'), body: t('s8Body') },
    { title: t('s9Title'), body: t('s9Body') },
    { title: t('s10Title'), body: t('s10Body') },
    { title: t('s11Title'), body: t('s11Body') },
  ];

  return (
    <div style={{ paddingTop: '4.5rem', backgroundColor: '#2a2d30', minHeight: '100vh', position: 'relative' }}>
      <BackgroundPaths />
      {/* Header */}
      <section style={{ padding: '5rem 0 3rem', borderBottom: '1px solid rgba(255,255,255,0.08)', position: 'relative', zIndex: 1 }}>
        <div className="container-g" style={{ maxWidth: '820px' }}>
          <span
            className="block font-[family-name:var(--font-body)] text-[0.65rem] tracking-[0.2em] uppercase font-medium mb-4"
            style={{ color: '#2ECC8A' }}
          >
            {t('lastUpdated')}
          </span>
          <h1
            className="font-[family-name:var(--font-display)] font-normal text-white"
            style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', letterSpacing: '-0.03em', lineHeight: 1.05 }}
          >
            {t('pageTitle')}
          </h1>
        </div>
      </section>

      {/* Sections */}
      <section style={{ padding: '4rem 0', position: 'relative', zIndex: 1 }}>
        <div className="container-g" style={{ maxWidth: '820px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            {sections.map((s, i) => (
              <div key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '2.5rem' }}>
                <h2
                  className="font-[family-name:var(--font-display)] font-normal"
                  style={{ fontSize: '1.5rem', color: '#fff', marginBottom: '1rem', letterSpacing: '-0.02em' }}
                >
                  {s.title}
                </h2>
                <p
                  className="font-[family-name:var(--font-body)] whitespace-pre-line"
                  style={{ fontSize: '0.95rem', lineHeight: '1.85', color: 'rgba(255,255,255,0.50)' }}
                >
                  {s.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Back link */}
      <section style={{ padding: '2rem 0 5rem', position: 'relative', zIndex: 1 }}>
        <div className="container-g">
          <Link href={`/${locale}`} className="circle-btn">
            <span className="circle-btn__ring" style={{ transform: 'rotate(180deg)' }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M4 12L12 4M12 4H5.5M12 4V10.5" stroke="#2ECC8A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
            <span className="circle-btn__label" style={{ color: 'rgba(255,255,255,0.55)' }}>
              {t('backLink')}
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}
