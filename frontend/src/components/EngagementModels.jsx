import React from 'react';
import { engagementModelsData } from '../data/mock';

const EngagementModels = () => {
  const modelImages = [
    "https://images.pexels.com/photos/3758159/pexels-photo-3758159.jpeg",
    "https://images.pexels.com/photos/1367274/pexels-photo-1367274.jpeg",
    "https://images.pexels.com/photos/3758159/pexels-photo-3758159.jpeg"
  ];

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

          {/* Right side - Vertical Image Stack */}
          <div className="lg:w-1/2">
            <div className="flex flex-col items-center gap-8">
              {modelImages.map((img, index) => (
                <div 
                  key={index}
                  className="w-64 h-64 rounded-3xl overflow-hidden border-4 border-purple-600 shadow-xl"
                >
                  <img 
                    src={img}
                    alt={`Engagement model ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EngagementModels;
