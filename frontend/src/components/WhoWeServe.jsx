import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Rocket, TrendingUp, Lightbulb } from 'lucide-react';
import { whoWeServeData } from '../data/mock';

const iconMap = {
  Rocket,
  TrendingUp,
  Lightbulb
};

const WhoWeServe = () => {
  return (
    <section className="py-24 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Left side - Image */}
          <div className="lg:w-1/2 order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-purple-600">
              <img 
                src="https://images.pexels.com/photos/1367274/pexels-photo-1367274.jpeg"
                alt="Business Meeting"
                className="w-full h-[500px] object-cover"
              />
            </div>
          </div>

          {/* Right side - Content */}
          <div className="lg:w-1/2 order-1 lg:order-2">
            <div className="mb-8">
              <div className="w-16 h-1 bg-purple-600 mb-4"></div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                WHO WE
              </h2>
              <h3 className="text-4xl md:text-5xl font-bold text-gray-900">
                SERVE
              </h3>
            </div>

            <p className="text-lg text-gray-700 mb-8">
              We provide tailored Virtual CMO services for:
            </p>

            <div className="space-y-6">
              {whoWeServeData.map((item) => {
                const IconComponent = iconMap[item.icon];
                return (
                  <div 
                    key={item.id}
                    className="flex items-start gap-4 p-6 bg-white rounded-lg border-2 border-gray-200 hover:border-purple-600 transition-all duration-300 shadow-sm hover:shadow-md"
                  >
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gray-900 flex items-center justify-center">
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-gray-900 mb-1">
                        {item.title}
                      </h4>
                      <p className="text-gray-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeServe;
