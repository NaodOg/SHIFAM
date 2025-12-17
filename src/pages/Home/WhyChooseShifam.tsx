import React from 'react';
import { motion } from 'framer-motion';

const WhyChooseShifam = () => {
  const benefits = [
    {
      text: "Professional trainers & therapists"
    },
    {
      text: "Modern equipment & facilities"
    },
    {
      text: "Calm, clean, premium environment"
    },
    {
      text: "Personalized wellness plans"
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-black overflow-x-hidden">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 overflow-x-hidden">
        <div className="flex flex-col items-center gap-10 sm:gap-12 md:items-start md:flex-row">
          {/* Image Placeholder */}
          <motion.div
            className="w-full md:w-1/2"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl flex items-center justify-center aspect-video sm:aspect-auto sm:h-80 overflow-hidden max-w-full">
              <img
                src="/images/image6.jpg"
                alt="Spa & Gym Environment"
                className="w-full h-full object-cover max-w-full"
              />
            </div>
          </motion.div>

          {/* Benefits List */}
          <motion.div
            className="w-full md:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-6 sm:mb-8">Why Choose Shi-fam</h2>

            <ul className="space-y-5 sm:space-y-6">
              {benefits.map((benefit, index) => (
                <motion.li
                  key={index}
                  className="flex items-start"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="mt-1 mr-3 sm:mr-4 flex-shrink-0">
                    <div className="w-5 h-5 sm:w-6 sm:h-6 bg-gradient-to-br from-gray-200 to-gray-700 rounded-full flex items-center justify-center">
                      <svg className="w-2 h-2 sm:w-3 sm:h-3 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </div>
                  </div>
                  <p className="text-base sm:text-lg text-gray-300">{benefit.text}</p>
                </motion.li>
              ))}
            </ul>

            <motion.button
              className="mt-8 sm:mt-10 bg-white text-black px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-bold hover:bg-gray-200 transition-colors flex items-center text-sm sm:text-base"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Learn More
              <svg className="ml-2 w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
              </svg>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseShifam;