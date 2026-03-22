import { useTranslations } from 'next-intl';
import { RevealWrapper } from '@/components/ui/RevealWrapper';
import { ContactForm } from '@/components/forms/ContactForm';

export function ContactSection() {
  const t = useTranslations('contact');

  return (
    <section id="contact" style={{ backgroundColor: '#ffffff', padding: '7rem 0' }}>
      <style>{`
        .contact-detail-link { color: #2d2d2d; text-decoration: none; transition: color 200ms; }
        .contact-detail-link:hover { color: #2ECC8A; }
      `}</style>
      <div className="container-g">
        <div className="grid gap-16 md:grid-cols-2 items-start">

          {/* Left — info */}
          <div>
            <RevealWrapper>
              <span className="label-tag">{t('label')}</span>
            </RevealWrapper>
            <RevealWrapper delay={1}>
              <h2
                className="font-[family-name:var(--font-display)] font-normal"
                style={{ fontSize: 'clamp(1.8rem, 2.8vw, 2.8rem)', letterSpacing: '-0.03em', lineHeight: 1.2, color: '#1a1a1a', marginTop: '1rem', marginBottom: '2.5rem' }}
              >
                {t('heading')}
              </h2>
            </RevealWrapper>

            <RevealWrapper delay={2} className="flex flex-col gap-6">
              <div>
                <p className="label-tag mb-1">{t('phoneLabel')}</p>
                <a
                  href="tel:+40000000000"
                  className="contact-detail-link font-[family-name:var(--font-display)] font-normal"
                  style={{ fontSize: '1.4rem' }}
                >
                  +40 724 237 929
                </a>
              </div>
              <div>
                <p className="label-tag mb-1">Email</p>
                <a
                  href="mailto:office@glomarsolutions.ro"
                  className="contact-detail-link font-[family-name:var(--font-display)] font-normal"
                  style={{ fontSize: '1.4rem' }}
                >
                  office@glomarsolutions.ro
                </a>
              </div>
              <div>
                <p className="label-tag mb-1">{t('addressLabel')}</p>
                <a
                  href="https://maps.app.goo.gl/7nmTv5aZctQ4pno8A"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-detail-link font-[family-name:var(--font-display)] font-normal"
                  style={{ fontSize: '1.4rem' }}
                >
                  {t('address')}
                </a>
              </div>
            </RevealWrapper>
          </div>

          {/* Right — form */}
          <RevealWrapper delay={1}>
            <ContactForm
              namePlaceholder={t('namePlaceholder')}
              emailPlaceholder={t('emailPlaceholder')}
              phonePlaceholder={t('phonePlaceholder')}
              messagePlaceholder={t('messagePlaceholder')}
              submitLabel={t('submitBtn')}
              successMessage={t('successMessage')}
              errorMessage={t('errorMessage')}
            />
          </RevealWrapper>

        </div>
      </div>
    </section>
  );
}
