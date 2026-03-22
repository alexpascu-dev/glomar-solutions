'use client';

import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { RevealWrapper } from '@/components/ui/RevealWrapper';
import { ParallaxHeroImages } from '@/components/ui/parallax-hero-images';
import Image from 'next/image';
import { useState, useEffect, useCallback } from 'react';

const HERO_IMAGES = [
  '/brand_assets/images/proiecte/arcadiei/Arcadiei-main.webp',
  '/brand_assets/images/proiecte/central/CentralBoutique-main.webp',
  '/brand_assets/images/proiecte/icoanei/Icoanei-main.webp',
  '/brand_assets/images/proiecte/arcadiei/Arcadiei2.webp',
  '/brand_assets/images/sistem-iluminat/iluminat1.webp',
  '/brand_assets/images/proiecte/central/Central1.jpg',
];

export function HeroSection() {
  const t = useTranslations('hero');
  const locale = useLocale();
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  const goTo = useCallback((index: number) => {
    if (animating) return;
    setAnimating(true);
    setCurrent((index + HERO_IMAGES.length) % HERO_IMAGES.length);
    setTimeout(() => setAnimating(false), 600);
  }, [animating]);

  const prev = useCallback(() => goTo(current - 1), [current, goTo]);
  const next = useCallback(() => goTo(current + 1), [current, goTo]);

  // Auto-advance every 5s
  useEffect(() => {
    const id = setInterval(() => goTo(current + 1), 5000);
    return () => clearInterval(id);
  }, [current, goTo]);

  return (
    <section
      className="relative hero-section flex items-center"
      style={{ backgroundColor: '#ffffff', paddingTop: '4.5rem' }}
    >
      {/* Mobile full-bleed background slider — images + overlay only, no interactive elements */}
      <div className="hero-mobile-bg" aria-hidden="true">
        {HERO_IMAGES.map((src, i) => (
          <div
            key={src}
            className="hero-slide"
            style={{ opacity: i === current ? 1 : 0 }}
          >
            <Image
              src={src}
              alt=""
              fill
              className="object-cover object-center"
              priority={i === 0}
              sizes="100vw"
            />
          </div>
        ))}
        <div className="hero-mobile-overlay" />
      </div>

      {/* Arrows — outside bg div so they receive clicks */}
      <button
        className="hero-arrow hero-arrow--prev"
        onClick={prev}
        aria-label="Previous image"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <path d="M11 14L6 9L11 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      <button
        className="hero-arrow hero-arrow--next"
        onClick={next}
        aria-label="Next image"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <path d="M7 4L12 9L7 14" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {/* Dot indicators — outside bg div */}
      <div className="hero-dots">
        {HERO_IMAGES.map((_, i) => (
          <button
            key={i}
            className={`hero-dot${i === current ? ' hero-dot--active' : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Go to image ${i + 1}`}
          />
        ))}
      </div>

      <div className="container-g w-full">
        <div
          className="grid items-center gap-12 hero-grid"
          style={{ gridTemplateColumns: '45fr 55fr' }}
        >
          {/* Left — text */}
          <div className="flex flex-col gap-7 hero-text-col">
            {/* Logo — hidden on mobile (nav already has it) */}
            <RevealWrapper className="hero-logo-wrap">
              <Image
                src="/brand_assets/glomar.png"
                alt="Glomar Solutions"
                width={160}
                height={44}
                className="h-11 w-auto"
                priority
              />
            </RevealWrapper>

            <RevealWrapper delay={1}>
              <p
                className="font-[family-name:var(--font-display)] font-normal italic hero-tagline"
                style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)', color: '#2ECC8A', letterSpacing: '-0.01em' }}
              >
                {t('tagline')}
              </p>
            </RevealWrapper>

            <RevealWrapper delay={2}>
              <p
                className="font-[family-name:var(--font-body)] hero-desc"
                style={{ fontSize: '1rem', lineHeight: '1.8', color: '#7a7a7a', maxWidth: '380px' }}
              >
                {t('description')}
              </p>
            </RevealWrapper>

            <RevealWrapper delay={3}>
              <Link href={`/${locale}/#proiecte`} className="circle-btn hero-cta">
                <span className="circle-btn__ring">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M4 12L12 4M12 4H5.5M12 4V10.5" stroke="#2ECC8A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
                <span className="circle-btn__label hero-cta-label">{t('cta')}</span>
              </Link>
            </RevealWrapper>
          </div>

          {/* Right — parallax image cluster (desktop only) */}
          <RevealWrapper delay={1} className="relative hidden md:block" style={{ height: '100vh', minHeight: '600px' }}>
            <ParallaxHeroImages images={HERO_IMAGES} />
          </RevealWrapper>
        </div>
      </div>

      <style>{`
        /* ── Desktop ── */
        .hero-section { min-height: 100svh; }
        .hero-text-col { padding-top: 5rem; padding-bottom: 5rem; }
        .hero-mobile-bg { display: none; }
        .hero-arrow { display: none; }
        .hero-dots { display: none; }

        /* ── Mobile ── */
        @media (max-width: 768px) {
          .hero-section {
            min-height: 100svh;
            padding-bottom: 0;
            background-color: transparent !important;
            position: relative;
          }

          /* slider container */
          .hero-mobile-bg {
            display: block;
            position: absolute;
            inset: 0;
            z-index: 0;
          }

          /* each slide */
          .hero-slide {
            position: absolute;
            inset: 0;
            transition: opacity 600ms cubic-bezier(0.4, 0, 0.2, 1);
          }

          .hero-mobile-overlay {
            position: absolute;
            inset: 0;
            z-index: 1;
            background: linear-gradient(
              to bottom,
              rgba(8,12,10,0.30) 0%,
              rgba(8,12,10,0.10) 30%,
              rgba(8,12,10,0.55) 60%,
              rgba(8,12,10,0.92) 100%
            );
          }

          /* arrows — small, bottom-right corner, unobtrusive */
          .hero-arrow {
            display: flex;
            position: absolute;
            top: auto;
            transform: none;
            bottom: 2.25rem;
            z-index: 10;
            width: 36px;
            height: 36px;
            border-radius: 50%;
            border: 1px solid rgba(255,255,255,0.25);
            background: rgba(255,255,255,0.08);
            backdrop-filter: blur(8px);
            -webkit-backdrop-filter: blur(8px);
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: background 200ms, border-color 200ms, transform 200ms cubic-bezier(0.22,1,0.36,1);
          }
          .hero-arrow:hover { background: rgba(255,255,255,0.18); border-color: rgba(255,255,255,0.5); transform: scale(1.08); }
          .hero-arrow:active { opacity: 0.65; transform: scale(0.95); }
          .hero-arrow--prev { right: 3.75rem; }
          .hero-arrow--next { right: 1rem; }

          /* dots */
          .hero-dots {
            display: flex;
            position: absolute;
            bottom: 3rem;
            left: 1.25rem;
            z-index: 10;
            display: flex;
            gap: 5px;
            align-items: center;
          }
          .hero-dot {
            width: 4px;
            height: 4px;
            border-radius: 50%;
            background: rgba(255,255,255,0.30);
            border: none;
            cursor: pointer;
            transition: background 300ms, width 300ms cubic-bezier(0.22,1,0.36,1);
            padding: 0;
          }
          .hero-dot--active {
            background: #2ECC8A;
            width: 20px;
            border-radius: 2px;
          }

          /* push content above bg */
          .hero-section .container-g { position: relative; z-index: 1; }
          .hero-grid { grid-template-columns: 1fr !important; gap: 0 !important; }
          .hero-text-col {
            padding-top: 3rem;
            padding-bottom: 5.5rem;
            justify-content: flex-end;
            min-height: calc(100svh - 4.5rem);
            display: flex;
            flex-direction: column;
            gap: 0.75rem !important;
          }

          /* hide desktop logo — nav already shows it */
          .hero-logo-wrap { display: none !important; }

          /* white text on dark bg */
          .hero-tagline {
            color: #fff !important;
            font-size: clamp(3rem, 13vw, 4rem) !important;
            line-height: 1.0 !important;
            letter-spacing: -0.03em !important;
            text-shadow: 0 4px 32px rgba(0,0,0,0.5);
          }
          .hero-desc {
            color: rgba(255,255,255,0.60) !important;
            font-size: 0.8rem !important;
            line-height: 1.7 !important;
            max-width: 280px;
          }
          .hero-cta-label { color: rgba(255,255,255,0.85) !important; font-size: 0.7rem !important; letter-spacing: 0.12em !important; }
          .hero-cta { margin-top: 0.5rem !important; }
          .hero-cta .circle-btn__ring { border-color: #2ECC8A; background: rgba(46,204,138,0.12); }
        }
      `}</style>
    </section>
  );
}
