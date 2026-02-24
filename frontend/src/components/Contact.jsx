import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Send } from 'lucide-react';
import { contactFormFields } from '../data/mock';
import { toast } from 'sonner';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock submission - frontend only
    console.log('Form submitted:', formData);
    toast.success('Message sent successfully! We\'ll get back to you soon.');
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      company: '',
      message: ''
    });
  };

  return (
    <section id="contact" className="py-24 px-6 bg-white">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Let's Talk Growth
          </h2>
          <p className="text-lg text-gray-600">
            Ready to transform your marketing? Get in touch for a free strategy consultation.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <Input
              type="text"
              name="name"
              placeholder={contactFormFields.namePlaceholder}
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-6 text-lg border-2 border-gray-300 focus:border-gray-900 transition-colors"
            />
          </div>

          <div>
            <Input
              type="email"
              name="email"
              placeholder={contactFormFields.emailPlaceholder}
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-6 text-lg border-2 border-gray-300 focus:border-gray-900 transition-colors"
            />
          </div>

          <div>
            <Input
              type="text"
              name="company"
              placeholder={contactFormFields.companyPlaceholder}
              value={formData.company}
              onChange={handleChange}
              required
              className="w-full px-4 py-6 text-lg border-2 border-gray-300 focus:border-gray-900 transition-colors"
            />
          </div>

          <div>
            <Textarea
              name="message"
              placeholder={contactFormFields.messagePlaceholder}
              value={formData.message}
              onChange={handleChange}
              required
              rows={6}
              className="w-full px-4 py-4 text-lg border-2 border-gray-300 focus:border-gray-900 transition-colors resize-none"
            />
          </div>

          <Button 
            type="submit"
            size="lg"
            className="w-full bg-gray-900 text-white hover:bg-gray-800 font-semibold py-6 text-lg group transition-all duration-300"
          >
            {contactFormFields.submitText}
            <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
