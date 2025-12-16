import React from 'react';
import { motion } from 'framer-motion';
import AnimatedSection from '../../components/AnimatedSection';

const CTABanner = () => {
  return (
    <section className="py-16 sm:py-20 bg-gradient-to-r from-gray-900 to-black">
      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        <div className="max-w-3xl sm:max-w-4xl mx-auto text-center">
          <AnimatedSection delay={0}>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 sm:mb-6">
              Invest in your health. Your body deserves it.
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <p className="text-gray-300 mb-6 sm:mb-8 text-base sm:text-lg max-w-xl sm:max-w-2xl mx-auto">
              Join our community of health-conscious individuals who prioritize their wellbeing
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.4}>
            <motion.button
              className="bg-white text-black px-8 sm:px-10 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:bg-gray-200 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started
            </motion.button>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default CTABanner;