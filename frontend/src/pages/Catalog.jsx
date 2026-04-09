import React from 'react';
import { Link } from 'react-router-dom';
import { Flame, Wind, Droplets, CheckCircle, ArrowRight, Wrench } from 'lucide-react';
import { Button } from '../components/ui/button';

const Catalog = () => {
  return (
    <div className="catalog-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="hero-grid-pattern"></div>
        <div className="page-hero-content">
          <div className="hero-label">02 // CUSTOM ENGINEERING</div>
          <h1 className="page-hero-title">
            The Build<br />
            <span className="text-brand">Specification</span>
          </h1>
          <p className="page-hero-subtitle">
            High-efficiency equipment designed and built to your exact specifications. 
            No off-the-shelf solutions—only bespoke systems engineered for your workflow.
          </p>
        </div>
      </section>

      {/* Coming Soon Section */}
      <section className="catalog-section">
        <div className="coming-soon-container">
          <div className="coming-soon-icon">
            <Wrench size={64} />
          </div>
          <h2 className="coming-soon-title">
            Flagship Equipment<br />
            <span className="text-brand">Coming Soon</span>
          </h2>
          <p className="coming-soon-subtitle">
            We're finalizing the specifications for our flagship powder coating oven and booth designs. 
            Each system will be custom-built to meet your shop's exact requirements.
          </p>

          <div className="coming-soon-grid">
            <div className="coming-soon-card">
              <div className="coming-soon-card-icon">
                <Flame size={40} />
              </div>
              <h3 className="coming-soon-card-title">Flagship Powder Coating Oven</h3>
              <p className="coming-soon-card-description">
                High-efficiency batch and conveyor ovens designed to your specifications. 
                Custom chamber sizes, multiple heat source options, and precision temperature control.
              </p>
              <div className="coming-soon-specs">
                <h4 className="specs-title">General Capabilities:</h4>
                <ul className="specs-list">
                  <li>Custom chamber dimensions to fit your parts</li>
                  <li>Temperature range: 200°F - 500°F</li>
                  <li>Natural gas or electric heating</li>
                  <li>PLC controls with programmable profiles</li>
                  <li>Energy-efficient insulation systems</li>
                </ul>
              </div>
            </div>

            <div className="coming-soon-card">
              <div className="coming-soon-card-icon">
                <Wind size={40} />
              </div>
              <h3 className="coming-soon-card-title">Flagship Powder Coating Booth</h3>
              <p className="coming-soon-card-description">
                Advanced application booths with optimal airflow, powder recovery, and ergonomic design. 
                Built to maximize efficiency and minimize material waste. All booths come equipped with variable 
                speed drives on fans for precise airflow control.
              </p>
              <div className="coming-soon-specs">
                <h4 className="specs-title">General Capabilities:</h4>
                <ul className="specs-list">
                  <li>Custom booth dimensions for your workflow</li>
                  <li>Optimal face velocity (100-150 FPM)</li>
                  <li>Variable speed drive fans for precise control</li>
                  <li>Cartridge or cyclone powder recovery</li>
                  <li>Class I Div. II certified lighting</li>
                  <li>Up to 95% powder reclaim capability</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="coming-soon-cta">
            <p className="coming-soon-cta-text">
              Interested in learning more about our custom equipment solutions? 
              Contact us to discuss your specific needs and get early access to our flagship designs.
            </p>
            <Link to="/contact">
              <Button className="btn-primary-custom">
                Schedule Consultation
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Engineering Standards */}
      <section className="engineering-standards-section">
        <div className="standards-content">
          <div className="section-label">BASELINE REQUIREMENTS</div>
          <h2 className="section-title-light">Our Standard<br />Minimums</h2>
          
          <div className="standards-list">
            <div className="standard-item">
              <div className="standard-dot"></div>
              <div className="standard-text">
                <strong>18-Gauge G90 Galvanized Steel</strong> — Military-grade structural integrity
              </div>
            </div>
            <div className="standard-item">
              <div className="standard-dot"></div>
              <div className="standard-text">
                <strong>Dual-Stage MERV 13 Filtration</strong> — Advanced air quality management
              </div>
            </div>
            <div className="standard-item">
              <div className="standard-dot"></div>
              <div className="standard-text">
                <strong>Class I Div. II Certified Lighting</strong> — Hazardous location compliance
              </div>
            </div>
            <div className="standard-item">
              <div className="standard-dot"></div>
              <div className="standard-text">
                <strong>Digital Control Systems</strong> — Real-time monitoring and optimization
              </div>
            </div>
          </div>

          <div className="partnership-callout">
            <h4 className="partnership-title">Built with Precision</h4>
            <p className="partnership-text">
              All physical solutions are designed in-house and fabricated through our strategic partnership 
              with <strong className="text-brand">Rohner in Vancouver, WA</strong>. This collaboration combines 
              our process engineering expertise with their manufacturing precision to deliver systems that exceed 
              industry standards.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Catalog;
