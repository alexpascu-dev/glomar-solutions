'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { ProjectCard } from './ProjectCard';

interface SlideData {
  name: string;
  location: string;
  badge: string;
  imageSrc: string;
  href: string;
}

interface ProjectsSliderProps {
  slides: SlideData[];
}

export function ProjectsSlider({ slides }: ProjectsSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slidesPerView, setSlidesPerView] = useState(1);
  const [noTransition, setNoTransition] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [inView, setInView] = useState(false);
  // Track measured slider width for transform calculation
  const [sliderPx, setSliderPx] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const dragStart = useRef<number | null>(null);
  const dragged = useRef(false);

  const gapRem = slidesPerView === 1 ? 0 : 1.75;

  const maxIndex = Math.max(0, slides.length - slidesPerView);
  const canPrev = currentIndex > 0;
  const canNext = currentIndex < maxIndex;

  // Set slidesPerView based on screen width
  useEffect(() => {
    const update = () => {
      const spv = window.innerWidth > 768 ? 3 : 1;
      setSlidesPerView(spv);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  // Clamp index when slidesPerView changes
  useEffect(() => {
    setCurrentIndex(idx => Math.min(idx, Math.max(0, slides.length - slidesPerView)));
  }, [slidesPerView, slides.length]);

  // Measure slider container width
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(entries => {
      setSliderPx(entries[0].contentRect.width);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // IntersectionObserver for reveal
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const goPrev = useCallback(() => {
    setCurrentIndex(i => Math.max(0, i - 1));
  }, []);

  const goNext = useCallback(() => {
    setCurrentIndex(i => Math.min(maxIndex, i + 1));
  }, [maxIndex]);

  // Compute slide width and track transform in pixels once we have a measurement
  const getMetrics = useCallback(() => {
    if (sliderPx === 0) return { slideW: 0, trackTransform: 'translateX(0px)' };
    const rootFontSize = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const gapPx = gapRem * rootFontSize;
    const slideW = slidesPerView === 1
      ? sliderPx
      : (sliderPx - (slidesPerView - 1) * gapPx) / slidesPerView;
    const stepPx = slideW + gapPx;
    const basePx = -(currentIndex * stepPx);
    return {
      slideW,
      trackTransform: `translateX(${basePx + dragOffset}px)`,
    };
  }, [sliderPx, slidesPerView, gapRem, currentIndex, dragOffset]);

  // Pointer events for swipe
  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (e.button !== 0) return;
    isDragging.current = true;
    dragged.current = false;
    dragStart.current = e.clientX;
    setNoTransition(true);
    (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!isDragging.current || dragStart.current === null) return;
    const delta = e.clientX - dragStart.current;
    if (Math.abs(delta) > 5) dragged.current = true;
    setDragOffset(delta);
  }

  function onPointerUp(e: React.PointerEvent<HTMLDivElement>) {
    if (!isDragging.current) return;
    isDragging.current = false;
    const delta = e.clientX - (dragStart.current ?? e.clientX);
    dragStart.current = null;
    setDragOffset(0);
    setNoTransition(false);
    const THRESHOLD = 50;
    if (delta < -THRESHOLD) goNext();
    else if (delta > THRESHOLD) goPrev();
  }

  function onClickCapture(e: React.MouseEvent) {
    if (dragged.current) {
      e.stopPropagation();
      e.preventDefault();
      dragged.current = false;
    }
  }

  const { slideW, trackTransform } = getMetrics();

  // Only set inline width once we have a real measurement
  const slideStyle: React.CSSProperties = slideW > 0
    ? { width: `${slideW}px` }
    : { width: slidesPerView === 1 ? '100%' : `${100 / slidesPerView}%` };

  const ArrowLeft = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 3L5 8l5 5" />
    </svg>
  );

  const ArrowRight = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 3l5 5-5 5" />
    </svg>
  );

  return (
    <div className="projects-slider-outer">
      {/* Desktop prev arrow */}
      <button
        className="slider-arrow slider-arrow-desktop"
        onClick={goPrev}
        disabled={!canPrev}
        aria-label="Previous project"
      >
        <ArrowLeft />
      </button>

      {/* Slider viewport */}
      <div
        ref={containerRef}
        className={`projects-slider${inView ? ' in-view' : ''}`}
      >
        <div
          className={`projects-slider__track${noTransition ? ' no-transition' : ''}`}
          style={{ transform: trackTransform }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onClickCapture={onClickCapture}
        >
          {slides.map((slide) => (
            <div key={slide.href} className="projects-slider__slide" style={slideStyle}>
              <ProjectCard
                name={slide.name}
                location={slide.location}
                badge={slide.badge}
                imageSrc={slide.imageSrc}
                href={slide.href}
                noReveal
              />
            </div>
          ))}
        </div>
      </div>

      {/* Desktop next arrow */}
      <button
        className="slider-arrow slider-arrow-desktop"
        onClick={goNext}
        disabled={!canNext}
        aria-label="Next project"
      >
        <ArrowRight />
      </button>

      {/* Mobile arrows row (below slider) */}
      <div className="projects-slider-arrows">
        <button
          className="slider-arrow"
          onClick={goPrev}
          disabled={!canPrev}
          aria-label="Previous project"
        >
          <ArrowLeft />
        </button>
        <button
          className="slider-arrow"
          onClick={goNext}
          disabled={!canNext}
          aria-label="Next project"
        >
          <ArrowRight />
        </button>
      </div>
    </div>
  );
}
