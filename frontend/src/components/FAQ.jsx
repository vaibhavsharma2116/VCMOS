import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';
import { faqData } from '../data/mock';
import { HelpCircle } from 'lucide-react';

const FAQ = () => {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <HelpCircle className="h-12 w-12 text-purple-600" />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              {faqData.title}
            </h2>
          </div>
          <div className="w-32 h-1 bg-gradient-to-r from-purple-600 to-purple-400 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600">
            Everything you need to know about Virtual CMO services
          </p>
        </div>

        {/* FAQ Accordion */}
        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqData.questions.map((faq) => (
            <AccordionItem 
              key={faq.id} 
              value={`item-${faq.id}`}
              className="border-2 border-gray-200 rounded-lg px-6 hover:border-purple-600 transition-all duration-300 bg-white shadow-sm hover:shadow-md"
            >
              <AccordionTrigger className="text-left hover:no-underline py-6">
                <div className="flex items-start gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-sm">
                    Q{faq.id}
                  </span>
                  <span className="text-lg font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pl-12 pr-4 pb-6">
                <div className="space-y-4">
                  {faq.answer && (
                    <p className="text-gray-700 leading-relaxed">
                      {faq.answer}
                    </p>
                  )}
                  
                  {faq.points && (
                    <ul className="space-y-2">
                      {faq.points.map((point, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <span className="text-purple-600 font-bold mt-1">■</span>
                          <span className="text-gray-700 leading-relaxed">{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {faq.note && (
                    <p className="text-gray-600 italic mt-4 pl-4 border-l-4 border-purple-600">
                      {faq.note}
                    </p>
                  )}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* CTA at bottom */}
        <div className="mt-16 text-center bg-gradient-to-r from-purple-50 to-purple-100 rounded-2xl p-8 border-2 border-purple-600">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Still have questions?
          </h3>
          <p className="text-gray-700 mb-6">
            Let's discuss how a Virtual CMO can help transform your business
          </p>
          <button
            onClick={() => {
              const contactSection = document.getElementById('contact');
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Get in Touch
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
