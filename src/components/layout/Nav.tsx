'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';


interface NavProps {
  onMenuOpen: () => void;
}

export function Nav({ onMenuOpen }: NavProps) {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function switchLocale() {
    const next = locale === 'ro' ? 'en' : 'ro';
    // Replace the locale segment in the current path
    const newPath = pathname.replace(`/${locale}`, `/${next}`);
    router.push(newPath);
  }

  const navLinks = [
    { href: `/${locale}/#despre`, label: t('despre') },
    { href: `/${locale}/#servicii`, label: t('servicii') },
    { href: `/${locale}/#proiecte`, label: t('proiecte') },
    { href: `/${locale}/#contact`, label: t('contact') },
  ];

  return (
    <header
      id="nav"
      className="fixed top-0 left-0 right-0 z-50 transition-shadow duration-300"
      style={{
        height: '4.5rem',
        backgroundColor: '#ffffff',
        boxShadow: scrolled ? '0 1px 0 0 #e2e2e2' : 'none',
      }}
    >
      <div className="container-g h-full flex items-center justify-between">
        {/* Logo */}
        <Link
          href={`/${locale}/`}
          className="flex-shrink-0"
          onClick={(e) => {
            if (pathname === `/${locale}` || pathname === `/${locale}/`) {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
        >
          <Image
            src="/brand_assets/glomar.png"
            alt="Glomar Solutions"
            width={130}
            height={36}
            className="h-9 w-auto"
            priority
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-[family-name:var(--font-body)] text-[0.68rem] tracking-[0.18em] uppercase font-medium transition-colors duration-200"
              style={{ color: '#7a7a7a' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#2ECC8A')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#7a7a7a')}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-3">
          {/* Language toggle — desktop */}
          <button
            onClick={switchLocale}
            className="hidden md:flex items-center px-4 h-9 rounded-full border border-[#e2e2e2] bg-white font-[family-name:var(--font-body)] text-[0.68rem] tracking-[0.18em] uppercase font-medium text-[#7a7a7a] hover:text-[#2ECC8A] hover:border-[#2ECC8A] transition-colors duration-200 cursor-pointer"
          >
            {t('langSwitch')}
          </button>

          {/* Hamburger — mobile */}
          <button
            id="hamburger"
            className="md:hidden flex flex-col gap-[5px] cursor-pointer p-1"
            onClick={onMenuOpen}
            aria-label="Open menu"
          >
            <span className="block w-[22px] h-[1.5px] bg-[#2d2d2d]" />
            <span className="block w-[22px] h-[1.5px] bg-[#2d2d2d]" />
          </button>
        </div>
      </div>
    </header>
  );
}
