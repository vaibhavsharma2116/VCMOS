import React from 'react';
import { resultsData } from '../data/mock';

const Results = () => {
  return (
    <section className="py-24 px-6 bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Proven Results
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Data-driven strategies that deliver measurable business impact
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {resultsData.map((result) => (
            <div 
              key={result.id}
              className="text-center p-8 bg-gray-800 border-2 border-gray-700 rounded-lg hover:border-gray-500 transition-all duration-300"
            >
              <div className="text-5xl md:text-6xl font-bold text-white mb-4">
                {result.metric}
              </div>
              <div className="text-xl font-semibold text-gray-200 mb-2">
                {result.description}
              </div>
              <div className="text-gray-400">
                {result.details}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Results;
