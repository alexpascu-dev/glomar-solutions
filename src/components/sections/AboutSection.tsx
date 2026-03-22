import { useTranslations } from 'next-intl';
import { RevealWrapper } from '@/components/ui/RevealWrapper';

export function AboutSection() {
  const t = useTranslations('about');

  return (
    <section
      id="despre"
      className="about-section"
      style={{
        background: 'linear-gradient(to bottom, #f2ede8 0%, #ffffff 80px)',
        borderTop: '1px solid #ddd8d2',
      }}
    >
      <div className="container-g">
        <RevealWrapper>
          <span className="label-tag mb-8">{t('label')}</span>
        </RevealWrapper>

        <div
          className="about-split grid gap-12 items-start"
          style={{ gridTemplateColumns: '45fr 55fr' }}
        >
          {/* Left — heading */}
          <RevealWrapper delay={1}>
            <h2
              className="about-heading font-[family-name:var(--font-display)] font-normal"
              style={{
                fontSize: 'clamp(2rem, 3.6vw, 3.6rem)',
                letterSpacing: '-0.03em',
                lineHeight: 1.1,
                color: '#1a1a1a',
                paddingTop: '0.5rem',
              }}
            >
              {t('headingA')}<em className="accent-serif">{t('headingB')}</em>
            </h2>
          </RevealWrapper>

          {/* Right — two body paragraphs */}
          <div className="about-paras grid gap-8 md:grid-cols-2">
            <RevealWrapper delay={2}>
              <p
                className="font-[family-name:var(--font-body)]"
                style={{ fontSize: '0.95rem', lineHeight: '1.8', color: '#7a7a7a' }}
              >
                {t('para1')}
              </p>
            </RevealWrapper>
            <RevealWrapper delay={3}>
              <p
                className="font-[family-name:var(--font-body)]"
                style={{ fontSize: '0.95rem', lineHeight: '1.8', color: '#7a7a7a' }}
              >
                {t('para2')}
              </p>
            </RevealWrapper>
          </div>
        </div>
      </div>

      <style>{`
        .about-section { padding: 7rem 0; }
        @media (max-width: 768px) {
          .about-section { padding: 3.5rem 0 3rem; }
          .about-split { grid-template-columns: 1fr !important; gap: 1.75rem !important; }
          .about-heading { font-size: clamp(1.9rem, 8vw, 2.6rem) !important; padding-top: 0 !important; }
          .about-paras { grid-template-columns: 1fr !important; gap: 1.25rem !important; }
        }
      `}</style>
    </section>
  );
}
