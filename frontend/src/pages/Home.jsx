import React from 'react';
import Header from '../components/Header';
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
import FAQ from '../components/FAQ';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <div id="about">
        <About />
      </div>
      <WhoWeServe />
      <WorkingModel />
      <div id="services">
        <CoreServices />
      </div>
      <WhyChooseUs />
      <div id="engagement">
        <EngagementModels />
      </div>
      <WhyHire />
      <div id="results">
        <Results />
      </div>
      <FutureOutlooks />
      <CompanyOwner />
      <FAQ />
      <div id="testimonials">
        <Testimonials />
      </div>
      <div id="contact">
        <Contact />
      </div>
      <Footer />
    </div>
  );
};

export default Home;
