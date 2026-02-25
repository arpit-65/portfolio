import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Marquee from './components/Marquee';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CursorGlow from './components/CursorGlow';
import ScrollAnimator from './components/ScrollAnimator';

export default function Home() {
  return (
    <>
      <CursorGlow />
      <div className="noiseOverlay"></div>
      <ScrollAnimator />
      <Header />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Marquee />
      <Contact />
      <Footer />
    </>
  );
}
