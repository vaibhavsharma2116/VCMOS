import React, { useState, useEffect } from 'react';
import './index.css';

interface FormData {
  name: string;
  email: string;
  company: string;
  message: string;
}

const App: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  useEffect(() => {
    // Scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.service-card, .why-item, .result-box, .testimonial-card');
    fadeElements.forEach(el => {
      el.classList.add('fade-in');
      observer.observe(el);
    });

    return () => {
      fadeElements.forEach(el => observer.unobserve(el));
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      showNotification('Please fill in all required fields.', 'error');
      return;
    }
    
    if (!isValidEmail(formData.email)) {
      showNotification('Please enter a valid email address.', 'error');
      return;
    }
    
    showNotification('Thank you for your message! I will get back to you soon.', 'success');
    setFormData({ name: '', email: '', company: '', message: '' });
  };

  const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const showNotification = (message: string, type: 'success' | 'error' | 'info') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };

  return (
    <div className="App">
      {/* Header */}
      <header className="header">
        <div className="container">
          <nav className="navbar">
            <div className="nav-brand">
              <h2>Virtual CMO</h2>
            </div>
            <div className="nav-links">
              <a href="#about">About</a>
              <a href="#services">Services</a>
              <a href="#contact">Contact</a>
            </div>
          </nav>
        </div>
      </header>

      {/* Notification */}
      {notification && (
        <div className={`notification notification-${notification.type}`} style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          padding: '15px 20px',
          borderRadius: '8px',
          color: 'white',
          fontWeight: '500',
          zIndex: 1000,
          transform: 'translateX(0)',
          transition: 'transform 0.3s ease',
          maxWidth: '300px',
          backgroundColor: notification.type === 'success' ? '#10b981' : 
                         notification.type === 'error' ? '#ef4444' : '#3b82f6'
        }}>
          {notification.message}
        </div>
      )}

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-pattern"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Your Vision, Our Strategy, Unmatched Growth.</h1>
            <p className="hero-subtitle">Partner with a Virtual CMO to transform your marketing and accelerate your business objectives.</p>
            <button className="cta-button" onClick={() => scrollToSection('contact')}>Book a Strategy Call</button>
          </div>
        </div>
      </section>

      {/* About VCMO Section */}
      <section id="about-vcmo" className="about-vcmo-section">
        <div className="container">
          <div className="about-vcmo-content">
            <div className="about-vcmo-text">
              <h2 className="section-title">ABOUT<br/>VCMO</h2>
              <p>
                We are a strategic <strong>Virtual CMO (Chief Marketing Officer)</strong> service company dedicated to help startups, growing businesses, and
                future entrepreneurs in order to build strong brands and achieve sustainable growth.
              </p>
              <p>
                We work as an extended leadership arm of our organisation, providing end to end marketing strategy, execution, and growth
                support - without the cost of a full-time CMO.
              </p>
              <p>
                Our approach combines strategy, creativity, data and execution, ensuring marketing is not just an expense but a measurable
                growth engine for your business.
              </p>
            </div>
            <div className="about-vcmo-image-container">
              <img src="https://via.placeholder.com/500x600/6c757d/ffffff?text=VCMO+Office" alt="VCMO Office Building" className="about-vcmo-image" />
            </div>
          </div>
        </div>
      </section>
      <section id="about" className="about-owner-section">
        <div className="container">
          <div className="about-owner-content">
            <div className="owner-image-container">
              <img src="https://via.placeholder.com/400x500/343a40/ffffff?text=Jay+Gupta" alt="Jay Gupta" className="owner-image" />
            </div>
            <div className="owner-details">
              <h2 className="section-title">ABOUT OUR<br/>COMPANY OWNER</h2>
              <h3>JAY GUPTA - FOUNDER & VIRTUAL CMO</h3>
              <p>
                <strong>JAY GUPTA</strong> is a seasoned business and marketing leader with <strong>15+ years of experience in brand development, sales and marketing.</strong>
                He has worked closely with startups, emerging brands, and growing businesses to build strong market positioning and scalable revenue systems.
              </p>
              <p>
                With deep expertise in brand strategy, go-to-market planning, sales growth and execution-led marketing, JAY brings a practical, result-oriented approach rather than just theoretical planning. His leadership focuses on aligning branding, marketing and sales to derive sustainable growth.
              </p>
              <p>
                Under his guidance, the VIRTUAL CMO Model is designed to act as a true business partner-helping companies move from vision to execution with clarity and accountability.
              </p>
              <p>
                JAY has successfully built and scaled 3 brands of his own, giving him first-hand entrepreneurial experience and a strong understanding of real-world business challenges. In addition, He is a Mentor of Change with NITI Ayog, Government of India, where he contributes to mentoring startups and guiding young entrepreneurs on strategy, growth and execution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section id="mission-vision" className="mission-vision-section">
        <div className="container">
          <h2 className="section-title">OUR FUTURE OUTLOOKS</h2>
          <div className="mission-vision-content">
            <div className="mission-item">
              <h3>MISSION</h3>
              <p>To empower businesses with <strong>strategic marketing leadership and execution excellence</strong>, enabling them to build powerful brands and achieve long term growth.</p>
            </div>
            <div className="vision-item">
              <h3>VISION</h3>
              <p>To become a <strong>trusted growth partner</strong> for startups and businesses across India and Global Markets.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="why-choose-us" className="why-choose-us-section">
        <div className="container">
          <h2 className="section-title">
            <span className="why-text">WHY</span>
            <span className="choose-us-text">CHOOSE US</span>
          </h2>
          <div className="why-choose-us-content">
            <div className="why-choose-us-text-content">
              <ul>
                <li>C-Suite level marketing leadership without the full-time cost</li>
                <li>Strong focus on execution, not just planning</li>
                <li>Startup-friendly, scalable, and result-oriented approach</li>
                <li>Experience across multiple industries</li>
                <li>Transparent communication & Measurable outcomes</li>
              </ul>
            </div>
            <div className="why-choose-us-images">
              <div className="why-image-grid">
                <div className="why-image-item">
                  <img src="https://via.placeholder.com/150x150/495057/ffffff?text=Team+1" alt="Team member 1" />
                </div>
                <div className="why-image-item">
                  <img src="https://via.placeholder.com/150x150/495057/ffffff?text=Team+2" alt="Team member 2" />
                </div>
                <div className="why-image-item">
                  <img src="https://via.placeholder.com/150x150/495057/ffffff?text=Team+3" alt="Team member 3" />
                </div>
                <div className="why-image-item">
                  <img src="https://via.placeholder.com/150x150/495057/ffffff?text=Team+4" alt="Team member 4" />
                </div>
                <div className="why-image-item">
                  <img src="https://via.placeholder.com/150x150/495057/ffffff?text=Team+5" alt="Team member 5" />
                </div>
                <div className="why-image-item">
                  <img src="https://via.placeholder.com/150x150/495057/ffffff?text=Team+6" alt="Team member 6" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Serve Section */}
      <section id="who-we-serve" className="who-we-serve-section">
        <div className="container">
          <div className="who-we-serve-content">
            <div className="who-we-serve-text-content">
              <h2 className="section-title">
                <span className="who-we-text">WHO WE</span>
                <span className="serve-text">SERVE</span>
              </h2>
              <p className="intro-text">We provide tailored Virtual CMO services for:</p>
              <ul>
                <li>
                  <strong>Startups</strong> - From Idea stage to market launch.
                </li>
                <li>
                  <strong>Running Businesses</strong> - Scaling Growth, Improving Visibility and Increasing Revenue.
                </li>
                <li>
                  <strong>Upcoming Entrepreneurs</strong> - Businesses in planning or pre-launch phase.
                </li>
              </ul>
            </div>
            <div className="who-we-serve-image-container">
              <img src="https://via.placeholder.com/600x400/6c757d/ffffff?text=Business+Meeting" alt="Business Meeting" className="who-we-serve-image" />
            </div>
          </div>
        </div>
      </section>

      {/* Engagement Models Section */}
      <section id="engagement-models" className="engagement-models-section">
        <div className="container">
          <h2 className="section-title">ENGAGEMENT MODELS</h2>
          <div className="engagement-content">
            <ul className="engagement-list">
              <li>Monthly Virtual CMO Retainer</li>
              <li>Project Based Marketing Strategy</li>
              <li>Brand Launch & Growth Packages</li>
              <li>Performance and Scale-Up Programs</li>
            </ul>
            <div className="engagement-images">
              <div className="engagement-image-item">
                <img src="https://via.placeholder.com/200x250/6c757d/ffffff?text=Strategy" alt="Marketing Strategy" />
              </div>
              <div className="engagement-image-item">
                <img src="https://via.placeholder.com/200x250/6c757d/ffffff?text=Growth" alt="Business Growth" />
              </div>
              <div className="engagement-image-item">
                <img src="https://via.placeholder.com/200x250/6c757d/ffffff?text=Execution" alt="Marketing Execution" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services" id="services">
        <div className="container">
          <h2 className="section-title">OUR CORE SERVICES</h2>
          <div className="services-content">
            <div className="service-category">
              <h3>1. Market Growth and Execution Support</h3>
              <ul>
                <li>Growth Marketing Frameworks</li>
                <li>Sales Funnel Design and Optimisation</li>
                <li>Performance Tracking and Reporting</li>
                <li>Revenue-focused campaign planning</li>
              </ul>
            </div>
            <div className="service-category">
              <h3>2. Digital Marketing Services</h3>
              <ul>
                <li>Social Media Marketing and Management</li>
                <li>Performance Marketing (Meta, Google, Youtube ads)</li>
                <li>SEO & Content Marketing</li>
                <li>Website & Landing Page Strategy</li>
              </ul>
            </div>
            <div className="service-category">
              <h3>3. Brand Strategy & Creative Services</h3>
              <ul>
                <li>Brand Identity & Positioning</li>
                <li>Creative Content Development</li>
                <li>Visual Design & UI/UX</li>
                <li>Brand Guidelines & Style Guides</li>
              </ul>
            </div>
            <div className="service-category">
              <h3>4. Analytics & Performance Services</h3>
              <ul>
                <li>Marketing Analytics & Dashboards</li>
                <li>A/B Testing & Conversion Optimisation</li>
                <li>Customer Journey Mapping</li>
                <li>ROI Analysis & Reporting</li>
              </ul>
            </div>
            <div className="service-category">
              <h3>5. Influencer & Creator Marketing</h3>
              <ul>
                <li>Influencer Identification & Onboarding</li>
                <li>Campaign Planning and Execution</li>
                <li>Affiliate & Collaborator Programs</li>
                <li>Brand Collaborations and Partnerships</li>
              </ul>
            </div>
            <div className="service-category">
              <h3>6. Marketing Team and Vendor Management</h3>
              <ul>
                <li>Hiring and Managing Marketing teams</li>
                <li>Agency and Vendor Coordination</li>
                <li>KPI Setting & Performance Monitoring</li>
                <li>Process and System Setup</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Our Working Model Section */}
      <section className="working-model">
        <div className="container">
          <div className="working-model-content">
            <div className="working-model-text">
              <h2 className="section-title">OUR <br />WORKING MODEL</h2>
              <p className="subtitle">(VIRTUAL CMO APPROACH)</p>
              <ul>
                <li>Dedicated Virtual CMO aligned with your business goals</li>
                <li>Weekly / Monthly Strategy Reviews</li>
                <li>Hands-on execution support</li>
                <li>Clear KPI's & Performance Metrics</li>
                <li>Flexible Engagement Models</li>
              </ul>
            </div>
            <div className="working-model-image">
              <img src="https://via.placeholder.com/600x400/6c757d/ffffff?text=Working+Model" alt="Working Model" />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-us">
        <div className="container">
          <div className="why-choose-us-content">
            <div className="why-choose-us-text">
              <h2 className="section-title">WHY <br />CHOOSE US</h2>
              <ul>
                <li>C-Suite level marketing leadership without the full-time cost</li>
                <li>Strong focus on execution, not just planning</li>
                <li>Startup-friendly, scalable, and result-oriented approach</li>
                <li>Experience across multiple industries</li>
                <li>Transparent communication & Measurable outcomes</li>
              </ul>
            </div>
            <div className="why-choose-us-images">
              <div className="image-grid">
                <img src="https://via.placeholder.com/200x200/6c757d/ffffff?text=Image+1" alt="Why Choose Us 1" />
                <img src="https://via.placeholder.com/200x200/6c757d/ffffff?text=Image+2" alt="Why Choose Us 2" />
                <img src="https://via.placeholder.com/200x200/6c757d/ffffff?text=Image+3" alt="Why Choose Us 3" />
                <img src="https://via.placeholder.com/200x200/6c757d/ffffff?text=Image+4" alt="Why Choose Us 4" />
                <img src="https://via.placeholder.com/200x200/6c757d/ffffff?text=Image+5" alt="Why Choose Us 5" />
                <img src="https://via.placeholder.com/200x200/6c757d/ffffff?text=Image+6" alt="Why Choose Us 6" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="case-studies">
        <div className="container">
          <h2 className="section-title">CASE STUDIES</h2>
          <div className="results-grid">
            <div className="result-box">
              <div className="result-number">327%</div>
              <div className="result-label">Revenue Growth</div>
              <div className="result-description">B2B SaaS client scaled from $2M to $8.5M ARR in 18 months</div>
            </div>
            <div className="result-box">
              <div className="result-number">248%</div>
              <div className="result-label">Lead Increase</div>
              <div className="result-description">DTC brand increased qualified leads by 2.5x in 12 months</div>
            </div>
            <div className="result-box">
              <div className="result-number">4.2x</div>
              <div className="result-label">ROI Improvement</div>
              <div className="result-description">Marketing ROI increased from 2.1x to 8.8x across all channels</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <div className="container">
          <h2 className="section-title">CLIENT TESTIMONIALS</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"Working with our Virtual CMO transformed our marketing approach. We went from scattered tactics to a cohesive strategy that delivered measurable results."</p>
              </div>
              <div className="testimonial-author">
                <div className="author-info">
                  <div className="author-name">Sarah Chen</div>
                  <div className="author-title">CEO, TechStart Inc.</div>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"The Virtual CMO model gave us access to executive-level marketing expertise without the overhead. Our revenue grew 3x in just 18 months."</p>
              </div>
              <div className="testimonial-author">
                <div className="author-info">
                  <div className="author-name">Michael Rodriguez</div>
                  <div className="author-title">Founder, GrowthLabs</div>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"Finally, marketing that actually drives business results. The focus on execution and measurable outcomes changed everything for us."</p>
              </div>
              <div className="testimonial-author">
                <div className="author-info">
                  <div className="author-name">Emily Watson</div>
                  <div className="author-title">CMO, ScaleUp Solutions</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact" id="contact">
        <div className="container">
          <h2 className="section-title">LET'S BUILD,<br/>GROW AND<br/>SCALE TOGETHER</h2>
          <div className="contact-content">
            <div className="contact-text">
              <p>Ready to scale your marketing and drive measurable growth? Let's discuss your challenges and opportunities in a complimentary strategy session.</p>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="text"
                  id="company"
                  name="company"
                  placeholder="Company Name"
                  value={formData.company}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell me about your marketing challenges and goals..."
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <button type="submit" className="submit-button">Send Message</button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-nav">
              <a href="#about">About</a>
              <a href="#services">Services</a>
              <a href="#contact">Contact</a>
            </div>
            <div className="footer-social">
              <a href="https://linkedin.com" className="social-link" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-linkedin"></i>
              </a>
            </div>
            <div className="footer-copyright">
              <p>&copy; 2024 Virtual CMO. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
