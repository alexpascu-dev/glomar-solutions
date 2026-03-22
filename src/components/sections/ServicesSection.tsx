import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { RevealWrapper } from '@/components/ui/RevealWrapper';

export function ServicesSection() {
  const t = useTranslations('servicii');

  const features = [
    {
      num: '01.',
      title: t('feature1Title'),
      desc: t('feature1Desc'),
      img: '/brand_assets/images/proiecte/central/CentralBoutique-main.webp',
      alt: 'Central Boutique',
      reverse: false,
    },
    {
      num: '02.',
      title: t('feature2Title'),
      desc: t('feature2Desc'),
      img: '/brand_assets/images/proiecte/icoanei/Icoanei-main.webp',
      alt: 'Icoanei Boutique',
      reverse: true,
    },
    {
      num: '03.',
      title: t('feature3Title'),
      desc: t('feature3Desc'),
      img: '/brand_assets/images/sistem-iluminat/iluminat1.webp',
      alt: 'Sistem de iluminat',
      reverse: false,
    },
  ];

  return (
    <section id="servicii" className="services-section" style={{ backgroundColor: '#f7f4f1' }}>
      <div className="container-g">
        <RevealWrapper className="services-header">
          <span className="label-tag">{t('label')}</span>
          <h2
            className="font-[family-name:var(--font-display)] font-normal"
            style={{ fontSize: 'clamp(2rem, 3.2vw, 3.2rem)', letterSpacing: '-0.03em', lineHeight: 1.1, color: '#1a1a1a', marginTop: '1.25rem' }}
          >
            {t('headingA')}<em className="accent-serif">{t('headingB')}</em>
          </h2>
        </RevealWrapper>

        <div className="features-spine">
          {features.map((f) => (
            <RevealWrapper key={f.num} className={`feature-item${f.reverse ? ' reverse' : ''}`}>
              <div className="feature-text flex flex-col gap-5">
                <span
                  className="font-[family-name:var(--font-display)] font-normal"
                  style={{ fontSize: '1.1rem', color: '#a8a8a8', letterSpacing: '0.05em' }}
                >
                  {f.num}
                </span>
                <h3
                  className="font-[family-name:var(--font-display)] font-normal"
                  style={{ fontSize: 'clamp(1.8rem, 2.8vw, 2.6rem)', letterSpacing: '-0.03em', lineHeight: 1.15, color: '#1a1a1a' }}
                >
                  {f.title}
                </h3>
                <p
                  className="font-[family-name:var(--font-body)]"
                  style={{ fontSize: '0.92rem', lineHeight: '1.8', color: '#7a7a7a', maxWidth: '400px' }}
                >
                  {f.desc}
                </p>
              </div>
              <div className="feature-img-wrap overflow-hidden">
                <div className="relative w-full" style={{ aspectRatio: '4/3' }}>
                  <Image
                    src={f.img}
                    alt={f.alt}
                    fill
                    className="object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.04]"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </div>

      <style>{`
        .services-section { padding: 7rem 0; }
        .services-header { margin-bottom: 4rem; }
        @media (max-width: 768px) {
          .services-section { padding: 3.5rem 0 3rem; }
          .services-header { margin-bottom: 2rem; }
          .feature-item { padding: 2rem 0; gap: 1.5rem; }
        }
      `}</style>
    </section>
  );
}
