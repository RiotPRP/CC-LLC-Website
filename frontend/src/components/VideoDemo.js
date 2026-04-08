import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

function VideoDemo() {
  return (
    <section className="py-20 px-8 metal-texture">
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
          className="section-border bg-black p-4"
        >
          {/* Video placeholder with industrial aesthetic */}
          <div className="relative aspect-video bg-gradient-to-br from-gray-800 to-gray-900">
            {/* Placeholder for actual video */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="text-center">
                <Play className="w-24 h-24 mx-auto mb-4" style={{ color: "#FF6600" }} />
                <h3 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: "'Chivo', sans-serif" }}>
                  Custom Build Demo Video
                </h3>
                <p className="text-white/70 mb-6">Full walkthrough of features and capabilities</p>
                
                {/* Video embed placeholder - replace with actual video URL */}
                <div className="bg-white/10 border-2 border-[#FF6600] p-6 max-w-2xl mx-auto">
                  <p className="text-white/90 text-sm mb-4">
                    <strong style={{ color: "#FF6600" }}>Video Content:</strong>
                  </p>
                  <ul className="text-left text-white/80 text-sm space-y-2">
                    <li>• Complete oven assembly process</li>
                    <li>• High-density plenum system demonstration</li>
                    <li>• Burner and fan operation</li>
                    <li>• Temperature uniformity testing</li>
                    <li>• Conveyor integration examples</li>
                    <li>• Real customer installations</li>
                    <li>• Efficiency features in action</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* When you have actual video, replace above with: */}
            {/* <iframe
              className="w-full h-full"
              src="YOUR_VIDEO_URL"
              title="Custom Oven Demo"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            /> */}
          </div>
        </motion.div>

        {/* Key Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="section-border bg-white p-6 text-center"
          >
            <div className="text-4xl font-bold mb-2" style={{ color: "#FF6600" }}>
              98%
            </div>
            <p className="font-bold text-sm" style={{ color: "#000000" }}>
              COMBUSTION EFFICIENCY
            </p>
            <p className="text-xs mt-2" style={{ color: "#000000" }}>
              With catalytic burner upgrade
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="section-border bg-white p-6 text-center"
          >
            <div className="text-4xl font-bold mb-2" style={{ color: "#FF6600" }}>
              40%
            </div>
            <p className="font-bold text-sm" style={{ color: "#000000" }}>
              HEAT LOSS REDUCTION
            </p>
            <p className="text-xs mt-2" style={{ color: "#000000" }}>
              Triple-layer insulation system
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="section-border bg-white p-6 text-center"
          >
            <div className="text-4xl font-bold mb-2" style={{ color: "#FF6600" }}>
              0
            </div>
            <p className="font-bold text-sm" style={{ color: "#000000" }}>
              COLD SPOTS
            </p>
            <p className="text-xs mt-2" style={{ color: "#000000" }}>
              Total thermal uniformity guaranteed
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default VideoDemo;
