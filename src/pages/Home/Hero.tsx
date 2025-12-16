import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-gray-900 to-black">
      {/* Background image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("/newbg.jpg")' }}
      >
        {/* Dark overlay to improve text readability */}
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        <div className="max-w-2xl">
          <motion.div
            className="text-left mb-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="inline-block px-3 py-1 text-xs font-bold text-white bg-gray-900/70 rounded-full backdrop-blur-sm border border-gray-700">
              FITNESS • SPA • MASSAGE
            </span>
          </motion.div>

          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white mb-4 sm:mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            TRANSFORM <span className="text-gray-300">YOUR</span> <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">BODY & MIND</span>
          </motion.h1>

          <motion.p
            className="text-lg sm:text-xl text-gray-300 mb-8 sm:mb-10 max-w-xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Experience the perfect blend of intense fitness training and deep relaxation at our premium wellness center.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 sm:gap-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <motion.button
              className="bg-gradient-to-r from-white to-gray-200 text-black px-5 py-2.5 rounded-full font-bold text-sm sm:text-base hover:from-gray-200 hover:to-white transition-all duration-300 shadow-lg shadow-white/20"
              whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(255,255,255,0.2)" }}
              whileTap={{ scale: 0.95 }}
            >
              START YOUR JOURNEY
            </motion.button>
            <motion.button
              className="bg-transparent border-2 border-white text-white px-5 py-2.5 rounded-full font-bold text-sm sm:text-base hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-sm"
              whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(255,255,255,0.1)" }}
              whileTap={{ scale: 0.95 }}
            >
              VIEW SERVICES
            </motion.button>
          </motion.div>

          <motion.div
            className="mt-10 sm:mt-12 flex flex-wrap gap-6 text-gray-400 text-sm"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <div className="flex items-center">
              <div className="mr-2 text-green-400">✓</div>
              <span>Expert Trainers</span>
            </div>
            <div className="flex items-center">
              <div className="mr-2 text-green-400">✓</div>
              <span>Premium Facilities</span>
            </div>
            <div className="flex items-center">
              <div className="mr-2 text-green-400">✓</div>
              <span>Personalized Plans</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Animated geometric elements */}
      <motion.div
        className="absolute top-1/3 right-8 w-3 h-3 sm:w-4 sm:h-4 bg-gradient-to-r from-white to-gray-300 rounded-full"
        animate={{
          y: [-10, 10, -10],
          scale: [1, 1.2, 1]
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      ></motion.div>

      <motion.div
        className="absolute bottom-1/4 left-12 w-4 h-4 sm:w-6 sm:h-6 bg-gradient-to-r from-gray-400 to-gray-300 rounded-full"
        animate={{
          y: [10, -10, 10],
          scale: [1, 1.3, 1]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5
        }}
      ></motion.div>

      <motion.div
        className="absolute top-1/4 right-1/3 w-2 h-2 sm:w-3 sm:h-3 bg-gradient-to-r from-white to-gray-500 rounded-full opacity-80"
        animate={{
          x: [-5, 5, -5],
          scale: [1, 1.5, 1]
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      ></motion.div>
    </section>
  );
};

export default Hero;