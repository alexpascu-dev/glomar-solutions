'use client';

import { useState, useCallback, useEffect } from 'react';
import Image from 'next/image';

interface LightboxGalleryProps {
  images: string[];
  projectName: string;
  layout?: 'masonry' | 'filmstrip' | 'grid';
}

export function LightboxGallery({ images, projectName, layout = 'masonry' }: LightboxGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const open = useCallback((i: number) => setActiveIndex(i), []);
  const close = useCallback(() => setActiveIndex(null), []);
  const prev = useCallback(() => setActiveIndex((i) => (i !== null ? (i - 1 + images.length) % images.length : null)), [images.length]);
  const next = useCallback(() => setActiveIndex((i) => (i !== null ? (i + 1) % images.length : null)), [images.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [activeIndex, close, prev, next]);

  useEffect(() => {
    if (activeIndex !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [activeIndex]);

  if (images.length === 0) return null;

  return (
    <>
      {layout === 'masonry' && (
        <div className="gallery-masonry">
          {images.map((src, i) => (
            <button
              key={i}
              className="gallery-masonry__item"
              onClick={() => open(i)}
              aria-label={`${projectName} — photo ${i + 1}`}
              style={{ '--item-index': i } as React.CSSProperties}
            >
              <Image
                src={src}
                alt={`${projectName} — ${i + 1}`}
                fill
                className="gallery-masonry__img"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <span className="gallery-masonry__overlay">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                  <circle cx="11" cy="11" r="10.25" stroke="white" strokeWidth="1.5"/>
                  <path d="M8 11h6M11 8v6" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </span>
            </button>
          ))}
        </div>
      )}

      {layout === 'filmstrip' && (
        <div className="gallery-filmstrip">
          {images.map((src, i) => (
            <button
              key={i}
              className="gallery-filmstrip__item"
              onClick={() => open(i)}
              aria-label={`${projectName} — photo ${i + 1}`}
            >
              <Image
                src={src}
                alt={`${projectName} — ${i + 1}`}
                fill
                className="gallery-filmstrip__img"
                sizes="(max-width: 768px) 80vw, 40vw"
              />
              <span className="gallery-filmstrip__num">{String(i + 1).padStart(2, '0')}</span>
              <span className="gallery-filmstrip__overlay" />
            </button>
          ))}
        </div>
      )}

      {layout === 'grid' && (
        <div className="gallery-grid">
          {images.map((src, i) => (
            <button
              key={i}
              className="gallery-grid__item"
              onClick={() => open(i)}
              aria-label={`${projectName} — photo ${i + 1}`}
            >
              <Image
                src={src}
                alt={`${projectName} — ${i + 1}`}
                fill
                className="gallery-grid__img"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              <span className="gallery-grid__overlay">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M3 9h12M9 3v12" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {activeIndex !== null && (
        <div className="lightbox" role="dialog" aria-modal="true">
          <div className="lightbox__backdrop" onClick={close} />
          <div className="lightbox__content">
            <div className="lightbox__image-wrap">
              <Image
                src={images[activeIndex]}
                alt={`${projectName} — ${activeIndex + 1}`}
                fill
                className="lightbox__img"
                sizes="100vw"
                priority
              />
            </div>
            <div className="lightbox__controls">
              <button className="lightbox__close" onClick={close} aria-label="Close">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M2 2l14 14M16 2L2 16" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </button>
              <button className="lightbox__nav lightbox__nav--prev" onClick={prev} aria-label="Previous">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M10 3L5 8l5 5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button className="lightbox__nav lightbox__nav--next" onClick={next} aria-label="Next">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 3l5 5-5 5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <span className="lightbox__counter">{activeIndex + 1} / {images.length}</span>
            </div>
            <div className="lightbox__thumbnails">
              {images.map((src, i) => (
                <button
                  key={i}
                  className={`lightbox__thumb${i === activeIndex ? ' active' : ''}`}
                  onClick={() => setActiveIndex(i)}
                  aria-label={`Photo ${i + 1}`}
                >
                  <Image src={src} alt="" fill className="object-cover" sizes="80px" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
