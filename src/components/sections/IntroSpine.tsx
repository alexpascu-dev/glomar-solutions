import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { RevealWrapper } from '@/components/ui/RevealWrapper';

const FEATURES = [
  {
    num: '01.',
    key: 'feature1' as const,
    descKey: 'feature1Desc' as const,
    img: '/brand_assets/images/proiecte/arcadiei/Arcadiei-main.webp',
    alt: 'Arcadiei Residence',
  },
  {
    num: '02.',
    key: 'feature2' as const,
    descKey: 'feature2Desc' as const,
    img: '/brand_assets/images/proiecte/icoanei/Icoanei-main.webp',
    alt: 'Icoanei Boutique',
  },
  {
    num: '03.',
    key: 'feature3' as const,
    descKey: 'feature3Desc' as const,
    img: '/brand_assets/images/sistem-iluminat/iluminat1.webp',
    alt: 'Instalații complete',
  },
];

export function IntroSpine() {
  const t = useTranslations('introSpine');

  return (
    <section style={{ backgroundColor: '#ffffff', padding: '6rem 0 7rem' }}>
      <div className="container-g">

        {/* Top: label + heading + description */}
        <RevealWrapper>
          <span className="label-tag mb-5">{t('label')}</span>
        </RevealWrapper>

        <RevealWrapper delay={1}>
          <h2
            className="font-[family-name:var(--font-display)] font-normal italic"
            style={{
              fontSize: 'clamp(2rem, 3.6vw, 3.6rem)',
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
              color: '#2ECC8A',
              marginTop: '1rem',
              marginBottom: '1.5rem',
            }}
          >
            {t('tagline')}
          </h2>
        </RevealWrapper>

        <RevealWrapper delay={2}>
          <p
            className="font-[family-name:var(--font-body)]"
            style={{
              fontSize: '0.95rem',
              lineHeight: '1.8',
              color: '#7a7a7a',
              maxWidth: '560px',
            }}
          >
            {t('description')}
          </p>
        </RevealWrapper>

        {/* Bottom: 3 numbered feature callouts */}
        <div className="intro-spine-features">
          {FEATURES.map((f, i) => (
            <RevealWrapper key={f.num} delay={(i % 3) as 0 | 1 | 2 | 3}>
              <div className="flex flex-col gap-4">
                {/* Number */}
                <span
                  className="font-[family-name:var(--font-display)] font-normal"
                  style={{ fontSize: '0.9rem', color: '#a8a8a8', letterSpacing: '0.06em' }}
                >
                  {f.num}
                </span>

                {/* Square thumbnail */}
                <div
                  className="relative overflow-hidden"
                  style={{ aspectRatio: '1/1', width: '100%', minHeight: '200px' }}
                >
                  <Image
                    src={f.img}
                    alt={f.alt}
                    fill
                    loading="eager"
                    className="object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.04]"
                    sizes="(max-width: 768px) 100vw, 30vw"
                  />
                  {/* Gradient overlay */}
                  <div
                    className="absolute inset-0"
                    style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.35) 0%, transparent 55%)' }}
                  />
                </div>

                {/* Title */}
                <h3
                  className="font-[family-name:var(--font-display)] font-normal"
                  style={{
                    fontSize: 'clamp(1.15rem, 1.6vw, 1.5rem)',
                    letterSpacing: '-0.02em',
                    lineHeight: 1.2,
                    color: '#1a1a1a',
                    marginTop: '0.25rem',
                  }}
                >
                  {t(f.key)}
                </h3>

                {/* Description */}
                <p
                  className="font-[family-name:var(--font-body)]"
                  style={{ fontSize: '0.88rem', lineHeight: '1.7', color: '#7a7a7a' }}
                >
                  {t(f.descKey)}
                </p>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
