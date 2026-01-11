import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import Hero from '@/components/sections/hero';
import About from '@/components/sections/about';
import Services from '@/components/sections/services';
import Collections from '@/components/sections/collections';
import Pricing from '@/components/sections/pricing';
import Testimonials from '@/components/sections/testimonials';
import Partners from '@/components/sections/partners';
import Events from '@/components/sections/events';
import Faq from '@/components/sections/faq';
import Careers from '@/components/sections/careers';
import Contact from '@/components/sections/contact';
import Aside from '@/components/layout/aside';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <main className="flex-grow lg:w-3/4">
            <article>
              <Hero />
              <About />
              <Services />
              <Collections />
              <Pricing />
              <Testimonials />
              <Partners />
              <Events />
              <Faq />
              <Careers />
              <Contact />
            </article>
          </main>
          <Aside />
        </div>
      </div>
      <Footer />
    </div>
  );
}