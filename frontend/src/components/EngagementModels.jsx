import React from 'react';
import { engagementModelsData } from '../data/mock';

const EngagementModels = () => {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Left side - Content */}
          <div className="lg:w-1/2">
            <div className="mb-12">
              <div className="w-16 h-1 bg-purple-600 mb-4"></div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                ENGAGEMENT
              </h2>
              <h3 className="text-4xl md:text-5xl font-bold text-gray-900">
                MODELS
              </h3>
            </div>

            <div className="space-y-4">
              {engagementModelsData.models.map((model, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-4"
                >
                  <div className="w-2 h-2 rounded-full bg-purple-600 flex-shrink-0 mt-2"></div>
                  <p className="text-lg text-gray-800 leading-relaxed">
                    {model}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right side - Image from slide */}
          <div className="lg:w-1/2">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-purple-600">
              <img 
                src="https://customer-assets.emergentagent.com/job_virtual-cmo/artifacts/7hyzgfgr_Screenshot%202026-02-22%20185415.png"
                alt="Engagement Models"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EngagementModels;
