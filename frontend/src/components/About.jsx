import React from 'react';
import { Check } from 'lucide-react';
import { aboutData } from '../data/mock';

const About = () => {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-center">
          {aboutData.title}
        </h2>
        <p className="text-lg text-gray-700 mb-12 leading-relaxed text-center max-w-3xl mx-auto">
          {aboutData.description}
        </p>
        
        <div className="grid md:grid-cols-2 gap-6 mt-12">
          {aboutData.highlights.map((highlight, index) => (
            <div 
              key={index}
              className="flex items-start gap-4 p-6 bg-gray-50 rounded-lg border border-gray-200 hover:border-gray-300 transition-all duration-300"
            >
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-black flex items-center justify-center mt-1">
                <Check className="h-4 w-4 text-white" />
              </div>
              <p className="text-gray-800 leading-relaxed">{highlight}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
