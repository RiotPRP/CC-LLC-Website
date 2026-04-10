import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, Shield, Clock, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { companyInfo, complianceTimeline } from '../data/mock';

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-grid-pattern"></div>
        <div className="hero-content">
          <div className="hero-label">01 // STRATEGIC MISSION</div>
          <h1 className="hero-title">
            The Architects of<br />
            <span className="text-brand">Next-Generation</span><br />
            American Metal Finishing
          </h1>
          <p className="hero-subtitle">
            Bridging the gap between the outdated, high-VOC past and a clean, efficient, 
            and data-driven metal finishing powerhouse.
          </p>
          <div className="hero-cta-group">
            <Link to="/contact">
              <Button className="btn-primary-custom">
                Schedule Consultation
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
            <Link to="/services">
              <Button className="btn-secondary-custom">
                Explore Solutions
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Mission Statement - Two Column Layout */}
      <section className="mission-section">
        <div className="section-header">
          <div className="section-label">THE CONSUMMATE ADVANTAGE</div>
          <h2 className="section-title">Precision Engineering<br />Meets Strategic Intelligence</h2>
        </div>
        
        <div className="mission-grid">
          <div className="mission-content">
            <h3 className="mission-subtitle">Full-Spectrum Industrial Solutions</h3>
            <p className="mission-text">
              Consummate Consulting is a high-level industrial consultancy based in the Pacific Northwest, 
              specializing in the optimization of powder coating and metal finishing operations. We provide 
              a "full-spectrum" solution for finishing shops, ranging from expert site workflow design and 
              quality control implementation to custom engineering of equipment.
            </p>
            <p className="mission-text">
              By leveraging data collection and process analysis, we identify hidden inefficiencies in a shop's 
              production line, showing owners exactly where to focus their capital to maximize productivity and 
              reduce costly downtime.
            </p>
          </div>
          
          <div className="mission-content">
            <h3 className="mission-subtitle">Built on Strategic Partnership</h3>
            <p className="mission-text">
              Our physical solutions are powered by a strategic partnership with <strong className="text-brand">Rohner 
              in Vancouver, WA</strong>, allowing us to design and build large-scale equipment including powder coating 
              booths, high-efficiency ovens, and advanced parts washing systems.
            </p>
            <p className="mission-text">
              We don't just sell machines; we design the entire ecosystem—including custom and innovative parts 
              racking—to ensure every piece of the workflow fits perfectly. To provide ongoing peace of mind, we 
              offer tiered monthly subscriptions that grant clients 24/7 access to our experts for emergency fail 
              corrections and technical troubleshooting.
            </p>
          </div>
        </div>

        {/* The Moat Callout Box */}
        <div className="moat-callout">
          <div className="moat-icon">
            <Shield size={32} />
          </div>
          <div className="moat-content">
            <h4 className="moat-title">THE COMPETITIVE MOAT</h4>
            <p className="moat-text">
              By combining elite process analysis, our ability to see the whole picture, and our innovative and 
              custom strategies, we build a <strong>"moat"</strong> that resellers cannot match. We aren't just 
              consultants; we are the architects of the next generation of American metal finishing.
            </p>
          </div>
        </div>
      </section>

      {/* The Market Shift - VOC Compliance */}
      <section className="compliance-section">
        <div className="compliance-header">
          <div className="section-label">THE REGULATORY SHIFT</div>
          <h2 className="section-title-light">The 2027 Pivot:<br />Why Timing is Everything</h2>
          <p className="compliance-intro">
            The EPA and OSHA are aggressively moving to ban traditional liquid coatings that contain Volatile 
            Organic Compounds (VOCs). With compliance deadlines extending into January 2027, thousands of 
            traditional painting operations in the United States are facing a <strong>"forced pivot."</strong>
          </p>
        </div>

        <div className="timeline-container">
          {complianceTimeline.map((item, index) => (
            <div key={index} className={`timeline-item timeline-${item.status}`}>
              <div className="timeline-year">{item.year}</div>
              <div className="timeline-content">
                <h4 className="timeline-title">{item.title}</h4>
                <p className="timeline-description">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="compliance-cta">
          <h3 className="compliance-cta-title">Don't Wait Until 2027</h3>
          <p className="compliance-cta-text">
            As liquid painting becomes legally and financially unviable, the demand for high-efficiency powder 
            coating—a VOC-free alternative—is set to explode over the next decade. Position your operation now.
          </p>
          <Link to="/contact">
            <Button className="btn-primary-custom">
              Start Your Transition Plan
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </Link>
        </div>
      </section>

      {/* Why Choose Consummate - Value Props */}
      <section className="value-props-section">
        <div className="section-header">
          <div className="section-label">WHAT SETS US APART</div>
          <h2 className="section-title">Solving the Crisis<br />While Protecting Your Future</h2>
        </div>

        <div className="value-grid">
          <div className="value-card">
            <div className="value-icon">
              <BarChart3 size={40} />
            </div>
            <h3 className="value-title">Innovative & Exclusive Solutions</h3>
            <p className="value-description">
              Our analytical approach identifies root causes, not just symptoms. We provide data-driven solutions 
              that create measurable ROI and long-term competitive advantages.
            </p>
          </div>

          <div className="value-card">
            <div className="value-icon">
              <Shield size={40} />
            </div>
            <h3 className="value-title">Elite Process Architecture</h3>
            <p className="value-description">
              We design complete production ecosystems—from material flow to quality control—ensuring every element 
              works in perfect harmony for maximum efficiency.
            </p>
          </div>

          <div className="value-card">
            <div className="value-icon">
              <Clock size={40} />
            </div>
            <h3 className="value-title">24/7 Expert Access</h3>
            <p className="value-description">
              Our tiered support subscriptions mean you're never alone when emergencies strike. From process advice 
              to on-site corrections, we protect your uptime.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Links to Other Sections */}
      <section className="quick-links-section">
        <div className="quick-links-wrapper">
          <div className="quick-link-card">
            <div className="quick-link-number">02</div>
            <h3 className="quick-link-title">Custom Engineering</h3>
            <p className="quick-link-description">
              Explore our catalog of high-efficiency ovens, coating booths, and parts washing systems.
            </p>
            <Link to="/catalog" className="quick-link-arrow">
              <ArrowRight size={24} />
            </Link>
          </div>

          <div className="quick-link-card">
            <div className="quick-link-number">03</div>
            <h3 className="quick-link-title">Elite Intelligence</h3>
            <p className="quick-link-description">
              Discover our full-spectrum optimization services and training programs.
            </p>
            <Link to="/services" className="quick-link-arrow">
              <ArrowRight size={24} />
            </Link>
          </div>

          <div className="quick-link-card">
            <div className="quick-link-number">04</div>
            <h3 className="quick-link-title">Sentinel Support</h3>
            <p className="quick-link-description">
              Learn about our 3-tier support system designed to protect your operations 24/7.
            </p>
            <Link to="/services#support" className="quick-link-arrow">
              <ArrowRight size={24} />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="final-cta-section">
        <div className="final-cta-content">
          <h2 className="final-cta-title">Ready to Future-Proof Your Operation?</h2>
          <p className="final-cta-text">
            Schedule a free consultation to discuss your specific needs and discover how Consummate Consulting 
            can transform your finishing operation.
          </p>
          <div className="final-cta-buttons">
            <Link to="/contact">
              <Button className="btn-primary-custom">
                Schedule Free Consultation
              </Button>
            </Link>
            <a href={`tel:${companyInfo.phone}`}>
              <Button className="btn-secondary-custom">
                Call {companyInfo.phone}
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
