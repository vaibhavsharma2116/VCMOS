import React from 'react';
import { Check } from 'lucide-react';
import { workingModelData } from '../data/mock';

const WorkingModel = () => {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Left side - Content */}
          <div className="lg:w-1/2">
            <div className="mb-8">
              <div className="w-16 h-1 bg-purple-600 mb-4"></div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                OUR
              </h2>
              <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
                WORKING MODEL
              </h3>
              <p className="text-2xl text-gray-700 italic">
                {workingModelData.subtitle}
              </p>
            </div>

            <div className="space-y-4 mt-12">
              {workingModelData.items.map((item, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-4"
                >
                  <div className="w-2 h-2 rounded-full bg-purple-600 flex-shrink-0 mt-2"></div>
                  <p className="text-lg text-gray-800 leading-relaxed">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right side - Image */}
          <div className="lg:w-1/2">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-purple-600">
              <img 
                src="https://customer-assets.emergentagent.com/job_virtual-cmo/artifacts/bsonu1tj_Screenshot%202026-02-22%20185330.png"
                alt="Virtual CMO Working Model"
                className="w-full h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkingModel;
