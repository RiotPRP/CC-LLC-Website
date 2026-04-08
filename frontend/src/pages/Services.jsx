import React from 'react';
import { Link } from 'react-router-dom';
import { LineChart, Cog, Shield, FileCheck, Box, GraduationCap, CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { services, supportTiers, technicalSpecs } from '../data/mock';

const iconMap = {
  LineChart: LineChart,
  Cog: Cog,
  Shield: Shield,
  FileCheck: FileCheck,
  Box: Box,
  GraduationCap: GraduationCap
};

const Services = () => {
  return (
    <div className="services-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="hero-grid-pattern"></div>
        <div className="page-hero-content">
          <div className="hero-label">03 // ELITE INTELLIGENCE</div>
          <h1 className="page-hero-title">
            Full-Spectrum<br />
            <span className="text-brand">Optimization Services</span>
          </h1>
          <p className="page-hero-subtitle">
            From workflow analysis to 24/7 emergency support, we provide the strategic intelligence 
            and technical expertise to transform your manufacturing operation.
          </p>
        </div>
      </section>

      {/* Core Services Grid */}
      <section className="core-services-section">
        <div className="section-header">
          <div className="section-label">OPERATIONAL EXCELLENCE</div>
          <h2 className="section-title">Comprehensive<br />Consulting Services</h2>
          <p className="section-description">
            We don't just identify problems—we architect complete solutions that drive measurable results.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => {
            const IconComponent = iconMap[service.icon];
            return (
              <div key={service.id} className="service-card">
                <div className="service-icon">
                  <IconComponent size={36} />
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Workflow Optimization Deep Dive */}
      <section className="optimization-section">
        <div className="optimization-content">
          <div className="section-label">THE CONSUMMATE METHOD</div>
          <h2 className="section-title-light">Identifying Hidden<br />Inefficiencies</h2>
          
          <div className="optimization-process">
            <div className="process-step">
              <div className="process-number">01</div>
              <div className="process-content">
                <h4 className="process-title">Comprehensive Site Assessment</h4>
                <p className="process-description">
                  We analyze every aspect of your operation—material flow, equipment performance, 
                  operator techniques, quality control processes, and environmental conditions.
                </p>
              </div>
            </div>

            <div className="process-step">
              <div className="process-number">02</div>
              <div className="process-content">
                <h4 className="process-title">Data-Driven Analysis</h4>
                <p className="process-description">
                  Using advanced metrics and industry benchmarks, we quantify inefficiencies and 
                  identify specific bottlenecks that are costing you time and money.
                </p>
              </div>
            </div>

            <div className="process-step">
              <div className="process-number">03</div>
              <div className="process-content">
                <h4 className="process-title">Strategic Implementation Plan</h4>
                <p className="process-description">
                  We deliver prioritized recommendations showing exactly where to invest capital for 
                  maximum ROI, complete with timelines and expected outcomes.
                </p>
              </div>
            </div>

            <div className="process-step">
              <div className="process-number">04</div>
              <div className="process-content">
                <h4 className="process-title">Ongoing Optimization</h4>
                <p className="process-description">
                  Through our support tiers, we provide continuous monitoring, refinement, and adaptation 
                  as your operation scales and market conditions evolve.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Standards */}
      <section className="standards-section">
        <div className="section-header">
          <div className="section-label">ENGINEERING EXCELLENCE</div>
          <h2 className="section-title">Our Standard Minimums</h2>
          <p className="section-description">
            Every custom solution we design meets or exceeds these baseline specifications.
          </p>
        </div>

        <div className="standards-grid">
          {technicalSpecs.map((spec) => (
            <div key={spec.id} className="standard-card">
              <CheckCircle className="standard-icon" size={24} />
              <h4 className="standard-title">{spec.title}</h4>
              <p className="standard-description">{spec.description}</p>
            </div>
          ))}
        </div>

        <div className="partnership-badge">
          <div className="partnership-content">
            <h4 className="partnership-title">Powered by Strategic Partnership</h4>
            <p className="partnership-text">
              Physical solutions designed and built in collaboration with <strong className="text-brand">Rohner 
              in Vancouver, WA</strong>—combining our process expertise with their manufacturing precision.
            </p>
          </div>
        </div>
      </section>

      {/* Training Programs */}
      <section className="training-section">
        <div className="section-header">
          <div className="section-label">OPERATIONAL HARDENING</div>
          <h2 className="section-title">Staff Investment<br />Programs</h2>
          <p className="section-description">
            Your equipment is only as effective as the people operating it. We develop your team's capabilities 
            to ensure sustained performance improvements.
          </p>
        </div>

        <div className="training-grid">
          <div className="training-card">
            <h3 className="training-title">Quality Control Mastery</h3>
            <ul className="training-list">
              <li>Visual inspection techniques</li>
              <li>Film thickness measurement</li>
              <li>Adhesion testing protocols</li>
              <li>Defect root cause analysis</li>
              <li>Documentation and traceability</li>
            </ul>
          </div>

          <div className="training-card">
            <h3 className="training-title">Racking Efficiency</h3>
            <ul className="training-list">
              <li>Optimal part positioning strategies</li>
              <li>Grounding and electrical considerations</li>
              <li>Maximizing oven capacity</li>
              <li>Minimizing masking requirements</li>
              <li>Custom fixture design principles</li>
            </ul>
          </div>

          <div className="training-card">
            <h3 className="training-title">Production Leadership</h3>
            <ul className="training-list">
              <li>Workflow management and scheduling</li>
              <li>Team communication protocols</li>
              <li>Problem-solving frameworks</li>
              <li>Continuous improvement culture</li>
              <li>Safety and compliance management</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Support Tiers Section */}
      <section id="support" className="support-tiers-section">
        <div className="section-header">
          <div className="hero-label">04 // SENTINEL SUPPORT</div>
          <h2 className="section-title">24/7 Protection<br />for Your Operations</h2>
          <p className="section-description">
            Choose the level of support that matches your operational requirements and risk tolerance.
          </p>
        </div>

        <div className="tiers-grid">
          {supportTiers.map((tier) => (
            <div key={tier.id} className={`tier-card ${tier.highlighted ? 'tier-highlighted' : ''}`}>
              {tier.highlighted && <div className="tier-badge">MOST POPULAR</div>}
              <div className="tier-header">
                <div className="tier-level">{tier.level}</div>
                <h3 className="tier-title">{tier.title}</h3>
                <div className="tier-price">{tier.price}</div>
              </div>
              
              <ul className="tier-features">
                {tier.features.map((feature, index) => (
                  <li key={index} className="tier-feature">
                    <CheckCircle size={18} className="tier-check" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="tier-ideal">
                <strong>Ideal for:</strong> {tier.ideal}
              </div>

              <Link to="/contact">
                <Button className={tier.highlighted ? "btn-primary-custom w-full" : "btn-secondary-custom w-full"}>
                  Get Started
                </Button>
              </Link>
            </div>
          ))}
        </div>

        <div className="support-note">
          <p>
            All support tiers include access to our Direct Command Line: <strong>(971) 337-7796</strong> and <strong>Sean@consummate-consulting.com</strong>
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="services-cta-section">
        <div className="services-cta-content">
          <h2 className="services-cta-title">Let's Optimize Your Operation</h2>
          <p className="services-cta-text">
            Schedule a free consultation to discuss your specific challenges and discover which services 
            and support tier are right for your shop.
          </p>
          <Link to="/contact">
            <Button className="btn-primary-custom">
              Schedule Free Consultation
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Services;
