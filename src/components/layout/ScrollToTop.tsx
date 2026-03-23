'use client';

import { useEffect, useState } from 'react';
import { ChevronUp } from 'lucide-react';
import { useTranslations } from 'next-intl';

export function ScrollToTop() {
  const t = useTranslations('common');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label={t('scrollToTop')}
      className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-40 w-9 h-9 md:w-11 md:h-11 rounded-full flex items-center justify-center cursor-pointer"
      style={{
        backgroundColor: '#2ECC8A',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(12px)',
        pointerEvents: visible ? 'auto' : 'none',
        transition: 'opacity 0.25s cubic-bezier(0.4,0,0.2,1), transform 0.25s cubic-bezier(0.4,0,0.2,1)',
        boxShadow: '0 4px 16px rgba(46,204,138,0.32), 0 1px 4px rgba(0,0,0,0.10)',
      }}
    >
      <ChevronUp
        className="w-5 h-5 md:w-6 md:h-6"
        style={{ color: '#ffffff', strokeWidth: 2.5 }}
      />
    </button>
  );
}
