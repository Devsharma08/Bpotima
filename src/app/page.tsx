import Navbar from '@/components/layout/Navbar/Navbar';
import Hero from '@/components/sections/Hero/Hero';
import LogoBar from '@/components/sections/LogoBar/LogoBar';
import Problem from '@/components/sections/Problem/Problem';
import Workflow from '@/components/sections/Workflow/Workflow';
import Capabilities from '@/components/sections/Capabilities/Capabilities';
import ProductConsole from '@/components/sections/ProductConsole/ProductConsole';
import MetricCards from '@/components/sections/MetricCards/MetricCards';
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
        <Problem />
        <Workflow />
        <Capabilities />
        <ProductConsole />
        <MetricCards />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
