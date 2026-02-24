import React from 'react';
import { companyOwnerData } from '../data/mock';

const CompanyOwner = () => {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        {/* Section 1: Image Left, Content Right */}
        <div className="flex flex-col lg:flex-row items-center gap-12 mb-24">
          {/* Left side - Image */}
          <div className="lg:w-1/2 order-2 lg:order-1">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-purple-600 rounded-3xl transform rotate-3"></div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img 
                  src={companyOwnerData.image}
                  alt={companyOwnerData.name}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right side - Content */}
          <div className="lg:w-1/2 order-1 lg:order-2">
            <div className="mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                ABOUT OUR
              </h2>
              <h3 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                COMPANY<br />OWNER
              </h3>
              <div className="w-32 h-1 bg-gradient-to-r from-purple-600 to-purple-400 mb-8"></div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-xl border-2 border-purple-600">
              <h4 className="text-2xl md:text-3xl font-bold mb-6 text-green-600">
                {companyOwnerData.name}
              </h4>
              
              <p className="text-lg text-gray-800 leading-relaxed">
                <span className="font-bold">JAY GUPTA</span> is a seasoned business and marketing leader with{' '}
                <span className="font-bold text-gray-900">15+ years of experience</span> in{' '}
                <span className="font-bold">brand development, sales and marketing.</span>{' '}
                He has worked closely with startups, emerging brands, and growing businesses to build strong market positioning and scalable revenue systems.
              </p>
            </div>
          </div>
        </div>

        {/* Section 2: Content Left, Image Right */}
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Left side - Content */}
          <div className="lg:w-1/2">
            <div className="mb-6">
              <h4 className="text-2xl md:text-3xl font-bold mb-6 text-green-600">
                JAY GUPTA - FOUNDER & VIRTUAL CMO
              </h4>
              <div className="w-32 h-1 bg-gradient-to-r from-purple-600 to-purple-400 mb-8"></div>
            </div>

            <div className="space-y-6 bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg border-2 border-gray-200">
              <p className="text-gray-800 leading-relaxed">
                With deep expertise in <span className="font-bold text-gray-900">brand strategy, go-to-market planning, sales growth and execution-led marketing</span>, JAY brings a practical, result-oriented approach rather than just theoritical planning. His leadership focuses on aligning branding, marketing, marketing and sales to derive sustainable growth.
              </p>

              <p className="text-gray-800 leading-relaxed">
                Under his guidance, the VIRTUAL CMO Model is <span className="font-bold text-gray-900">designed to act as a true business partner-helping companies</span> move from vision to execution with clarity and accountability.
              </p>

              <p className="text-gray-800 leading-relaxed">
                JAY has successfully built and scaled <span className="font-bold text-gray-900">3 brands of his own</span>, giving him first hand entrepreneurial experience and a strong understanding of real-world business challenges. In addition, He is a <span className="font-bold text-gray-900">Mentor of Change with NITI Ayog, Government of India</span>, where he contributes to mentoring startups and guiding young entrepreneurs on strategy, growth and execution.
              </p>
            </div>
          </div>

          {/* Right side - Image */}
          <div className="lg:w-1/2">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tl from-purple-400 to-purple-600 rounded-3xl transform -rotate-3"></div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img 
                  src={companyOwnerData.image2}
                  alt={companyOwnerData.name}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyOwner;
