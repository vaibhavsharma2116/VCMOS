import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription } from './ui/card';
import { TrendingUp, Target, BarChart3, Filter, Users, Settings } from 'lucide-react';
import { servicesData } from '../data/mock';

const iconMap = {
  TrendingUp,
  Target,
  BarChart3,
  Filter,
  Users,
  Settings
};

const Services = () => {
  return (
    <section className="py-24 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive marketing leadership tailored to your business needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service) => {
            const IconComponent = iconMap[service.icon];
            return (
              <Card 
                key={service.id}
                className="border-2 border-gray-200 hover:border-gray-900 transition-all duration-300 hover:shadow-xl cursor-pointer group bg-white"
              >
                <CardHeader className="space-y-4">
                  <div className="w-14 h-14 rounded-lg bg-gray-900 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="h-7 w-7 text-white" />
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600 leading-relaxed">
                    {service.description}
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

export default Services;
