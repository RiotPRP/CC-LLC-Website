import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Ruler, Flame, DoorClosed, Wind, Wrench, Send, Box } from 'lucide-react';
import axios from 'axios';
import { toast } from 'sonner';
import ROICalculator from './ROICalculator';
import ARViewer from './ARViewer';
import Interactive3DConfigurator from './Interactive3DConfigurator';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

function CustomBuildTool() {
  const [buildConfig, setBuildConfig] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    length: '10',
    width: '8',
    height: '6',
    burnerPosition: 'top',
    doorConfig: 'double',
    conveyorTubes: '0',
    fuelType: 'natural-gas',
    steelGauge: '18',
    additionalFeatures: []
  });

  const [showConsultation, setShowConsultation] = useState(false);
  const [show3DViewer, setShow3DViewer] = useState(false);

  const efficiencyFeatures = [
    { id: 'variable-speed-fan', name: 'Variable Speed Fan Control', description: 'Optimize airflow for different batch sizes, reducing energy waste' },
    { id: 'insulated-walls', name: 'Triple-Layer Insulation', description: '6-inch mineral wool + ceramic fiber, reduces heat loss by 40%' },
    { id: 'heat-recovery', name: 'Exhaust Heat Recovery System', description: 'Recapture exhaust heat to preheat incoming air, 25% gas savings' },
    { id: 'modular-plenum', name: 'Modular Zone Plenum System', description: 'Sectioned plenum boxes with individual damper controls - heat front/middle/back zones independently for partial loads' },
    { id: 'quick-seal-doors', name: 'Quick-Seal Pneumatic Doors', description: 'Faster loading cycles, minimizes heat escape' },
    { id: 'smart-batch', name: 'Smart Batch Sizing', description: 'Adjustable conveyor spacing for optimal part density' },
    { id: 'thermal-mass', name: 'Optimized Thermal Mass', description: 'Lightweight refractory for faster heat-up, lower standby costs' },
    { id: 'catalytic-burner', name: 'High-Efficiency Catalytic Burner', description: '98% combustion efficiency, reduces fuel consumption' }
  ];

  const handleFeatureToggle = (featureId) => {
    setBuildConfig(prev => ({
      ...prev,
      additionalFeatures: prev.additionalFeatures.includes(featureId)
        ? prev.additionalFeatures.filter(f => f !== featureId)
        : [...prev.additionalFeatures, featureId]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const customBuild = {
      ...buildConfig,
      dimensions: `${buildConfig.length}' L x ${buildConfig.width}' W x ${buildConfig.height}' H`,
      custom_requirements: `
        Burner Position: ${buildConfig.burnerPosition}
        Door Configuration: ${buildConfig.doorConfig}
        Conveyor Tubes: ${buildConfig.conveyorTubes}
        Fuel Type: ${buildConfig.fuelType}
        Additional Features: ${buildConfig.additionalFeatures.map(id => 
          efficiencyFeatures.find(f => f.id === id)?.name
        ).join(', ')}
      `,
      product_type: 'Custom Build - Configured Online'
    };

    try {
      await axios.post(`${API}/quote`, customBuild);
      toast.success('Custom build submitted! We\'ll send you a quote within 24 hours.');
      setBuildConfig({
        name: '',
        email: '',
        phone: '',
        company: '',
        length: '10',
        width: '8',
        height: '6',
        burnerPosition: 'top',
        doorConfig: 'double',
        conveyorTubes: '0',
        fuelType: 'natural-gas',
        additionalFeatures: []
      });
    } catch (error) {
      console.error('Custom build submission error:', error);
      toast.error('Failed to submit. Please try again.');
    }
  };

  return (
    <section className="min-h-screen brushed-steel py-20 px-8" data-testid="custom-build-section">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 
            className="text-4xl md:text-5xl font-bold mb-4 uppercase"
            style={{ fontFamily: "'Chivo', sans-serif", color: "#FF6600" }}
          >
            Build Your Custom Oven
          </h2>
          <p 
            className="text-lg font-semibold max-w-3xl mx-auto"
            style={{ fontFamily: "'IBM Plex Sans', sans-serif", color: "#000000" }}
          >
            Configure your ideal curing oven based on our flagship model. 
            Customize dimensions, features, and efficiency options. 
            Submit for a detailed quote or request a free consultation.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Configuration Panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="section-border metal-texture p-8"
          >
            <h3 className="text-2xl font-bold mb-6" style={{ fontFamily: "'Chivo', sans-serif", color: "#FF6600" }}>
              Configuration
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Dimensions */}
              <div>
                <label className="spec-label mb-3 block flex items-center gap-2">
                  <Ruler className="w-4 h-4" />
                  Oven Dimensions (feet)
                </label>
                <div className="grid grid-cols-3 gap-3">
                  <input
                    type="number"
                    placeholder="Length"
                    value={buildConfig.length}
                    onChange={(e) => setBuildConfig({...buildConfig, length: e.target.value})}
                    className="bg-white border-2 border-black p-2 font-semibold text-center"
                    data-testid="custom-length-input"
                  />
                  <input
                    type="number"
                    placeholder="Width"
                    value={buildConfig.width}
                    onChange={(e) => setBuildConfig({...buildConfig, width: e.target.value})}
                    className="bg-white border-2 border-black p-2 font-semibold text-center"
                    data-testid="custom-width-input"
                  />
                  <input
                    type="number"
                    placeholder="Height"
                    value={buildConfig.height}
                    onChange={(e) => setBuildConfig({...buildConfig, height: e.target.value})}
                    className="bg-white border-2 border-black p-2 font-semibold text-center"
                    data-testid="custom-height-input"
                  />
                </div>
              </div>

              {/* Burner Position */}
              <div>
                <label className="spec-label mb-3 block flex items-center gap-2">
                  <Flame className="w-4 h-4" />
                  Burner/Fan Position
                </label>
                <select
                  value={buildConfig.burnerPosition}
                  onChange={(e) => setBuildConfig({...buildConfig, burnerPosition: e.target.value})}
                  className="w-full bg-white border-2 border-black p-3 font-semibold"
                  data-testid="burner-position-select"
                >
                  <option value="top">Top Mounted (Standard)</option>
                  <option value="side">Side Mounted</option>
                </select>
              </div>

              {/* Door Configuration */}
              <div>
                <label className="spec-label mb-3 block flex items-center gap-2">
                  <DoorClosed className="w-4 h-4" />
                  Door Configuration
                </label>
                <select
                  value={buildConfig.doorConfig}
                  onChange={(e) => setBuildConfig({...buildConfig, doorConfig: e.target.value})}
                  className="w-full bg-white border-2 border-black p-3 font-semibold"
                  data-testid="door-config-select"
                >
                  <option value="double">Double Door (Front/Back)</option>
                  <option value="single">Single Door</option>
                </select>
              </div>

              {/* Conveyor Tubes */}
              <div>
                <label className="spec-label mb-3 block flex items-center gap-2">
                  <Wind className="w-4 h-4" />
                  Overhead Conveyor Tubes
                </label>
                <select
                  value={buildConfig.conveyorTubes}
                  onChange={(e) => setBuildConfig({...buildConfig, conveyorTubes: e.target.value})}
                  className="w-full bg-white border-2 border-black p-3 font-semibold"
                  data-testid="conveyor-tubes-select"
                >
                  <option value="0">None</option>
                  <option value="3">3 Tubes</option>
                  <option value="4">4 Tubes</option>
                  <option value="5">5 Tubes</option>
                  <option value="6">6 Tubes</option>
                </select>
              </div>

              {/* Fuel Type */}
              <div>
                <label className="spec-label mb-3 block flex items-center gap-2">
                  <Flame className="w-4 h-4" />
                  Fuel Type
                </label>
                <select
                  value={buildConfig.fuelType}
                  onChange={(e) => setBuildConfig({...buildConfig, fuelType: e.target.value})}
                  className="w-full bg-white border-2 border-black p-3 font-semibold"
                  data-testid="fuel-type-select"
                >
                  <option value="natural-gas">Natural Gas</option>
                  <option value="propane">Propane (LP)</option>
                </select>
              </div>

              {/* Steel Gauge */}
              <div>
                <label className="spec-label mb-3 block flex items-center gap-2">
                  <Wrench className="w-4 h-4" />
                  Steel Gauge (Wall Thickness)
                </label>
                <select
                  value={buildConfig.steelGauge}
                  onChange={(e) => setBuildConfig({...buildConfig, steelGauge: e.target.value})}
                  className="w-full bg-white border-2 border-black p-3 font-semibold"
                  data-testid="steel-gauge-select"
                >
                  <option value="18">18-Gauge (Standard - 0.048")</option>
                  <option value="12">12-Gauge (Heavy Duty - 0.105")</option>
                </select>
                <p className="text-xs mt-2 font-semibold" style={{ color: "#000000" }}>
                  12-gauge provides extra durability for high-volume operations
                </p>
              </div>

              {/* Door Configuration Info */}
              {parseInt(buildConfig.conveyorTubes) > 3 || (parseInt(buildConfig.conveyorTubes) === 3 && parseFloat(buildConfig.width) > 20) ? (
                <div className="bg-[#FF6600]/10 border-2 border-[#FF6600] p-4">
                  <p className="text-sm font-bold" style={{ color: "#FF6600" }}>
                    ⚠ DOOR CONFIGURATION NOTICE
                  </p>
                  <p className="text-xs mt-2 font-semibold" style={{ color: "#000000" }}>
                    With {buildConfig.conveyorTubes} conveyor tubes in a {buildConfig.width}' wide oven, 
                    front and back will have 3 separate door sections for tube pass-through instead of standard double doors.
                  </p>
                </div>
              ) : null}

              <div className="pt-4 border-t-2 border-black">
                <button
                  type="button"
                  onClick={() => setShowConsultation(!showConsultation)}
                  className="btn-outline-orange w-full mb-4"
                  data-testid="toggle-contact-btn"
                >
                  {showConsultation ? 'Hide Contact Info' : 'Add Contact Info & Submit'}
                </button>

                {showConsultation && (
                  <div className="space-y-3 mb-4">
                    <input
                      type="text"
                      placeholder="Name *"
                      required
                      value={buildConfig.name}
                      onChange={(e) => setBuildConfig({...buildConfig, name: e.target.value})}
                      className="w-full bg-white border-2 border-black p-3 font-semibold"
                    />
                    <input
                      type="email"
                      placeholder="Email *"
                      required
                      value={buildConfig.email}
                      onChange={(e) => setBuildConfig({...buildConfig, email: e.target.value})}
                      className="w-full bg-white border-2 border-black p-3 font-semibold"
                    />
                    <input
                      type="tel"
                      placeholder="Phone *"
                      required
                      value={buildConfig.phone}
                      onChange={(e) => setBuildConfig({...buildConfig, phone: e.target.value})}
                      className="w-full bg-white border-2 border-black p-3 font-semibold"
                    />
                    <input
                      type="text"
                      placeholder="Company"
                      value={buildConfig.company}
                      onChange={(e) => setBuildConfig({...buildConfig, company: e.target.value})}
                      className="w-full bg-white border-2 border-black p-3 font-semibold"
                    />
                    <button
                      type="submit"
                      className="btn-orange w-full flex items-center justify-center gap-2"
                      data-testid="submit-custom-build-btn"
                    >
                      <Send className="w-5 h-5" />
                      Submit for Quote
                    </button>
                  </div>
                )}
              </div>
            </form>

            <div className="mt-6 p-4 bg-gradient-to-br from-gray-200 to-gray-300 border-2 border-black">
              <p className="text-sm font-semibold" style={{ color: "#000000" }}>
                <strong style={{ color: "#FF6600" }}>Need Help?</strong> Request a free initial consultation. 
                Call <a href="tel:9713377796" className="text-[#FF6600] hover:underline">(971) 337-7796</a> or 
                email <a href="mailto:sean@consummate-consulting.com" className="text-[#FF6600] hover:underline">sean@consummate-consulting.com</a>
              </p>
            </div>

            {/* AR Viewer Button */}
            <ARViewer buildConfig={buildConfig} />

            {/* 3D Interactive Viewer */}
            <button
              onClick={() => setShow3DViewer(true)}
              className="btn-outline-orange w-full flex items-center justify-center gap-2 mt-2"
              data-testid="open-3d-viewer-btn"
            >
              <Box className="w-5 h-5" />
              View Interactive 3D Model
            </button>
          </motion.div>

          {/* Efficiency Features */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="section-border metal-texture p-8"
          >
            <h3 className="text-2xl font-bold mb-6" style={{ fontFamily: "'Chivo', sans-serif", color: "#FF6600" }}>
              <Wrench className="inline w-6 h-6 mr-2" />
              Efficiency Enhancements
            </h3>
            <p className="text-sm font-semibold mb-6" style={{ color: "#000000" }}>
              Select features to optimize batch size, reduce gas usage, and improve runtime efficiency:
            </p>

            <div className="space-y-3 max-h-[600px] overflow-y-auto">
              {efficiencyFeatures.map((feature) => (
                <div
                  key={feature.id}
                  onClick={() => handleFeatureToggle(feature.id)}
                  className={`p-4 border-2 cursor-pointer transition-all ${
                    buildConfig.additionalFeatures.includes(feature.id)
                      ? 'border-[#FF6600] bg-gradient-to-br from-orange-50 to-orange-100'
                      : 'border-black bg-white hover:border-[#FF6600]'
                  }`}
                  data-testid={`feature-${feature.id}`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={buildConfig.additionalFeatures.includes(feature.id)}
                      onChange={() => {}}
                      className="mt-1 w-5 h-5 accent-[#FF6600]"
                    />
                    <div>
                      <h4 className="font-bold text-sm" style={{ color: "#000000" }}>
                        {feature.name}
                      </h4>
                      <p className="text-xs mt-1 font-medium" style={{ color: "#000000" }}>
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-black text-white">
              <p className="text-sm font-semibold">
                <span style={{ color: "#FF6600" }}>Selected: {buildConfig.additionalFeatures.length}</span> efficiency features
              </p>
            </div>
          </motion.div>
        </div>

        {/* ROI Calculator */}
        <ROICalculator buildConfig={buildConfig} />

        {/* Interactive 3D Configurator Modal */}
        <Interactive3DConfigurator 
          buildConfig={buildConfig}
          isOpen={show3DViewer}
          onClose={() => setShow3DViewer(false)}
        />
      </div>
    </section>
  );
}

export default CustomBuildTool;
