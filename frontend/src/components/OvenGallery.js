import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

function OvenGallery() {
  const [currentImage, setCurrentImage] = useState(0);
  const [showFullscreen, setShowFullscreen] = useState(false);

  // Gallery images - different angles of the oven
  const images = [
    {
      url: 'https://customer-assets.emergentagent.com/job_thermal-engineering/artifacts/iv3e77d1_1000009983.jpg',
      title: 'Honeycomb Plenum Detail',
      description: 'High-density membrane with 2-inch spacing'
    },
    {
      url: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800',
      title: 'Front View - Double Doors',
      description: 'Orange frame with brushed steel finish'
    },
    {
      url: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800',
      title: 'Side Profile',
      description: 'Dual plenum boxes with vent integration'
    },
    {
      url: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800',
      title: 'Top View - Burner Tower',
      description: 'Top-mounted burner with filter system'
    },
    {
      url: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?w=800',
      title: 'Interior View',
      description: '12-gauge industrial floor with thermal uniformity'
    },
    {
      url: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800',
      title: 'Conveyor Integration',
      description: 'Overhead tubes with high-temp silicone seals'
    }
  ];

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <section className="py-20 px-8 brushed-steel">
      <div className="container mx-auto max-w-7xl">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-4xl md:text-5xl font-bold mb-12 text-center uppercase"
          style={{ fontFamily: "'Chivo', sans-serif", color: "#FF6600" }}
        >
          Photo Gallery
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Main Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="section-border bg-white p-4"
          >
            <div className="relative">
              <img
                src={images[currentImage].url}
                alt={images[currentImage].title}
                className="w-full h-[500px] object-cover"
              />
              
              <button
                onClick={() => setShowFullscreen(true)}
                className="absolute top-4 right-4 bg-black/70 hover:bg-black p-2"
              >
                <Maximize2 className="w-5 h-5 text-white" />
              </button>

              {/* Navigation */}
              <button
                onClick={prevImage}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-black p-3"
              >
                <ChevronLeft className="w-6 h-6 text-white" />
              </button>
              
              <button
                onClick={nextImage}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-black p-3"
              >
                <ChevronRight className="w-6 h-6 text-white" />
              </button>

              {/* Image info */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-4">
                <h4 className="text-xl font-bold text-white mb-1" style={{ fontFamily: "'Chivo', sans-serif" }}>
                  {images[currentImage].title}
                </h4>
                <p className="text-white/80 text-sm">{images[currentImage].description}</p>
              </div>
            </div>

            {/* Progress */}
            <div className="mt-4 flex gap-2">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImage(idx)}
                  className={`flex-1 h-2 ${
                    idx === currentImage ? 'bg-[#FF6600]' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </motion.div>

          {/* Thumbnails */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="grid grid-cols-2 gap-4"
          >
            {images.map((image, idx) => (
              <div
                key={idx}
                onClick={() => setCurrentImage(idx)}
                className={`cursor-pointer section-border bg-white p-2 hover:border-[#FF6600] transition-all ${
                  idx === currentImage ? 'border-[#FF6600] border-4' : ''
                }`}
              >
                <img
                  src={image.url}
                  alt={image.title}
                  className="w-full h-32 object-cover"
                />
                <p className="text-xs font-bold mt-2 text-center" style={{ color: "#000000" }}>
                  {image.title}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Fullscreen Modal */}
      {showFullscreen && (
        <div
          className="fixed inset-0 bg-black z-50 flex items-center justify-center p-4"
          onClick={() => setShowFullscreen(false)}
        >
          <img
            src={images[currentImage].url}
            alt={images[currentImage].title}
            className="max-w-full max-h-full object-contain"
          />
          <button
            className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 p-3"
            onClick={() => setShowFullscreen(false)}
          >
            <ChevronRight className="w-8 h-8 text-white rotate-45" />
          </button>
        </div>
      )}
    </section>
  );
}

export default OvenGallery;
