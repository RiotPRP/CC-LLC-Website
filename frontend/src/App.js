import React, { useState, useEffect } from "react";
import "@/App.css";
import axios from "axios";
import { motion } from "framer-motion";
import { Mail, Phone, Factory, Flame, Wind, Gauge, Box } from "lucide-react";
import CustomBuildTool from "./components/CustomBuildTool";
import OvenGallery from "./components/OvenGallery";
import VideoDemo from "./components/VideoDemo";
import Interactive3DConfigurator from "./components/Interactive3DConfigurator";
import { toast } from "sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

function App() {
  const [showContact, setShowContact] = useState(false);
  const [showQuote, setShowQuote] = useState(false);
  const [show3DViewer, setShow3DViewer] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: ""
  });
  const [quoteForm, setQuoteForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    product_type: "Custom Curing Oven",
    custom_requirements: "",
    dimensions: "",
    quantity: 1,
    timeline: ""
  });

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/contact`, contactForm);
      toast.success("Thank you! We'll be in touch soon.");
      setContactForm({ name: "", email: "", phone: "", company: "", message: "" });
      setShowContact(false);
    } catch (error) {
      console.error("Contact submission error:", error);
      toast.error("Failed to submit inquiry. Please try again.");
    }
  };

  const handleQuoteSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/quote`, quoteForm);
      toast.success("Quote request received! We'll contact you shortly.");
      setQuoteForm({
        name: "",
        email: "",
        phone: "",
        company: "",
        product_type: "Custom Curing Oven",
        custom_requirements: "",
        dimensions: "",
        quantity: 1,
        timeline: ""
      });
      setShowQuote(false);
    } catch (error) {
      console.error("Quote submission error:", error);
      toast.error("Failed to submit quote request. Please try again.");
    }
  };

  return (
    <div className="App">
      {/* Hero Section - Clean without 3D background */}
      <section className="relative min-h-screen bg-black flex items-center" data-testid="hero-section">
        <div className="container mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 
              className="text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter mb-6"
              style={{ fontFamily: "'Chivo', sans-serif", color: "#FFFFFF" }}
              data-testid="hero-title"
            >
              Custom-Engineered
              <br />
              <span style={{ color: "#FF6600" }}>High-Density</span>
              <br />
              Curing Oven
            </h1>
            <p 
              className="text-base md:text-lg mb-8 leading-relaxed font-semibold text-white max-w-2xl mx-auto"
              style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}
              data-testid="hero-subtitle"
            >
              Precision of the Next Generation of American Metal Finishing.
              <br />
              Optimized with High-Density Membrane Plenum System for unmatched thermal uniformity.
            </p>
            <div className="flex gap-4 flex-wrap justify-center">
              <button 
                className="btn-orange flex items-center gap-2"
                onClick={() => setShow3DViewer(true)}
                data-testid="view-3d-model-btn"
              >
                <Box className="w-5 h-5" />
                View Interactive 3D Model
              </button>
              <button 
                className="btn-orange"
                onClick={() => setShowQuote(true)}
                data-testid="request-quote-btn"
              >
                Request Quote
              </button>
              <button 
                className="btn-outline-orange"
                onClick={() => setShowContact(true)}
                data-testid="contact-us-btn"
              >
                Contact Us
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Video Demo */}
      <VideoDemo />

      {/* Photo Gallery */}
      <OvenGallery />

      {/* Technical Specifications Section */}
      <section className="min-h-screen brushed-steel py-20 px-8 grid-background" data-testid="specs-section">
        <div className="container mx-auto max-w-7xl">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4 uppercase"
            style={{ fontFamily: "'Chivo', sans-serif", color: "#000000" }}
          >
            Technical Specification
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold mb-16"
            style={{ fontFamily: "'Chivo', sans-serif", color: "#FF6600" }}
          >
            High-Density Pressure Relief Plenum System
          </motion.h3>

          {/* Bento Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Honeycomb Membrane Image */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2 lg:row-span-2 section-border bg-gradient-to-br from-gray-200 to-gray-300 p-8 relative overflow-hidden"
              data-testid="honeycomb-showcase"
            >
              <img 
                src="https://customer-assets.emergentagent.com/job_thermal-engineering/artifacts/iv3e77d1_1000009983.jpg"
                alt="High-Density Honeycomb Membrane"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8">
                <p className="spec-label mb-2">Visual Reference</p>
                <h4 className="text-2xl font-bold text-white" style={{ fontFamily: "'Chivo', sans-serif" }}>
                  High-Density Honeycomb Membrane
                </h4>
              </div>
            </motion.div>

            {/* Spec Cards */}
            <SpecCard 
              icon={<Gauge className="w-8 h-8" />}
              label="Plenum Spacing"
              value="≤ 2 inches"
              description="Horizontal & diagonal"
              delay={0.2}
            />
            
            <SpecCard 
              icon={<Factory className="w-8 h-8" />}
              label="Material"
              value="18-gauge G90"
              description="Galvanized steel"
              delay={0.3}
            />
            
            <SpecCard 
              icon={<Wind className="w-8 h-8" />}
              label="Airflow"
              value="Total Saturation"
              description="Zero cold spots"
              delay={0.4}
            />
            
            <SpecCard 
              icon={<Flame className="w-8 h-8" />}
              label="Cutout Size"
              value="6-inch circular"
              description="1/2-inch control strip"
              delay={0.5}
            />
            
            <SpecCard 
              icon={<Wind className="w-8 h-8" />}
              label="Sealing System"
              value="High-Temp Silicone"
              description="Tubes & door seals"
              delay={0.6}
            />
            
            <SpecCard 
              icon={<Factory className="w-8 h-8" />}
              label="Intake Vent"
              value="Top-Mounted"
              description="Hottest to coldest"
              delay={0.7}
            />

            {/* Full Width Description */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="lg:col-span-2 section-border metal-texture p-8"
              data-testid="anti-warping-info"
            >
              <p className="spec-label mb-4">Engineering Innovation</p>
              <h4 className="text-2xl font-bold mb-4" style={{ fontFamily: "'Chivo', sans-serif", color: "#000000" }}>
                Anti-Warping Design Logic
              </h4>
              <p className="leading-relaxed font-medium" style={{ fontFamily: "'IBM Plex Sans', sans-serif", color: "#000000" }}>
                This dense distribution prevents localized pressure buildup and distributes thermal stress across 
                the membrane, significantly reducing the risk of structural warping during high-temperature powder 
                curing cycles. Enhanced resistance to thermal expansion and rapid thermal recovery for shorter cycle times.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Heat Recirculation System */}
      <section className="min-h-screen metal-texture py-20 px-8" data-testid="recirculation-section">
        <div className="container mx-auto max-w-7xl">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl md:text-5xl font-bold mb-12 uppercase"
            style={{ fontFamily: "'Chivo', sans-serif", color: "#FF6600" }}
          >
            Heat Recirculation System
          </motion.h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="space-y-6">
                <SystemFeature 
                  title="Squirrel Cage Fan"
                  description="High-capacity redistribution fan pulls air through the filter system, creating optimal static pressure loads."
                />
                <SystemFeature 
                  title="Burner Box"
                  description="Powerful industrial burner heats incoming air for precise temperature control via PID system."
                />
                <SystemFeature 
                  title="Dual Plenum Distribution"
                  description="Air is forced to both sides and down into plenum boxes, ensuring total chamber saturation."
                />
                <SystemFeature 
                  title="PID Control System"
                  description="Located 5 feet off the floor, provides precision temperature management and monitoring."
                />
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="section-border bg-gradient-to-br from-gray-200 to-gray-300 p-12 text-center"
            >
              <Wind className="w-24 h-24 mx-auto mb-6" style={{ color: "#FF6600" }} />
              <h3 className="text-3xl font-bold mb-4" style={{ fontFamily: "'Chivo', sans-serif", color: "#000000" }}>
                Thermal Uniformity
              </h3>
              <p className="text-lg font-medium" style={{ fontFamily: "'IBM Plex Sans', sans-serif", color: "#000000" }}>
                The 2-inch plenum spacing creates a near-continuous 'curtain' of rising heat from the 12-gauge 
                industrial floor, guaranteeing zero cold spots on complex part geometries.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Custom Build Tool */}
      <CustomBuildTool />

      {/* CTA Section */}
      <section className="min-h-[60vh] brushed-steel py-20 px-8 relative overflow-hidden" data-testid="cta-section">
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/36121568/pexels-photo-36121568.jpeg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black uppercase mb-8"
            style={{ fontFamily: "'Chivo', sans-serif", color: "#000000", textShadow: "2px 2px 4px rgba(255,255,255,0.5)" }}
          >
            Ready for <span style={{ color: "#FF6600" }}>American Precision?</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl mb-12 font-semibold"
            style={{ fontFamily: "'IBM Plex Sans', sans-serif", color: "#000000" }}
          >
            Customize this flagship oven to your exact specifications, or let us design 
            something innovative and proprietary for your unique needs.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <button 
              className="btn-orange text-lg px-8 py-4"
              onClick={() => setShowQuote(true)}
              data-testid="cta-quote-btn"
            >
              Get Your Custom Quote
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t-2 border-[#FF6600] py-12 px-8" data-testid="footer">
        <div className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: "'Chivo', sans-serif", color: "#FF6600" }}>
                Consummate Consulting
              </h3>
              <p className="font-medium text-white" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
                Precision of the Next Generation of American Metal Finishing.
              </p>
            </div>
            
            <div>
              <h4 className="spec-label mb-4">Products</h4>
              <ul className="space-y-2 font-medium text-white" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
                <li>Custom Curing Ovens</li>
                <li>Powder Coating Booths</li>
                <li>Cart & Racking Systems</li>
                <li>Parts Washers</li>
              </ul>
            </div>
            
            <div>
              <h4 className="spec-label mb-4">Contact</h4>
              <div className="space-y-3 font-medium text-white" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" style={{ color: "#FF6600" }} />
                  <a href="tel:9713377796" className="hover:text-[#FF6600] transition-colors">(971) 337-7796</a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" style={{ color: "#FF6600" }} />
                  <a href="mailto:sean@consummate-consulting.com" className="hover:text-[#FF6600] transition-colors">
                    sean@consummate-consulting.com
                  </a>
                </div>
                <div>
                  <a 
                    href="https://www.consummate-consulting.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:text-[#FF6600] transition-colors"
                  >
                    www.consummate-consulting.com
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t-2 border-[#FF6600] text-center text-sm font-semibold text-white">
            <p>© 2026 Consummate Consulting. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Contact Modal */}
      {showContact && (
        <div 
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4"
          onClick={() => setShowContact(false)}
          data-testid="contact-modal"
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="metal-texture section-border p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-3xl font-bold mb-6" style={{ fontFamily: "'Chivo', sans-serif", color: "#FF6600" }}>
              Contact Us
            </h2>
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <input
                data-testid="contact-name-input"
                type="text"
                placeholder="Name *"
                required
                value={contactForm.name}
                onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                className="w-full bg-white border-2 border-black focus:border-[#FF6600] p-3 outline-none font-semibold"
                style={{ fontFamily: "'IBM Plex Sans', sans-serif", color: "#000000" }}
              />
              <input
                data-testid="contact-email-input"
                type="email"
                placeholder="Email *"
                required
                value={contactForm.email}
                onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                className="w-full bg-white border-2 border-black focus:border-[#FF6600] p-3 outline-none font-semibold"
                style={{ fontFamily: "'IBM Plex Sans', sans-serif", color: "#000000" }}
              />
              <input
                data-testid="contact-phone-input"
                type="tel"
                placeholder="Phone"
                value={contactForm.phone}
                onChange={(e) => setContactForm({...contactForm, phone: e.target.value})}
                className="w-full bg-white border-2 border-black focus:border-[#FF6600] p-3 outline-none font-semibold"
                style={{ fontFamily: "'IBM Plex Sans', sans-serif", color: "#000000" }}
              />
              <input
                data-testid="contact-company-input"
                type="text"
                placeholder="Company"
                value={contactForm.company}
                onChange={(e) => setContactForm({...contactForm, company: e.target.value})}
                className="w-full bg-white border-2 border-black focus:border-[#FF6600] p-3 outline-none font-semibold"
                style={{ fontFamily: "'IBM Plex Sans', sans-serif", color: "#000000" }}
              />
              <textarea
                data-testid="contact-message-input"
                placeholder="Message *"
                required
                rows={5}
                value={contactForm.message}
                onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                className="w-full bg-white border-2 border-black focus:border-[#FF6600] p-3 outline-none font-semibold"
                style={{ fontFamily: "'IBM Plex Sans', sans-serif", color: "#000000" }}
              />
              <div className="flex gap-4">
                <button 
                  type="submit"
                  className="btn-orange flex-1"
                  data-testid="contact-submit-btn"
                >
                  Send Message
                </button>
                <button 
                  type="button"
                  onClick={() => setShowContact(false)}
                  className="btn-outline-orange flex-1"
                  data-testid="contact-cancel-btn"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Quote Modal */}
      {showQuote && (
        <div 
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4"
          onClick={() => setShowQuote(false)}
          data-testid="quote-modal"
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="metal-texture section-border p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-3xl font-bold mb-6" style={{ fontFamily: "'Chivo', sans-serif", color: "#FF6600" }}>
              Request a Quote
            </h2>
            <form onSubmit={handleQuoteSubmit} className="space-y-4">
              <input
                data-testid="quote-name-input"
                type="text"
                placeholder="Name *"
                required
                value={quoteForm.name}
                onChange={(e) => setQuoteForm({...quoteForm, name: e.target.value})}
                className="w-full bg-white border-2 border-black focus:border-[#FF6600] p-3 outline-none font-semibold"
                style={{ fontFamily: "'IBM Plex Sans', sans-serif", color: "#000000" }}
              />
              <input
                data-testid="quote-email-input"
                type="email"
                placeholder="Email *"
                required
                value={quoteForm.email}
                onChange={(e) => setQuoteForm({...quoteForm, email: e.target.value})}
                className="w-full bg-white border-2 border-black focus:border-[#FF6600] p-3 outline-none font-semibold"
                style={{ fontFamily: "'IBM Plex Sans', sans-serif", color: "#000000" }}
              />
              <input
                data-testid="quote-phone-input"
                type="tel"
                placeholder="Phone *"
                required
                value={quoteForm.phone}
                onChange={(e) => setQuoteForm({...quoteForm, phone: e.target.value})}
                className="w-full bg-white border-2 border-black focus:border-[#FF6600] p-3 outline-none font-semibold"
                style={{ fontFamily: "'IBM Plex Sans', sans-serif", color: "#000000" }}
              />
              <input
                data-testid="quote-company-input"
                type="text"
                placeholder="Company *"
                required
                value={quoteForm.company}
                onChange={(e) => setQuoteForm({...quoteForm, company: e.target.value})}
                className="w-full bg-white border-2 border-black focus:border-[#FF6600] p-3 outline-none font-semibold"
                style={{ fontFamily: "'IBM Plex Sans', sans-serif", color: "#000000" }}
              />
              <select
                data-testid="quote-product-type-select"
                value={quoteForm.product_type}
                onChange={(e) => setQuoteForm({...quoteForm, product_type: e.target.value})}
                className="w-full bg-white border-2 border-black focus:border-[#FF6600] p-3 outline-none font-semibold"
                style={{ fontFamily: "'IBM Plex Sans', sans-serif", color: "#000000" }}
              >
                <option value="Custom Curing Oven">Custom Curing Oven</option>
                <option value="Powder Coating Booth">Powder Coating Booth</option>
                <option value="Cart/Racking System">Cart/Racking System</option>
                <option value="Parts Washer">Parts Washer</option>
                <option value="Custom Design">Custom Design</option>
              </select>
              <input
                data-testid="quote-dimensions-input"
                type="text"
                placeholder="Desired Dimensions (L x W x H)"
                value={quoteForm.dimensions}
                onChange={(e) => setQuoteForm({...quoteForm, dimensions: e.target.value})}
                className="w-full bg-white border-2 border-black focus:border-[#FF6600] p-3 outline-none font-semibold"
                style={{ fontFamily: "'IBM Plex Sans', sans-serif", color: "#000000" }}
              />
              <input
                data-testid="quote-quantity-input"
                type="number"
                placeholder="Quantity"
                min="1"
                value={quoteForm.quantity}
                onChange={(e) => setQuoteForm({...quoteForm, quantity: parseInt(e.target.value)})}
                className="w-full bg-white border-2 border-black focus:border-[#FF6600] p-3 outline-none font-semibold"
                style={{ fontFamily: "'IBM Plex Sans', sans-serif", color: "#000000" }}
              />
              <input
                data-testid="quote-timeline-input"
                type="text"
                placeholder="Desired Timeline"
                value={quoteForm.timeline}
                onChange={(e) => setQuoteForm({...quoteForm, timeline: e.target.value})}
                className="w-full bg-white border-2 border-black focus:border-[#FF6600] p-3 outline-none font-semibold"
                style={{ fontFamily: "'IBM Plex Sans', sans-serif", color: "#000000" }}
              />
              <textarea
                data-testid="quote-requirements-input"
                placeholder="Custom Requirements & Special Features *"
                required
                rows={5}
                value={quoteForm.custom_requirements}
                onChange={(e) => setQuoteForm({...quoteForm, custom_requirements: e.target.value})}
                className="w-full bg-white border-2 border-black focus:border-[#FF6600] p-3 outline-none font-semibold"
                style={{ fontFamily: "'IBM Plex Sans', sans-serif", color: "#000000" }}
              />
              <div className="flex gap-4">
                <button 
                  type="submit"
                  className="btn-orange flex-1"
                  data-testid="quote-submit-btn"
                >
                  Submit Quote Request
                </button>
                <button 
                  type="button"
                  onClick={() => setShowQuote(false)}
                  className="btn-outline-orange flex-1"
                  data-testid="quote-cancel-btn"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Interactive 3D Configurator Modal */}
      <Interactive3DConfigurator 
        buildConfig={{
          length: '10',
          width: '8',
          height: '6',
          burnerPosition: 'top',
          doorConfig: 'double',
          conveyorTubes: '0',
          fuelType: 'natural-gas',
          additionalFeatures: []
        }}
        isOpen={show3DViewer}
        onClose={() => setShow3DViewer(false)}
      />
    </div>
  );
}

function SpecCard({ icon, label, value, description, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      className="section-border metal-texture p-6 hover:shadow-lg transition-all duration-300"
      data-testid={`spec-card-${label.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="mb-4" style={{ color: "#FF6600" }}>
        {icon}
      </div>
      <p className="spec-label mb-2">{label}</p>
      <h4 className="text-2xl font-bold mb-2" style={{ fontFamily: "'Chivo', sans-serif", color: "#000000" }}>
        {value}
      </h4>
      <p className="text-sm font-medium" style={{ fontFamily: "'IBM Plex Sans', sans-serif", color: "#000000" }}>
        {description}
      </p>
    </motion.div>
  );
}

function SystemFeature({ title, description }) {
  return (
    <div className="section-border bg-gradient-to-br from-gray-200 to-gray-300 p-6" data-testid={`system-feature-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <h4 className="text-xl font-bold mb-2" style={{ fontFamily: "'Chivo', sans-serif", color: "#FF6600" }}>
        {title}
      </h4>
      <p className="font-medium" style={{ fontFamily: "'IBM Plex Sans', sans-serif", color: "#000000" }}>
        {description}
      </p>
    </div>
  );
}

export default App;
