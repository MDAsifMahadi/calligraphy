'use client';

import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Gallery from '@/components/Gallery';
import Footer from '@/components/Footer';
import OrderModalProvider from '@/components/OrderModalProvider';
import ThemeProvider from '@/components/ThemeProvider';
import BackdropFX from '@/components/BackdropFX';

export default function Page() {
  return (
    <ThemeProvider>
      <OrderModalProvider>
        <div className="relative min-h-screen overflow-x-clip">
          <BackdropFX />
          <Header />
          <main>
            <section id="home">
              <Hero />
            </section>
            <section id="gallery" className="scroll-mt-24">
              <Gallery />
            </section>
          </main>
          <footer id="contact" className="scroll-mt-24">
            <Footer />
          </footer>
        </div>
      </OrderModalProvider>
    </ThemeProvider>
  );
}


