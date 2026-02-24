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
                src="https://customer-assets.emergentagent.com/job_virtual-cmo/artifacts/rasak30r_Screenshot%202026-02-22%20185458.png"
                alt="Jay Gupta - Founder & Virtual CMO"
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
              <p className="text-lg text-gray-800 leading-relaxed">
                {companyOwnerData.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyOwner;
