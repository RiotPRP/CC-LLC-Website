import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X, Volume2, VolumeX } from 'lucide-react';

function VideoDemo() {
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  return (
    <section className="py-20 px-8 metal-texture relative z-10" data-testid="video-demo-section">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2
            className="text-4xl md:text-5xl font-bold mb-4 uppercase"
            style={{ fontFamily: "'Chivo', sans-serif", color: "#FF6600" }}
          >
            See It In Action
          </h2>
          <p
            className="text-lg font-semibold"
            style={{ fontFamily: "'IBM Plex Sans', sans-serif", color: "#000000" }}
          >
            Watch how our custom curing ovens deliver precision thermal control and efficiency
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="section-border bg-black p-6 mb-8"
        >
          {/* Video thumbnail area — click to open modal */}
          <div
            className="relative aspect-video bg-gradient-to-br from-gray-800 to-gray-900 cursor-pointer group"
            onClick={() => setShowVideoModal(true)}
            data-testid="video-play-trigger"
          >
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
              {/* Animated play button */}
              <div className="relative mb-6">
                <div className="absolute inset-0 rounded-full animate-ping opacity-20" style={{ backgroundColor: "#FF6600" }} />
                <div
                  className="relative w-20 h-20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                  style={{ backgroundColor: "#FF6600" }}
                  data-testid="video-play-btn"
                >
                  <Play className="w-10 h-10 text-black ml-1" fill="black" />
                </div>
              </div>

              <h3 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "'Chivo', sans-serif" }}>
                Custom Build Demo Video
              </h3>
              <p className="text-white/70 mb-6 text-center max-w-xl text-sm">
                Click to watch full walkthrough of features and capabilities
              </p>

              <div className="bg-black/60 border-2 border-[#FF6600] p-6 max-w-2xl w-full">
                <p className="text-white font-bold mb-4" style={{ color: "#FF6600" }}>
                  Video Content Preview:
                </p>
                <div className="grid md:grid-cols-2 gap-x-6 gap-y-2 text-left">
                  <p className="text-white/90 text-sm">- Complete assembly process</p>
                  <p className="text-white/90 text-sm">- Burner & fan operation</p>
                  <p className="text-white/90 text-sm">- Plenum system demo</p>
                  <p className="text-white/90 text-sm">- Temperature testing</p>
                  <p className="text-white/90 text-sm">- Conveyor integration</p>
                  <p className="text-white/90 text-sm">- Customer installations</p>
                </div>
              </div>
            </div>

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-[#FF6600]/0 group-hover:bg-[#FF6600]/10 transition-colors duration-300" />
          </div>
        </motion.div>

        {/* Key Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 mt-8 pb-4">
          <div className="section-border bg-white p-6 text-center" data-testid="stat-combustion">
            <div className="text-4xl font-bold mb-2" style={{ color: "#FF6600" }}>
              98%
            </div>
            <p className="font-bold text-sm" style={{ color: "#000000" }}>
              COMBUSTION EFFICIENCY
            </p>
            <p className="text-xs mt-2" style={{ color: "#000000" }}>
              With catalytic burner upgrade
            </p>
          </div>

          <div className="section-border bg-white p-6 text-center" data-testid="stat-heat-loss">
            <div className="text-4xl font-bold mb-2" style={{ color: "#FF6600" }}>
              40%
            </div>
            <p className="font-bold text-sm" style={{ color: "#000000" }}>
              HEAT LOSS REDUCTION
            </p>
            <p className="text-xs mt-2" style={{ color: "#000000" }}>
              Triple-layer insulation system
            </p>
          </div>

          <div className="section-border bg-white p-6 text-center" data-testid="stat-cold-spots">
            <div className="text-4xl font-bold mb-2" style={{ color: "#FF6600" }}>
              0
            </div>
            <p className="font-bold text-sm" style={{ color: "#000000" }}>
              COLD SPOTS
            </p>
            <p className="text-xs mt-2" style={{ color: "#000000" }}>
              Total thermal uniformity guaranteed
            </p>
          </div>
        </div>
      </div>

      {/* Video Player Modal */}
      <AnimatePresence>
        {showVideoModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setShowVideoModal(false)}
            data-testid="video-modal"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              className="relative max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal header */}
              <div className="bg-black border-2 border-[#FF6600] border-b-0 p-4 flex justify-between items-center">
                <h3 className="text-lg font-bold text-white" style={{ fontFamily: "'Chivo', sans-serif" }}>
                  <span style={{ color: "#FF6600" }}>Custom Curing Oven</span> — Build Process & Demo
                </h3>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="text-white hover:text-[#FF6600] transition-colors"
                    data-testid="video-mute-toggle"
                  >
                    {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                  </button>
                  <button
                    onClick={() => setShowVideoModal(false)}
                    className="text-white hover:text-[#FF6600] transition-colors"
                    data-testid="video-modal-close"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>

              {/* Video player area */}
              <div className="relative aspect-video bg-black border-2 border-[#FF6600] border-t-0">
                {/* Embedded industrial video — powder coating / oven build process */}
                <iframe
                  src={`https://www.youtube.com/embed/Kxw5eFrBbAM?autoplay=1&mute=${isMuted ? 1 : 0}&rel=0&modestbranding=1`}
                  title="Custom Curing Oven Build Process"
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  data-testid="video-iframe"
                />
              </div>

              {/* Video description bar */}
              <div className="bg-black border-2 border-[#FF6600] border-t-0 p-4">
                <p className="text-white/80 text-sm" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
                  <span className="font-bold" style={{ color: "#FF6600" }}>Consummate Consulting</span> — 
                  Precision of the Next Generation of American Metal Finishing. 
                  Custom-engineered high-density curing ovens with honeycomb membrane plenum systems.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default VideoDemo;
