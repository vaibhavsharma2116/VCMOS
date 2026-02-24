import React from 'react';
import { whyChooseUsData } from '../data/mock';

const WhyChooseUs = () => {
  const teamImages = [
    "https://images.pexels.com/photos/3758159/pexels-photo-3758159.jpeg",
    "https://images.pexels.com/photos/3758159/pexels-photo-3758159.jpeg",
    "https://images.pexels.com/photos/1367274/pexels-photo-1367274.jpeg",
    "https://images.pexels.com/photos/3758159/pexels-photo-3758159.jpeg",
    "https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg",
    "https://images.pexels.com/photos/3758159/pexels-photo-3758159.jpeg"
  ];

  return (
    <section className="py-24 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Left side - Content */}
          <div className="lg:w-1/2">
            <div className="mb-8">
              <div className="w-16 h-1 bg-purple-600 mb-4"></div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                WHY
              </h2>
              <h3 className="text-4xl md:text-5xl font-bold text-gray-900">
                CHOOSE US
              </h3>
            </div>

            <div className="space-y-4 mt-12">
              {whyChooseUsData.reasons.map((reason, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-4"
                >
                  <div className="w-2 h-2 rounded-full bg-purple-600 flex-shrink-0 mt-2"></div>
                  <p className="text-lg text-gray-800 leading-relaxed">
                    {reason}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right side - Image Grid */}
          <div className="lg:w-1/2">
            <div className="grid grid-cols-2 gap-4">
              {teamImages.map((img, index) => (
                <div 
                  key={index}
                  className="rounded-2xl overflow-hidden border-4 border-purple-600 shadow-lg"
                >
                  <img 
                    src={img}
                    alt={`Team member ${index + 1}`}
                    className="w-full h-48 object-cover"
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

export default WhyChooseUs;
