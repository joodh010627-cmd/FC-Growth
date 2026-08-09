import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { MobileMenu } from '@/components/layout/MobileMenu';
import { MobileCTABar } from '@/components/layout/MobileCTABar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { Marquee } from '@/components/sections/Marquee';
import { AdInline } from '@/components/sections/AdBanner';
import { About } from '@/components/sections/About';
import { Programs } from '@/components/sections/Programs';
import { Coaches } from '@/components/sections/Coaches';
import { Schedule } from '@/components/sections/Schedule';
import { News } from '@/components/sections/News';
import { Facility } from '@/components/sections/Facility';
import { Faq } from '@/components/sections/Faq';
import { Contact } from '@/components/sections/Contact';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <Header menuOpen={menuOpen} onOpenMenu={() => setMenuOpen(true)} />

      <main>
        <Hero />
        <Marquee />
        <AdInline />
        <About />
        <Programs />
        <Coaches />
        <Schedule />
        <News />
        <Facility />
        <Faq />
        <Contact />
      </main>

      <Footer />

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <MobileCTABar />
    </>
  );
}
