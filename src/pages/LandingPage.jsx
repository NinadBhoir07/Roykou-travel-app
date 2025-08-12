import Hero from '../components/landing/Hero';
import Features from '../components/landing/Features';
import Testimonials from '../components/landing/Testimonials';
import CTA from '../components/landing/CTA';
import Footer from '../components/common/Footer';

const LandingPage = ({ navigateTo }) => {
  return (
    <div className="min-h-screen">
      <Hero navigateTo={navigateTo} />
      <Features />
      <Testimonials />
      <CTA navigateTo={navigateTo} />
      <Footer />
    </div>
  );
};

export default LandingPage;