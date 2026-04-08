import React, { useState } from 'react';
import { Camera, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function ARViewer({ buildConfig }) {
  const [showAR, setShowAR] = useState(false);

  const openARViewer = () => {
    setShowAR(true);
  };

  return (
    <>
      <button
        onClick={openARViewer}
        className="btn-orange w-full flex items-center justify-center gap-2 mt-4"
        data-testid="ar-viewer-btn"
      >
        <Camera className="w-5 h-5" />
        View in Your Shop! (AR Preview)
      </button>

      <AnimatePresence>
        {showAR && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black"
          >
            <div className="relative w-full h-full">
              {/* AR View Instructions */}
              <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-black/80 to-transparent p-6 z-10">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: "'Chivo', sans-serif" }}>
                      <span style={{ color: "#FF6600" }}>AR Preview:</span> Your Custom Oven
                    </h3>
                    <p className="text-white text-sm">
                      Dimensions: {buildConfig.length}' × {buildConfig.width}' × {buildConfig.height}'
                    </p>
                  </div>
                  <button
                    onClick={() => setShowAR(false)}
                    className="bg-white/20 hover:bg-white/30 p-2 rounded"
                  >
                    <X className="w-6 h-6 text-white" />
                  </button>
                </div>
              </div>

              {/* AR Camera View Placeholder */}
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
                <div className="text-center max-w-2xl px-8">
                  <Camera className="w-24 h-24 mx-auto mb-6" style={{ color: "#FF6600" }} />
                  <h3 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: "'Chivo', sans-serif" }}>
                    AR Camera Feature
                  </h3>
                  <p className="text-white/80 text-lg mb-6" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
                    Point your device camera at your shop floor to see a life-size preview of your custom oven.
                  </p>
                  
                  <div className="bg-white/10 border-2 border-[#FF6600] p-6 mb-6 text-left">
                    <p className="spec-label mb-3">Your Configuration:</p>
                    <ul className="space-y-2 text-white font-semibold">
                      <li>• Size: {buildConfig.length}' L × {buildConfig.width}' W × {buildConfig.height}' H</li>
                      <li>• Burner: {buildConfig.burnerPosition === 'top' ? 'Top Mounted' : 'Side Mounted'}</li>
                      <li>• Doors: {buildConfig.doorConfig === 'double' ? 'Double Door' : 'Single Door'}</li>
                      <li>• Conveyor Tubes: {buildConfig.conveyorTubes || '0'}</li>
                      <li>• Fuel: {buildConfig.fuelType === 'natural-gas' ? 'Natural Gas' : 'Propane'}</li>
                      {buildConfig.additionalFeatures && buildConfig.additionalFeatures.length > 0 && (
                        <li>• Efficiency Features: {buildConfig.additionalFeatures.length} selected</li>
                      )}
                    </ul>
                  </div>

                  <div className="bg-black/50 p-4 text-sm text-white/70">
                    <p className="mb-2">
                      <strong style={{ color: "#FF6600" }}>Note:</strong> Full AR camera integration requires device permissions.
                    </p>
                    <p className="text-xs">
                      For production deployment, we'll integrate WebXR API or model-viewer with AR capabilities 
                      for true augmented reality viewing on compatible devices (iOS 12+, Android ARCore).
                    </p>
                  </div>

                  <button
                    onClick={() => setShowAR(false)}
                    className="btn-orange mt-6"
                  >
                    Close Preview
                  </button>
                </div>
              </div>

              {/* Bottom Info Bar */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="spec-label">Footprint</p>
                    <p className="text-xl font-bold text-white">
                      {(buildConfig.length || 10) * (buildConfig.width || 8)} sq ft
                    </p>
                  </div>
                  <div>
                    <p className="spec-label">Volume</p>
                    <p className="text-xl font-bold text-white">
                      {(buildConfig.length || 10) * (buildConfig.width || 8) * (buildConfig.height || 6)} cu ft
                    </p>
                  </div>
                  <div>
                    <p className="spec-label">Clearance Needed</p>
                    <p className="text-xl font-bold text-white">
                      {(buildConfig.burnerPosition === 'top' ? (parseInt(buildConfig.height) || 6) + 3 : (parseInt(buildConfig.height) || 6) + 1)}'
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default ARViewer;
