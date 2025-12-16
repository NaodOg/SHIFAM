import React from 'react';
import { motion } from 'framer-motion';
import { ThreeDPhotoCarousel } from '../../components/ui/3d-carousel';

const ServicesOverview = () => {
  return (
    <section className="py-16 sm:py-20 bg-gray-900 overflow-x-hidden">
      <div className="container mx-auto px-2 sm:px-4 md:px-6 lg:px-8">
        <div className="text-center mb-0">
          <motion.h2
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-0"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            Why Choose Us
          </motion.h2>
          <motion.p
            className="text-gray-400 max-w-xl sm:max-w-2xl mx-auto text-base sm:text-lg mt-0"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Discover the unique advantages that set Shi-fam apart in the wellness industry
          </motion.p>
        </div>

        <div className="relative -mt-8 sm:-mt-5 md:-mt-4 overflow-hidden">
          <div className="w-full overflow-hidden">
            <ThreeDPhotoCarousel />
          </div>
        </div>

        <div className="mt-[10px] sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Card 1 */}
          <motion.div
            className="bg-gray-800 p-6 rounded-xl text-center group hover:bg-gray-700 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="flex justify-center mb-4">
              <div className="bg-gradient-to-br from-gray-200 to-gray-700 p-3 rounded-full w-16 h-16 flex items-center justify-center group-hover:from-gray-100 group-hover:to-gray-600 transition-all">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-2">Expert Trainers</h3>
            <p className="text-gray-400 text-sm sm:text-base">Certified professionals with years of experience to guide your wellness journey.</p>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            className="bg-gray-800 p-6 rounded-xl text-center group hover:bg-gray-700 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="flex justify-center mb-4">
              <div className="bg-gradient-to-br from-gray-200 to-gray-700 p-3 rounded-full w-16 h-16 flex items-center justify-center group-hover:from-gray-100 group-hover:to-gray-600 transition-all">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-2">Premium Facilities</h3>
            <p className="text-gray-400 text-sm sm:text-base">State-of-the-art equipment in a clean, comfortable environment.</p>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            className="bg-gray-800 p-6 rounded-xl text-center group hover:bg-gray-700 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="flex justify-center mb-4">
              <div className="bg-gradient-to-br from-gray-200 to-gray-700 p-3 rounded-full w-16 h-16 flex items-center justify-center group-hover:from-gray-100 group-hover:to-gray-600 transition-all">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-2">Personalized Plans</h3>
            <p className="text-gray-400 text-sm sm:text-base">Customized wellness plans tailored to your unique goals and needs.</p>
          </motion.div>

          {/* Card 4 */}
          <motion.div
            className="bg-gray-800 p-6 rounded-xl text-center group hover:bg-gray-700 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="flex justify-center mb-4">
              <div className="bg-gradient-to-br from-gray-200 to-gray-700 p-3 rounded-full w-16 h-16 flex items-center justify-center group-hover:from-gray-100 group-hover:to-gray-600 transition-all">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-2">Holistic Approach</h3>
            <p className="text-gray-400 text-sm sm:text-base">Focus on the connection between mind, body, and overall wellness.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;