import React from 'react';
import { futureOutlooksData } from '../data/mock';

const FutureOutlooks = () => {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Left side - Content */}
          <div className="lg:w-1/2">
            <div className="mb-12">
              <div className="w-16 h-1 bg-purple-600 mb-4"></div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                OUR
              </h2>
              <h3 className="text-4xl md:text-5xl font-bold text-gray-900">
                FUTURE OUTLOOKS
              </h3>
            </div>

            {/* Mission */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-orange-100 px-4 py-2 rounded-lg">
                  <span className="text-orange-600 font-bold text-sm">MISSION</span>
                </div>
              </div>
              <p className="text-lg text-gray-800 leading-relaxed">
                <span className="font-bold">{futureOutlooksData.mission.title}:</span> {futureOutlooksData.mission.description.replace('MISSION: ', '')}
              </p>
            </div>

            {/* Vision */}
            <div>
              <p className="text-lg text-gray-800 leading-relaxed">
                <span className="font-bold">{futureOutlooksData.vision.title}:</span> {futureOutlooksData.vision.description.replace('VISION: ', '')}
              </p>
            </div>
          </div>

          {/* Right side - Image */}
          <div className="lg:w-1/2">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-purple-600">
              <img 
                src="https://customer-assets.emergentagent.com/job_virtual-cmo/artifacts/seheybmb_Screenshot%202026-02-22%20185438.png"
                alt="Future Outlooks"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FutureOutlooks;
