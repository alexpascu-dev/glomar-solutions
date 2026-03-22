import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { RevealWrapper } from '@/components/ui/RevealWrapper';

export function DarkCTA() {
  const t = useTranslations('darkCta');

  return (
    <section
      id="dark-cta"
      className="relative overflow-hidden flex items-center"
      style={{ minHeight: '65vh' }}
    >
      {/* Background image */}
      <Image
        src="/brand_assets/images/proiecte/central/CentralBoutique-main.webp"
        alt=""
        fill
        className="object-cover object-center"
        sizes="100vw"
      />
      {/* Overlay */}
      <div className="absolute inset-0" style={{ backgroundColor: 'rgba(20,20,18,0.45)' }} />

      {/* Content */}
      <div className="container-g relative z-10 py-20">
        <RevealWrapper>
          <span className="label-tag" style={{ color: 'rgba(255,255,255,0.4)' }}>
            {t('label')}
          </span>
        </RevealWrapper>

        <RevealWrapper delay={1}>
          <h2
            className="font-[family-name:var(--font-body)] font-light text-white"
            style={{ fontSize: 'clamp(2.2rem, 5vw, 4.8rem)', lineHeight: 1.1, marginTop: '1.25rem', marginBottom: '1.5rem' }}
          >
            {t('headingA')}<em className="accent-serif" style={{ fontSize: 'clamp(2.4rem, 5.5vw, 5.2rem)' }}>{t('headingB')}</em>
          </h2>
        </RevealWrapper>

        <RevealWrapper delay={2}>
          <p
            className="font-[family-name:var(--font-body)]"
            style={{ fontSize: '0.95rem', lineHeight: '1.8', color: 'rgba(255,255,255,0.6)', maxWidth: '520px', marginBottom: '2.5rem' }}
          >
            {t('description')}
          </p>
        </RevealWrapper>

      </div>
    </section>
  );
}
