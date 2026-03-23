'use client';

import { useState } from 'react';
import { Nav } from './Nav';
import { MobileOverlay } from './MobileOverlay';
import { ScrollToTop } from './ScrollToTop';

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <Nav onMenuOpen={() => setMenuOpen(true)} />
      <MobileOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main>{children}</main>
      <ScrollToTop />
    </>
  );
}
