import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { companyInfo } from '../data/mock';

const API_URL = process.env.REACT_APP_BACKEND_URL;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to submit form');
      }

      const result = await response.json();
      console.log('Form submitted successfully:', result);
      setSubmitted(true);
      
      // Reset form after 5 seconds
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          name: '',
          company: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        });
      }, 5000);
    } catch (err) {
      console.error('Error submitting form:', err);
      setError('Failed to submit form. Please try again or contact us directly.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="hero-grid-pattern"></div>
        <div className="page-hero-content">
          <div className="hero-label">DIRECT COMMAND LINE</div>
          <h1 className="page-hero-title">
            Let's Transform<br />
            <span className="text-brand">Your Operation</span>
          </h1>
          <p className="page-hero-subtitle">
            Schedule a free consultation to discuss your specific challenges and discover how we can 
            help you optimize, modernize, and future-proof your finishing operation.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="contact-content-section">
        <div className="contact-grid">
          {/* Contact Information */}
          <div className="contact-info-container">
            <div className="section-label">GET IN TOUCH</div>
            <h2 className="contact-section-title">Direct Access to<br />Our Experts</h2>
            
            <div className="contact-methods">
              <div className="contact-method">
                <div className="contact-method-icon">
                  <Phone size={24} />
                </div>
                <div className="contact-method-content">
                  <h4 className="contact-method-title">Phone</h4>
                  <a href={`tel:${companyInfo.phone}`} className="contact-method-link">
                    {companyInfo.phone}
                  </a>
                  <p className="contact-method-note">Available 24/7 for support tier clients</p>
                </div>
              </div>

              <div className="contact-method">
                <div className="contact-method-icon">
                  <Mail size={24} />
                </div>
                <div className="contact-method-content">
                  <h4 className="contact-method-title">Email</h4>
                  <a href={`mailto:${companyInfo.email}`} className="contact-method-link">
                    {companyInfo.email}
                  </a>
                  <p className="contact-method-note">Response within 24 hours</p>
                </div>
              </div>

              <div className="contact-method">
                <div className="contact-method-icon">
                  <MapPin size={24} />
                </div>
                <div className="contact-method-content">
                  <h4 className="contact-method-title">Location</h4>
                  <p className="contact-method-text">{companyInfo.location}</p>
                  <p className="contact-method-note">Serving the Pacific Northwest and beyond</p>
                </div>
              </div>
            </div>

            <div className="contact-hours">
              <h4 className="contact-hours-title">Business Hours</h4>
              <div className="contact-hours-content">
                <div className="hours-row">
                  <span>Monday - Friday:</span>
                  <span>8:00 AM - 6:00 PM PST</span>
                </div>
                <div className="hours-row">
                  <span>Saturday:</span>
                  <span>By Appointment</span>
                </div>
                <div className="hours-row">
                  <span>Sunday:</span>
                  <span>Emergency Support Only</span>
                </div>
              </div>
            </div>

            <div className="emergency-contact">
              <h4 className="emergency-title">Emergency Support</h4>
              <p className="emergency-text">
                For support tier clients experiencing critical equipment failures or production 
                emergencies, call our 24/7 line for immediate assistance.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-container">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-header">
                  <h3 className="form-title">Request a Consultation</h3>
                  <p className="form-subtitle">
                    Fill out the form below and we'll get back to you within 24 hours to discuss your needs.
                  </p>
                </div>

                <div className="form-group">
                  <label htmlFor="name" className="form-label">Full Name *</label>
                  <Input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="John Smith"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="company" className="form-label">Company Name *</label>
                  <Input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="Your Company LLC"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email" className="form-label">Email Address *</label>
                    <Input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="form-input"
                      placeholder="john@company.com"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone" className="form-label">Phone Number *</label>
                    <Input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="form-input"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject" className="form-label">Subject *</label>
                  <Input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="e.g., VOC Compliance Transition, Equipment Quote, Support Tier Inquiry"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">Message *</label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="form-textarea"
                    rows={6}
                    placeholder="Tell us about your operation, current challenges, and what you're looking to accomplish..."
                  />
                </div>

                {error && (
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '10px', 
                    padding: '15px', 
                    background: 'rgba(220, 38, 38, 0.1)', 
                    border: '1px solid #dc2626', 
                    borderRadius: '8px',
                    color: '#fca5a5'
                  }}>
                    <AlertCircle size={20} />
                    <span>{error}</span>
                  </div>
                )}

                <Button 
                  type="submit" 
                  className="btn-primary-custom w-full"
                  disabled={loading}
                >
                  {loading ? 'Sending...' : 'Send Message'}
                  <Send className="ml-2" size={18} />
                </Button>

                <p className="form-note">
                  * Required fields. Your information is confidential and will never be shared with third parties.
                </p>
              </form>
            ) : (
              <div className="form-success">
                <div className="success-icon">
                  <CheckCircle size={64} />
                </div>
                <h3 className="success-title">Message Sent Successfully!</h3>
                <p className="success-text">
                  Thank you for reaching out. We'll review your inquiry and get back to you within 24 hours 
                  to schedule your free consultation.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="contact-why-section">
        <div className="section-header">
          <div className="section-label">WHAT TO EXPECT</div>
          <h2 className="section-title">Your Consultation<br />Process</h2>
        </div>

        <div className="consultation-process">
          <div className="consultation-step">
            <div className="consultation-number">01</div>
            <h4 className="consultation-title">Initial Discussion</h4>
            <p className="consultation-description">
              We'll spend 30-60 minutes understanding your operation, challenges, and goals. No sales 
              pitch—just strategic questions.
            </p>
          </div>

          <div className="consultation-step">
            <div className="consultation-number">02</div>
            <h4 className="consultation-title">Preliminary Assessment</h4>
            <p className="consultation-description">
              Based on our discussion, we'll provide initial insights and recommendations, including 
              potential ROI and timeline estimates.
            </p>
          </div>

          <div className="consultation-step">
            <div className="consultation-number">03</div>
            <h4 className="consultation-title">Proposal & Next Steps</h4>
            <p className="consultation-description">
              If there's a fit, we'll create a detailed proposal outlining scope, deliverables, 
              investment, and implementation plan.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
