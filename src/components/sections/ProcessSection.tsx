import { useTranslations } from 'next-intl';
import { RevealWrapper } from '@/components/ui/RevealWrapper';

export function ProcessSection() {
  const t = useTranslations('process');

  return (
    <section style={{ backgroundColor: '#ffffff', padding: '7rem 0' }}>
      <div className="container-g">
        <div style={{ maxWidth: '760px', margin: '0 auto' }}>
          <RevealWrapper>
            <span className="label-tag">{t('label')}</span>
          </RevealWrapper>
          <RevealWrapper delay={1}>
            <h2
              className="font-[family-name:var(--font-display)] font-normal"
              style={{ fontSize: 'clamp(1.8rem, 3.2vw, 3rem)', letterSpacing: '-0.03em', lineHeight: 1.15, color: '#1a1a1a', marginTop: '1.25rem', marginBottom: '2.5rem' }}
            >
              {t('headingA')}<em className="accent-serif">{t('headingB')}</em>
            </h2>
          </RevealWrapper>

          <div className="flex flex-col gap-5">
            {[t('step1'), t('step2')].map((step, i) => (
              <RevealWrapper key={i} delay={(i + 1) as 1 | 2} className="flex gap-5 items-start pb-5 border-b border-[#e2e2e2]">
                <span style={{ color: '#2ECC8A', fontSize: '1.1rem', flexShrink: 0, marginTop: '0.05rem' }}>—</span>
                <p
                  className="font-[family-name:var(--font-body)]"
                  style={{ fontSize: '0.95rem', lineHeight: '1.75', color: '#7a7a7a' }}
                >
                  {step}
                </p>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
