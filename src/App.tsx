import { MotionConfig } from 'motion/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Menu } from './components/Menu';
import { Reservation } from './components/Reservation';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#3A0E1C] text-[#EFEAE0]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-[6px] focus:bg-[#E8A838] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-[#1C1416]"
        >
          Skip to main content
        </a>

        <Header />

        <main id="main-content">
          <Hero />
          <About />
          <Menu />
          <Reservation />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
