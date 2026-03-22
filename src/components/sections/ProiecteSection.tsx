import { useTranslations, useLocale } from 'next-intl';
import { RevealWrapper } from '@/components/ui/RevealWrapper';
import { ProjectsSlider } from '@/components/ui/ProjectsSlider';
import { projects } from '@/data/projects';

export function ProiecteSection() {
  const t = useTranslations('proiecte');
  const locale = useLocale();

  return (
    <section id="proiecte" style={{ backgroundColor: '#f7f4f1', padding: '7rem 0' }}>
      <div className="container-g">
        <RevealWrapper style={{ marginBottom: '3.5rem' }}>
          <span className="label-tag">{t('label')}</span>
          <h2
            className="font-[family-name:var(--font-display)] font-normal"
            style={{ fontSize: 'clamp(2rem, 3.2vw, 3.2rem)', letterSpacing: '-0.03em', lineHeight: 1.1, color: '#1a1a1a', marginTop: '1.25rem' }}
          >
            {t('headingA')}<em className="accent-serif">{t('headingB')}</em>
          </h2>
        </RevealWrapper>

        <ProjectsSlider
          slides={projects.map((project) => ({
            name: t(`${project.msgKey}.name`),
            location: t('location'),
            badge: t('badge'),
            imageSrc: project.mainImage,
            href: `/${locale}/proiecte/${project.slug}`,
          }))}
        />
      </div>
    </section>
  );
}
