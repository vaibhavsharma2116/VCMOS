import React from 'react';
import { companyOwnerData } from '../data/mock';

const CompanyOwner = () => {
  return (
    <section className="py-24 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Left side - Image */}
          <div className="lg:w-1/2 order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-purple-600">
              <img 
                src={companyOwnerData.image}
                alt={companyOwnerData.name}
                className="w-full h-auto object-contain"
              />
            </div>
          </div>

          {/* Right side - Content */}
          <div className="lg:w-1/2 order-1 lg:order-2">
            <div className="mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                ABOUT OUR
              </h2>
              <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
                COMPANY<br />OWNER
              </h3>
              <div className="w-full h-1 bg-purple-600 mb-8"></div>
            </div>

            <div className="bg-white p-8 rounded-lg border-2 border-purple-600 shadow-lg">
              <h4 className="text-2xl font-bold mb-6" style={{ color: '#059669' }}>
                {companyOwnerData.name}
              </h4>
              
              <div className="space-y-6">
                {companyOwnerData.paragraphs.map((paragraph, index) => (
                  <p key={index} className="text-gray-800 leading-relaxed">
                    {paragraph.includes('brand strategy') ? (
                      <>
                        With deep expertise in <span className="font-semibold">brand strategy, go-to-market planning, sales growth and execution-led marketing</span>, JAY brings a practical, result-oriented approach rather than just theoritical planning. His leadership focuses on aligning branding, marketing, marketing and sales to derive sustainable growth.
                      </>
                    ) : paragraph.includes('designed to act') ? (
                      <>
                        Under his guidance, the VIRTUAL CMO Model is <span className="font-semibold">designed to act as a true business partner-helping companies</span> move from vision to execution with clarity and accountability.
                      </>
                    ) : paragraph.includes('3 brands') ? (
                      <>
                        JAY has successfully built and scaled <span className="font-semibold">3 brands of his own</span>, giving him first hand entrepreneurial experience and a strong understanding of real-world business challenges. In addition, He is a <span className="font-semibold">Mentor of Change with NITI Ayog, Government of India</span>, where he contributes to mentoring startups and guiding young entrepreneurs on strategy, growth and execution.
                      </>
                    ) : (
                      paragraph
                    )}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyOwner;
