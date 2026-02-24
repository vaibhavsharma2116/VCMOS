import React from 'react';
import { Check } from 'lucide-react';
import { aboutData } from '../data/mock';

const About = () => {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Left side - Content */}
          <div className="lg:w-1/2">
            <div className="mb-6">
              <div className="w-16 h-1 bg-purple-600 mb-4"></div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
                ABOUT
              </h2>
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900">
                VCMO
              </h3>
            </div>
            
            <div className="space-y-6">
              {aboutData.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-lg text-gray-700 leading-relaxed">
                  {index === 0 ? (
                    <>
                      We are a strategic <span className="font-bold">Virtual CMO (Chief Marketing Officer)</span> service company dedicated to help the startups, growing businesses, and future entrepreneurs in order to build strong brands and achieve sustainable growth.
                    </>
                  ) : (
                    paragraph
                  )}
                </p>
              ))}
            </div>
          </div>

          {/* Right side - Image */}
          <div className="lg:w-1/2">
            <div className="relative rounded-lg overflow-hidden shadow-xl">
              <img 
                src="https://images.unsplash.com/39/lIZrwvbeRuuzqOoWJUEn_Photoaday_CSD%20%281%20of%201%29-5.jpg"
                alt="Corporate Building"
                className="w-full h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
