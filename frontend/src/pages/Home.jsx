import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import WhoWeServe from '../components/WhoWeServe';
import WorkingModel from '../components/WorkingModel';
import CoreServices from '../components/CoreServices';
import WhyChooseUs from '../components/WhyChooseUs';
import EngagementModels from '../components/EngagementModels';
import WhyHire from '../components/WhyHire';
import Results from '../components/Results';
import FutureOutlooks from '../components/FutureOutlooks';
import CompanyOwner from '../components/CompanyOwner';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <About />
      <WhoWeServe />
      <WorkingModel />
      <CoreServices />
      <WhyChooseUs />
      <EngagementModels />
      <WhyHire />
      <Results />
      <FutureOutlooks />
      <CompanyOwner />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
};

export default Home;
