import React from 'react';
import { motion } from 'framer-motion';
import MainLayout from '../../components/MainLayout';

const About = () => {
  return (
    <MainLayout>
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-black to-gray-900">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Coming Soon</h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
              We're working hard to bring you an amazing About page with all the details about our journey, mission, and values.
            </p>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="inline-block mb-8"
            >
              <div className="w-16 h-16 border-4 border-amber-200 border-t-transparent rounded-full"></div>
            </motion.div>
            <p className="text-gray-500">
              This page will be available shortly
            </p>
          </motion.div>
        </div>
      </section>
    </MainLayout>
  );
};

export default About;