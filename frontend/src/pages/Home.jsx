import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import WhyHire from '../components/WhyHire';
import Results from '../components/Results';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <About />
      <Services />
      <WhyHire />
      <Results />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
};

export default Home;
