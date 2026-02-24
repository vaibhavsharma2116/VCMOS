import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';
import { Award, Target, TrendingUp, Monitor, Users, Settings, Check } from 'lucide-react';
import { coreServicesData } from '../data/mock';

const iconMap = {
  Award,
  Target,
  TrendingUp,
  Monitor,
  Users,
  Settings
};

const CoreServices = () => {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="w-16 h-1 bg-purple-600 mb-6 mx-auto"></div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            OUR
          </h2>
          <h3 className="text-4xl md:text-6xl font-bold text-gray-900">
            CORE SERVICES
          </h3>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {coreServicesData.map((service) => {
            const IconComponent = iconMap[service.icon];
            return (
              <Card 
                key={service.id}
                className="border-2 border-gray-200 hover:border-purple-600 transition-all duration-300 hover:shadow-xl bg-white group"
              >
                <CardHeader>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-14 h-14 rounded-lg bg-gray-900 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                      <IconComponent className="h-7 w-7 text-white" />
                    </div>
                    <CardTitle className="text-xl md:text-2xl font-bold text-gray-900 pt-2">
                      {service.id}. {service.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {service.items.map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-purple-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CoreServices;
