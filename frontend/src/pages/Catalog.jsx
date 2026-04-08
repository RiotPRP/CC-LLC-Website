import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Flame, Wind, Droplets, CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { catalogItems } from '../data/mock';

const Catalog = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  const categories = ['All', 'Powder Coating Ovens', 'Powder Coating Booths', 'Parts Washing Systems'];
  
  const filteredItems = selectedCategory === 'All' 
    ? catalogItems 
    : catalogItems.filter(item => item.category === selectedCategory);

  const getCategoryIcon = (category) => {
    if (category.includes('Oven')) return <Flame size={24} />;
    if (category.includes('Booth')) return <Wind size={24} />;
    if (category.includes('Washing')) return <Droplets size={24} />;
    return null;
  };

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

      {/* Category Filter */}
      <section className="catalog-filter-section">
        <div className="catalog-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={`filter-button ${selectedCategory === category ? 'filter-active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="catalog-section">
        <div className="catalog-grid">
          {filteredItems.map((item) => (
            <div key={item.id} className="catalog-card">
              <div className="catalog-image-container">
                <img src={item.image} alt={item.title} className="catalog-image" />
                <div className="catalog-category-badge">
                  {getCategoryIcon(item.category)}
                  <span>{item.category}</span>
                </div>
              </div>
              
              <div className="catalog-content">
                <h3 className="catalog-title">{item.title}</h3>
                
                <div className="catalog-specs">
                  <h4 className="catalog-section-title">Technical Specifications</h4>
                  <ul className="catalog-list">
                    {item.specs.map((spec, index) => (
                      <li key={index} className="catalog-spec-item">{spec}</li>
                    ))}
                  </ul>
                </div>

                <div className="catalog-features">
                  <h4 className="catalog-section-title">Key Features</h4>
                  <ul className="catalog-list">
                    {item.features.map((feature, index) => (
                      <li key={index} className="catalog-feature-item">
                        <CheckCircle size={16} className="catalog-check" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link to="/contact">
                  <Button className="btn-secondary-custom w-full">
                    Request Custom Quote
                  </Button>
                </Link>
              </div>
            </div>
          ))}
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

      {/* Custom Design Process */}
      <section className="custom-design-section">
        <div className="section-header">
          <div className="section-label">THE DESIGN PROCESS</div>
          <h2 className="section-title">From Concept to<br />Commission</h2>
        </div>

        <div className="design-process-grid">
          <div className="design-step">
            <div className="design-step-number">01</div>
            <h3 className="design-step-title">Site Assessment</h3>
            <p className="design-step-description">
              We visit your facility to understand workflow, space constraints, utility availability, 
              and production requirements.
            </p>
          </div>

          <div className="design-step">
            <div className="design-step-number">02</div>
            <h3 className="design-step-title">Requirements Analysis</h3>
            <p className="design-step-description">
              Detailed discussion of your production volume, part sizes, quality standards, and 
              future growth plans.
            </p>
          </div>

          <div className="design-step">
            <div className="design-step-number">03</div>
            <h3 className="design-step-title">Engineering & Design</h3>
            <p className="design-step-description">
              Our team creates detailed specifications, CAD drawings, and material lists for your 
              custom equipment.
            </p>
          </div>

          <div className="design-step">
            <div className="design-step-number">04</div>
            <h3 className="design-step-title">Fabrication</h3>
            <p className="design-step-description">
              Equipment is built to specification at Rohner's facility with continuous quality control 
              and progress updates.
            </p>
          </div>

          <div className="design-step">
            <div className="design-step-number">05</div>
            <h3 className="design-step-title">Installation & Training</h3>
            <p className="design-step-description">
              On-site installation, system commissioning, and comprehensive operator training to ensure 
              optimal performance.
            </p>
          </div>

          <div className="design-step">
            <div className="design-step-number">06</div>
            <h3 className="design-step-title">Ongoing Support</h3>
            <p className="design-step-description">
              Continuous access to technical support through our tiered subscription model for long-term 
              success.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="catalog-cta-section">
        <div className="catalog-cta-content">
          <h2 className="catalog-cta-title">Ready to Design Your System?</h2>
          <p className="catalog-cta-text">
            Every operation is unique. Let's discuss your specific requirements and design equipment 
            that perfectly fits your workflow and budget.
          </p>
          <div className="catalog-cta-buttons">
            <Link to="/contact">
              <Button className="btn-primary-custom">
                Request Custom Quote
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
            <Link to="/services">
              <Button className="btn-secondary-custom">
                Explore Services
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Catalog;
