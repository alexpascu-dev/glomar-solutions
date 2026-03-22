import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { projects, getProject, ProjectSlug } from '@/data/projects';
import { LightboxGallery } from '@/components/ui/LightboxGallery';

export async function generateStaticParams() {
  const locales = ['ro', 'en'];
  const slugs = projects.map((p) => p.slug);
  return locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const project = getProject(slug as ProjectSlug);
  if (!project) notFound();

  const t = await getTranslations({ locale, namespace: 'proiecte' });

  const name = t(`${project.msgKey}.name`);
  const badge = t('badge');
  const location = t('location');

  // Rich keys — only icoanei and central have them; arcadiei falls back gracefully
  const hasRichContent = project.slug === 'icoanei' || project.slug === 'central';

  const tagline = hasRichContent ? t(`${project.msgKey}.tagline`) : '';
  const address = hasRichContent ? t(`${project.msgKey}.address`) : '';
  const descFull = hasRichContent ? t(`${project.msgKey}.descFull`) : t(`${project.msgKey}.description`);
  const descPara2 = hasRichContent ? t(`${project.msgKey}.descPara2`) : '';
  const descPara3 = hasRichContent ? t(`${project.msgKey}.descPara3`) : '';
  const pullQuote = hasRichContent ? t(`${project.msgKey}.pullQuote`) : '';
  const stat1Label = hasRichContent ? t(`${project.msgKey}.stat1Label`) : '';
  const stat1Value = hasRichContent ? t(`${project.msgKey}.stat1Value`) : '';
  const stat2Label = hasRichContent ? t(`${project.msgKey}.stat2Label`) : '';
  const stat2Value = hasRichContent ? t(`${project.msgKey}.stat2Value`) : '';
  const stat3Label = hasRichContent ? t(`${project.msgKey}.stat3Label`) : '';
  const stat3Value = hasRichContent ? t(`${project.msgKey}.stat3Value`) : '';
  const stat4Label = hasRichContent ? t(`${project.msgKey}.stat4Label`) : '';
  const stat4Value = hasRichContent ? t(`${project.msgKey}.stat4Value`) : '';
  const feature1Title = hasRichContent ? t(`${project.msgKey}.feature1Title`) : '';
  const feature1Desc = hasRichContent ? t(`${project.msgKey}.feature1Desc`) : '';
  const feature2Title = hasRichContent ? t(`${project.msgKey}.feature2Title`) : '';
  const feature2Desc = hasRichContent ? t(`${project.msgKey}.feature2Desc`) : '';
  const feature3Title = project.slug === 'central' ? t(`${project.msgKey}.feature3Title`) : '';
  const feature3Desc = project.slug === 'central' ? t(`${project.msgKey}.feature3Desc`) : '';
  const galleryLabel = t(`${project.msgKey}.galleryLabel`);
  const progressLabel = hasRichContent ? t(`${project.msgKey}.progressLabel`) : (locale === 'ro' ? 'Progres construcție' : 'Construction progress');
  const interiorLabel = project.slug === 'central' ? t(`${project.msgKey}.interiorLabel`) : (locale === 'ro' ? 'Interior' : 'Interior');

  // Filler images for feature bands (using placehold.co if no dedicated images, or gallery images)
  const featureImg1 = project.galleryImages[0] || `https://placehold.co/800x600/1a1a1a/2ECC8A?text=${encodeURIComponent(name)}`;
  const featureImg2 = project.galleryImages[1] || `https://placehold.co/800x600/f7f4f1/1a1a1a?text=${encodeURIComponent(name)}`;
  const featureImg3 = project.galleryImages[2] || `https://placehold.co/800x600/2ECC8A/ffffff?text=${encodeURIComponent(name)}`;

  return (
    <div style={{ paddingTop: '4.5rem' }}>

      {/* ── CINEMATIC HERO ── */}
      <section className="project-hero" style={{ position: 'relative', height: '90vh', overflow: 'hidden' }}>
        <Image
          src={project.mainImage}
          alt={name}
          fill
          className="object-cover"
          style={{ transformOrigin: 'center center' }}
          sizes="100vw"
          priority
        />
        {/* Multi-layer gradient for depth */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              linear-gradient(to top, rgba(10,10,10,0.88) 0%, rgba(10,10,10,0.25) 45%, transparent 75%),
              linear-gradient(to right, rgba(10,10,10,0.35) 0%, transparent 55%)
            `
          }}
        />

        {/* Address pin — top left */}
        <div className="absolute top-8 left-0 right-0 container-g">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <circle cx="6" cy="5" r="2.25" stroke="#2ECC8A" strokeWidth="1.25"/>
              <path d="M6 11C6 11 1.5 7.5 1.5 4.5a4.5 4.5 0 0 1 9 0C10.5 7.5 6 11 6 11Z" stroke="#2ECC8A" strokeWidth="1.25"/>
            </svg>
            <span
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.62rem',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.55)',
                fontWeight: 500,
              }}
            >
              {address || location}
            </span>
          </div>
        </div>

        {/* Bottom hero copy */}
        <div className="absolute bottom-0 left-0 right-0 container-g" style={{ paddingBottom: '3.5rem' }}>
          <div style={{ maxWidth: '820px' }}>
            <span
              style={{
                display: 'block',
                fontFamily: 'var(--font-body)',
                fontSize: '0.62rem',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: '#2ECC8A',
                fontWeight: 500,
                marginBottom: '1.1rem',
              }}
            >
              ◆&nbsp;&nbsp;{badge} · {location}
            </span>

            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 400,
                fontSize: 'clamp(2.8rem, 6vw, 5.5rem)',
                letterSpacing: '-0.03em',
                lineHeight: 1.0,
                color: '#ffffff',
                marginBottom: '1.25rem',
              }}
            >
              {name}
            </h1>

            {tagline && (
              <p
                style={{
                  fontFamily: 'var(--font-display)',
                  fontStyle: 'italic',
                  fontSize: 'clamp(1rem, 1.8vw, 1.35rem)',
                  color: 'rgba(255,255,255,0.6)',
                  lineHeight: 1.5,
                  maxWidth: '560px',
                }}
              >
                {tagline}
              </p>
            )}
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="project-scroll-indicator absolute bottom-8 right-0 container-g"
          style={{ display: 'flex', justifyContent: 'flex-end' }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
            <div
              style={{
                width: '1px',
                height: '40px',
                background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.4))',
              }}
            />
            <span
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.58rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.3)',
                writingMode: 'vertical-rl',
              }}
            >
              scroll
            </span>
          </div>
        </div>
      </section>

      {/* ── STATS BAND ── */}
      {!hasRichContent && (
        <section style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e2e2e2' }}>
          <div className="container-g">
            <div style={{ display: 'flex', borderLeft: '1px solid #e2e2e2', borderRight: '1px solid #e2e2e2' }}>
              {[
                { label: locale === 'ro' ? 'Localizare' : 'Location', value: location },
                { label: locale === 'ro' ? 'Status' : 'Status', value: badge, accent: true },
              ].map((s, i) => (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    padding: '2rem 1.75rem',
                    borderRight: i === 0 ? '1px solid #e2e2e2' : 'none',
                  }}
                >
                  <span style={{ display: 'block', fontFamily: 'var(--font-body)', fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#a8a8a8', marginBottom: '0.5rem' }}>
                    {s.label}
                  </span>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.1rem, 1.6vw, 1.4rem)', fontWeight: 400, color: s.accent ? '#2ECC8A' : '#1a1a1a', letterSpacing: '-0.02em' }}>
                    {s.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
      {hasRichContent && (
        <section style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e2e2e2' }}>
          <div className="container-g">
            <div className="project-stats">
              <div className="project-stat">
                <span
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.6rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: '#a8a8a8',
                    marginBottom: '0.5rem',
                  }}
                >
                  {stat1Label}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.1rem, 1.6vw, 1.4rem)',
                    fontWeight: 400,
                    color: '#1a1a1a',
                    letterSpacing: '-0.02em',
                  }}
                >
                  {stat1Value}
                </span>
              </div>
              <div className="project-stat">
                <span
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.6rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: '#a8a8a8',
                    marginBottom: '0.5rem',
                  }}
                >
                  {stat2Label}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.1rem, 1.6vw, 1.4rem)',
                    fontWeight: 400,
                    color: '#1a1a1a',
                    letterSpacing: '-0.02em',
                  }}
                >
                  {stat2Value}
                </span>
              </div>
              <div className="project-stat">
                <span
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.6rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: '#a8a8a8',
                    marginBottom: '0.5rem',
                  }}
                >
                  {stat3Label}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.1rem, 1.6vw, 1.4rem)',
                    fontWeight: 400,
                    color: '#1a1a1a',
                    letterSpacing: '-0.02em',
                  }}
                >
                  {stat3Value}
                </span>
              </div>
              <div className="project-stat" style={{ borderRight: 'none' }}>
                <span
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.6rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: '#a8a8a8',
                    marginBottom: '0.5rem',
                  }}
                >
                  {stat4Label}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.1rem, 1.6vw, 1.4rem)',
                    fontWeight: 400,
                    color: '#2ECC8A',
                    letterSpacing: '-0.02em',
                  }}
                >
                  {stat4Value}
                </span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── DESCRIPTION ── */}
      <section style={{ backgroundColor: '#ffffff', padding: '6rem 0' }}>
        <div className="container-g">
          {hasRichContent ? (
            /* Split layout for rich projects */
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '5rem',
                alignItems: 'start',
              }}
              className="project-desc-grid"
            >
              <div>
                <span className="label-tag" style={{ marginBottom: '1.5rem' }}>
                  {locale === 'ro' ? 'Despre proiect' : 'About the project'}
                </span>
                <h2
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 400,
                    fontSize: 'clamp(2rem, 3.5vw, 3.25rem)',
                    letterSpacing: '-0.03em',
                    lineHeight: 1.1,
                    color: '#1a1a1a',
                  }}
                >
                  {tagline || name}
                </h2>
                {pullQuote && (
                  <blockquote
                    style={{
                      marginTop: '2.5rem',
                      paddingLeft: '1.5rem',
                      borderLeft: '2px solid #2ECC8A',
                      fontFamily: 'var(--font-display)',
                      fontStyle: 'italic',
                      fontSize: 'clamp(1rem, 1.4vw, 1.2rem)',
                      color: '#7a7a7a',
                      lineHeight: 1.65,
                    }}
                  >
                    {pullQuote}
                  </blockquote>
                )}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', lineHeight: '1.85', color: '#7a7a7a' }}>{descFull}</p>
                {descPara2 && <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', lineHeight: '1.85', color: '#7a7a7a' }}>{descPara2}</p>}
                {descPara3 && <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', lineHeight: '1.85', color: '#7a7a7a' }}>{descPara3}</p>}
              </div>
            </div>
          ) : (
            /* Centred editorial layout for arcadiei */
            <div style={{ maxWidth: '680px', margin: '0 auto', textAlign: 'center' }}>
              <span className="label-tag" style={{ marginBottom: '1.5rem', display: 'block' }}>
                {locale === 'ro' ? 'Despre proiect' : 'About the project'}
              </span>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 400,
                  fontSize: 'clamp(1.8rem, 3vw, 2.75rem)',
                  letterSpacing: '-0.03em',
                  lineHeight: 1.15,
                  color: '#1a1a1a',
                  marginBottom: '2rem',
                }}
              >
                {name}
              </h2>
              <div
                style={{
                  width: '2rem',
                  height: '1.5px',
                  background: '#2ECC8A',
                  margin: '0 auto 2rem',
                }}
              />
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '1.05rem',
                  lineHeight: '1.9',
                  color: '#7a7a7a',
                }}
              >
                {descFull}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ── FEATURE BAND 1 ── */}
      {hasRichContent && (
        <div className="project-feature-band">
          <div className="project-feature-band__img">
            <Image
              src={featureImg1}
              alt={feature1Title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(135deg, rgba(46,204,138,0.1) 0%, transparent 60%)',
                mixBlendMode: 'multiply',
              }}
            />
          </div>
          <div
            className="project-feature-band__text"
            style={{ backgroundColor: '#f7f4f1' }}
          >
            <span className="label-tag" style={{ marginBottom: '1.25rem' }}>
              01
            </span>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 400,
                fontSize: 'clamp(1.6rem, 2.5vw, 2.5rem)',
                letterSpacing: '-0.03em',
                lineHeight: 1.15,
                color: '#1a1a1a',
                marginBottom: '1.25rem',
              }}
            >
              {feature1Title}
            </h3>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.975rem',
                lineHeight: '1.85',
                color: '#7a7a7a',
                maxWidth: '420px',
              }}
            >
              {feature1Desc}
            </p>
          </div>
        </div>
      )}

      {/* ── FEATURE BAND 2 (reversed) ── */}
      {hasRichContent && (
        <div className="project-feature-band" style={{ direction: 'rtl' }}>
          <div className="project-feature-band__img" style={{ direction: 'ltr' }}>
            <Image
              src={featureImg2}
              alt={feature2Title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div
            className="project-feature-band__text"
            style={{ backgroundColor: '#1a1a1a', direction: 'ltr' }}
          >
            <span
              className="label-tag"
              style={{ marginBottom: '1.25rem', color: 'rgba(255,255,255,0.3)' }}
            >
              02
            </span>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 400,
                fontSize: 'clamp(1.6rem, 2.5vw, 2.5rem)',
                letterSpacing: '-0.03em',
                lineHeight: 1.15,
                color: '#ffffff',
                marginBottom: '1.25rem',
              }}
            >
              {feature2Title}
            </h3>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.975rem',
                lineHeight: '1.85',
                color: 'rgba(255,255,255,0.5)',
                maxWidth: '420px',
              }}
            >
              {feature2Desc}
            </p>
          </div>
        </div>
      )}

      {/* ── FEATURE BAND 3 (central only) ── */}
      {project.slug === 'central' && feature3Title && (
        <div className="project-feature-band">
          <div className="project-feature-band__img">
            <Image
              src={featureImg3}
              alt={feature3Title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div
            className="project-feature-band__text"
            style={{ backgroundColor: '#ffffff' }}
          >
            <span className="label-tag" style={{ marginBottom: '1.25rem' }}>
              03
            </span>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 400,
                fontSize: 'clamp(1.6rem, 2.5vw, 2.5rem)',
                letterSpacing: '-0.03em',
                lineHeight: 1.15,
                color: '#1a1a1a',
                marginBottom: '1.25rem',
              }}
            >
              {feature3Title}
            </h3>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.975rem',
                lineHeight: '1.85',
                color: '#7a7a7a',
                maxWidth: '420px',
              }}
            >
              {feature3Desc}
            </p>
          </div>
        </div>
      )}

      {/* ── PHOTO GALLERY (masonry) ── */}
      {project.galleryImages.length > 0 && (
        <section style={{ backgroundColor: '#f7f4f1', padding: '6rem 0' }}>
          <div className="container-g">
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                marginBottom: '2.5rem',
                flexWrap: 'wrap',
                gap: '1rem',
              }}
            >
              <div>
                <span className="label-tag" style={{ marginBottom: '0.75rem' }}>
                  {galleryLabel}
                </span>
                <h2
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 400,
                    fontSize: 'clamp(1.6rem, 2.5vw, 2.25rem)',
                    letterSpacing: '-0.03em',
                    color: '#1a1a1a',
                    lineHeight: 1.1,
                  }}
                >
                  {project.galleryImages.length} {locale === 'ro' ? 'fotografii' : 'photos'}
                </h2>
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.12em',
                  color: '#a8a8a8',
                  textTransform: 'uppercase',
                }}
              >
                {locale === 'ro' ? 'Click pentru a mări' : 'Click to enlarge'}
              </span>
            </div>
            <LightboxGallery
              images={project.galleryImages}
              projectName={name}
              layout="masonry"
            />
          </div>
        </section>
      )}

      {/* ── CONSTRUCTION PROGRESS (filmstrip) ── */}
      {project.progressImages.length > 0 && (
        <section style={{ backgroundColor: '#1a1a1a', padding: '6rem 0', overflow: 'hidden' }}>
          <div className="container-g">
            <div style={{ marginBottom: '2.5rem' }}>
              <span
                className="label-tag"
                style={{ marginBottom: '0.75rem', color: 'rgba(255,255,255,0.3)' }}
              >
                {progressLabel}
              </span>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 400,
                  fontSize: 'clamp(1.6rem, 2.5vw, 2.25rem)',
                  letterSpacing: '-0.03em',
                  color: '#ffffff',
                  lineHeight: 1.1,
                }}
              >
                {locale === 'ro' ? 'Etapele construcției' : 'Construction stages'}
              </h2>
            </div>
            <LightboxGallery
              images={project.progressImages}
              projectName={name}
              layout="filmstrip"
            />
          </div>
        </section>
      )}

      {/* ── INTERIOR IMAGES (grid) ── */}
      {project.interiorImages.length > 0 && (
        <section style={{ backgroundColor: '#ffffff', padding: '6rem 0' }}>
          <div className="container-g">
            <div style={{ marginBottom: '2.5rem' }}>
              <span className="label-tag" style={{ marginBottom: '0.75rem' }}>
                {interiorLabel}
              </span>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 400,
                  fontSize: 'clamp(1.6rem, 2.5vw, 2.25rem)',
                  letterSpacing: '-0.03em',
                  color: '#1a1a1a',
                  lineHeight: 1.1,
                }}
              >
                {locale === 'ro' ? 'Detalii de interior' : 'Interior details'}
              </h2>
            </div>
            <LightboxGallery
              images={project.interiorImages}
              projectName={name}
              layout="grid"
            />
          </div>
        </section>
      )}

      {/* ── BACK LINK ── */}
      <section style={{ backgroundColor: '#f7f4f1', padding: '5rem 0' }}>
        <div className="container-g">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1.5rem',
            }}
          >
            <div>
              <p
                style={{
                  fontFamily: 'var(--font-display)',
                  fontStyle: 'italic',
                  fontSize: 'clamp(1rem, 1.6vw, 1.25rem)',
                  color: '#a8a8a8',
                  marginBottom: '0.25rem',
                }}
              >
                {locale === 'ro' ? 'Explorați celelalte proiecte' : 'Explore other projects'}
              </p>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.75rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: '#c4c4c4',
                }}
              >
                Glomar Solutions
              </p>
            </div>
            <Link href={`/${locale}/#proiecte`} className="circle-btn">
              <span className="circle-btn__ring" style={{ transform: 'rotate(180deg)' }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M4 12L12 4M12 4H5.5M12 4V10.5" stroke="#2ECC8A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <span className="circle-btn__label">
                {locale === 'ro' ? 'TOATE PROIECTELE' : 'ALL PROJECTS'}
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
