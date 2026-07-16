import Navbar from '@/components/layout/Navbar/Navbar';
import Hero from '@/components/sections/Hero/Hero';
import LogoBar from '@/components/sections/LogoBar/LogoBar';
import MetricCards from '@/components/sections/MetricCards/MetricCards';
import Capabilities from '@/components/sections/Capabilities/Capabilities';
import Workflow from '@/components/sections/Workflow/Workflow';
import ProductConsole from '@/components/sections/ProductConsole/ProductConsole';
import Testimonials from '@/components/sections/Testimonials/Testimonials';
import CTA from '@/components/sections/CTA/CTA';
import Footer from '@/components/layout/Footer/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <LogoBar />
        <MetricCards />
        <Capabilities />
        <Workflow />
        <ProductConsole />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
