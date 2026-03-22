'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { RevealWrapper } from '@/components/ui/RevealWrapper';

const LEFT_IMAGES = [
  {
    src: '/brand_assets/images/proiecte/arcadiei/Arcadiei1.webp',
    alt: 'Arcadiei Residence',
  },
  {
    src: '/brand_assets/images/proiecte/central/interior/central2t.webp',
    alt: 'Central Boutique — interior',
  },
  {
    src: '/brand_assets/images/proiecte/icoanei/Icoanei2.jpg',
    alt: 'Icoanei Boutique Apartments',
  },
  {
    src: '/brand_assets/images/proiecte/central/interior/central5.webp',
    alt: 'Central Boutique — interior detail',
  },
  {
    src: '/brand_assets/images/sistem-iluminat/iluminat2.webp',
    alt: 'Sistem de iluminat arhitectural',
  },
];

const CENTER_IMAGES = [
  {
    src: '/brand_assets/images/proiecte/arcadiei/Arcadiei-main.webp',
    alt: 'Arcadiei Residence — vedere principală',
  },
  {
    src: '/brand_assets/images/proiecte/central/CentralBoutique-main.webp',
    alt: 'Central Boutique Apartments — vedere principală',
  },
  {
    src: '/brand_assets/images/proiecte/icoanei/Icoanei-main.webp',
    alt: 'Icoanei Boutique Apartments — vedere principală',
  },
];

const RIGHT_IMAGES = [
  {
    src: '/brand_assets/images/proiecte/arcadiei/Arcadiei3.webp',
    alt: 'Arcadiei Residence — detaliu arhitectural',
  },
  {
    src: '/brand_assets/images/proiecte/central/interior/central1t.webp',
    alt: 'Central Boutique — interior',
  },
  {
    src: '/brand_assets/images/proiecte/icoanei/Icoanei3.jpg',
    alt: 'Icoanei Boutique — finisaje',
  },
  {
    src: '/brand_assets/images/proiecte/arcadiei/Arcadiei5.webp',
    alt: 'Arcadiei Residence — finisaje premium',
  },
  {
    src: '/brand_assets/images/sistem-iluminat/iluminat3.webp',
    alt: 'Sistem de iluminat',
  },
];

export function StickyScrollGallery() {
  const t = useTranslations('stickyGallery');

  return (
    <section style={{ backgroundColor: '#ffffff', paddingTop: '6rem', paddingBottom: '0' }}>
      {/* Intro text */}
      <div className="container-g" style={{ paddingBottom: '3.5rem' }}>
        <RevealWrapper>
          <span className="label-tag">{t('label')}</span>
        </RevealWrapper>
        <RevealWrapper delay={1}>
          <h2
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 300,
              fontSize: 'clamp(2rem, 3.6vw, 3.75rem)',
              letterSpacing: '-0.03em',
              lineHeight: 1.08,
              color: '#1a1a1a',
              marginTop: '1rem',
            }}
          >
            {t('headingA')}{' '}
            <em className="accent-serif">{t('headingB')}</em>
          </h2>
        </RevealWrapper>
        <RevealWrapper delay={2}>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.95rem',
              lineHeight: '1.8',
              color: '#7a7a7a',
              maxWidth: '520px',
              marginTop: '1.25rem',
            }}
          >
            {t('description')}
          </p>
        </RevealWrapper>
      </div>

      {/* 3-column sticky grid — desktop only */}
      <div className="sticky-gallery-grid hidden md:grid">
        {/* Left column — scrolls normally */}
        <div className="sticky-gallery-col-left">
          {LEFT_IMAGES.map((img, i) => (
            <div key={i} className="sticky-gallery-img-side">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                loading="lazy"
                className="object-cover transition-transform duration-700 hover:scale-[1.04]"
                style={{ transitionTimingFunction: 'cubic-bezier(0.22,1,0.36,1)' }}
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(0,0,0,0.32) 0%, transparent 55%)',
                }}
              />
            </div>
          ))}
        </div>

        {/* Center column — sticky, pinned to viewport */}
        <div className="sticky-gallery-col-center">
          {CENTER_IMAGES.map((img, i) => (
            <div key={i} className="sticky-gallery-img-center">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                loading="lazy"
                className="object-cover transition-transform duration-700 hover:scale-[1.04]"
                style={{ transitionTimingFunction: 'cubic-bezier(0.22,1,0.36,1)' }}
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(0,0,0,0.32) 0%, transparent 55%)',
                }}
              />
            </div>
          ))}
        </div>

        {/* Right column — scrolls normally */}
        <div className="sticky-gallery-col-right">
          {RIGHT_IMAGES.map((img, i) => (
            <div key={i} className="sticky-gallery-img-side">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                loading="lazy"
                className="object-cover transition-transform duration-700 hover:scale-[1.04]"
                style={{ transitionTimingFunction: 'cubic-bezier(0.22,1,0.36,1)' }}
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(0,0,0,0.32) 0%, transparent 55%)',
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Mobile-only compact gallery: 1 full + 3 small + 1 full */}
      <div className="sticky-gallery-mobile flex md:hidden flex-col" style={{ gap: '0.35rem', padding: '0 0.35rem' }}>
        {/* Full-width hero */}
        <div style={{ position: 'relative', width: '100%', height: '16rem', overflow: 'hidden', borderRadius: '3px', flexShrink: 0 }}>
          <Image
            src="/brand_assets/images/proiecte/arcadiei/Arcadiei-main.webp"
            alt="Arcadiei Residence"
            fill
            loading="lazy"
            className="object-cover"
            sizes="100vw"
          />
          <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.32) 0%, transparent 55%)' }} />
        </div>

        {/* Row of 3 small images */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.35rem' }}>
          {[
            { src: '/brand_assets/images/proiecte/arcadiei/Arcadiei1.webp', alt: 'Arcadiei detaliu' },
            { src: '/brand_assets/images/proiecte/central/interior/central2t.webp', alt: 'Central interior' },
            { src: '/brand_assets/images/proiecte/icoanei/Icoanei2.jpg', alt: 'Icoanei boutique' },
          ].map((img, i) => (
            <div key={i} style={{ position: 'relative', width: '100%', height: '7rem', overflow: 'hidden', borderRadius: '3px' }}>
              <Image
                src={img.src}
                alt={img.alt}
                fill
                loading="lazy"
                className="object-cover"
                sizes="33vw"
              />
              <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.28) 0%, transparent 60%)' }} />
            </div>
          ))}
        </div>

        {/* Full-width closing image */}
        <div style={{ position: 'relative', width: '100%', height: '16rem', overflow: 'hidden', borderRadius: '3px', flexShrink: 0 }}>
          <Image
            src="/brand_assets/images/proiecte/central/CentralBoutique-main.webp"
            alt="Central Boutique Apartments"
            fill
            loading="lazy"
            className="object-cover"
            sizes="100vw"
          />
          <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.32) 0%, transparent 55%)' }} />
        </div>
      </div>
    </section>
  );
}
