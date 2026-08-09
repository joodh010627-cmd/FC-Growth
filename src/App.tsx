import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { MobileMenu } from '@/components/layout/MobileMenu';
import { ArchivePanel } from '@/components/layout/ArchivePanel';
import { MobileCTABar } from '@/components/layout/MobileCTABar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { Marquee } from '@/components/sections/Marquee';
import { AdInline, AdFeature } from '@/components/sections/AdBanner';
import { About } from '@/components/sections/About';
import { Programs } from '@/components/sections/Programs';
import { ArchiveSection } from '@/components/sections/ArchiveSection';
import { Coaches } from '@/components/sections/Coaches';
import { Schedule } from '@/components/sections/Schedule';
import { Facility } from '@/components/sections/Facility';
import { News } from '@/components/sections/News';
import { Faq } from '@/components/sections/Faq';
import { Contact } from '@/components/sections/Contact';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [archiveOpen, setArchiveOpen] = useState(false);

  return (
    <>
      <Header
        menuOpen={menuOpen}
        onOpenMenu={() => setMenuOpen(true)}
        onOpenArchive={() => setArchiveOpen(true)}
      />

      <main>
        <Hero />
        <Marquee />
        <AdInline />
        <About />
        <Programs />
        <AdFeature />
        <ArchiveSection onOpen={() => setArchiveOpen(true)} />
        <Coaches />
        <Schedule />
        <Facility />
        <News />
        <Faq />
        <Contact />
      </main>

      <Footer onOpenArchive={() => setArchiveOpen(true)} />

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onOpenArchive={() => setArchiveOpen(true)}
      />
      <ArchivePanel open={archiveOpen} onClose={() => setArchiveOpen(false)} />
      <MobileCTABar onOpenArchive={() => setArchiveOpen(true)} />
    </>
  );
}
