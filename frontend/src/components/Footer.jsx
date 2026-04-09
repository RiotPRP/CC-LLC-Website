import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import { companyInfo } from '../data/mock';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        {/* Single Column Layout */}
        <div className="footer-single-column">
          {/* Company Info */}
          <div className="footer-section">
            <div className="footer-logo">
              <span className="logo-consummate">CONSUMMATE</span>
              <span className="logo-consulting">CONSULTING</span>
            </div>
            <p className="footer-tagline">
              {companyInfo.tagline}
            </p>
            <div className="footer-location">
              <MapPin size={16} />
              <span>{companyInfo.location}</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="footer-section footer-nav-section">
            <h4 className="footer-title">Navigation</h4>
            <ul className="footer-links">
              <li>
                <Link to="/" className="footer-link">
                  <ArrowRight size={14} />
                  <span>Home</span>
                </Link>
              </li>
              <li>
                <Link to="/services" className="footer-link">
                  <ArrowRight size={14} />
                  <span>Services</span>
                </Link>
              </li>
              <li>
                <Link to="/catalog" className="footer-link">
                  <ArrowRight size={14} />
                  <span>Catalog</span>
                </Link>
              </li>
              <li>
                <Link to="/contact" className="footer-link">
                  <ArrowRight size={14} />
                  <span>Contact</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Services */}
          <div className="footer-section footer-services-section">
            <h4 className="footer-title">Core Services</h4>
            <ul className="footer-links">
              <li className="footer-link-text">Workflow Optimization</li>
              <li className="footer-link-text">Custom Equipment Design</li>
              <li className="footer-link-text">VOC Compliance Transition</li>
              <li className="footer-link-text">Quality Control Systems</li>
              <li className="footer-link-text">24/7 Support Tiers</li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="footer-section footer-contact-section">
            <h4 className="footer-title">Direct Contact</h4>
            <div className="footer-contact">
              <a href={`tel:${companyInfo.phone}`} className="footer-contact-item">
                <Phone size={16} />
                <span>{companyInfo.phone}</span>
              </a>
              <a href={`mailto:${companyInfo.email}`} className="footer-contact-item">
                <Mail size={16} />
                <span>{companyInfo.email}</span>
              </a>
            </div>
            <p className="footer-support-note">
              24/7 emergency support available for support tier clients
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p className="footer-copyright">
            © {currentYear} {companyInfo.name} LLC. All rights reserved.
          </p>
          <p className="footer-built">
            Architects of Next-Generation American Metal Finishing
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
