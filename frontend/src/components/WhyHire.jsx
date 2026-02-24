import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription } from './ui/card';
import { DollarSign, PieChart, Zap, Rocket } from 'lucide-react';
import { whyHireData } from '../data/mock';

const iconMap = {
  DollarSign,
  PieChart,
  Zap,
  Rocket
};

const WhyHire = () => {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why Hire a Virtual CMO?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Strategic marketing leadership that drives results without the overhead
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {whyHireData.map((item) => {
            const IconComponent = iconMap[item.icon];
            return (
              <Card 
                key={item.id}
                className="border-2 border-gray-200 hover:border-gray-900 transition-all duration-300 text-center bg-white hover:shadow-lg"
              >
                <CardHeader className="space-y-4">
                  <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto">
                    <IconComponent className="h-8 w-8 text-gray-900" />
                  </div>
                  <CardTitle className="text-lg font-bold text-gray-900">
                    {item.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600 leading-relaxed">
                    {item.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyHire;
