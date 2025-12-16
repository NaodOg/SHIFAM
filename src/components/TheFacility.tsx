import React from 'react';
import { motion } from 'framer-motion';

const TheFacility = () => {
  const features = [
    {
      title: "High-End Equipment",
      description: "Top-tier fitness machines and tools from leading manufacturers for optimal results.",
      image: "/images/image7.jpg",
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      title: "Expert Coaching",
      description: "Certified trainers with years of experience to guide your wellness journey.",
      image: "/coaching.jpg",
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    },
    {
      title: "Recovery Amenities",
      description: "Advanced recovery options including spa, massage, and relaxation facilities.",
      image: "/massage.webp",
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 006.364 0L12 7.636l1.318-1.318a4.5 4.5 0 006.364 0L21 7.636a2.25 2.25 0 001.643-1.643l.004-.01.004.01a2.25 2.25 0 001.643 1.643L24 7.636l-1.318 1.318a2.25 2.25 0 01-1.643 1.643l-.004.01-.004-.01a2.25 2.25 0 01-1.643-1.643L18 7.636l-1.318 1.318a2.25 2.25 0 01-1.643 1.643l-.004.01-.004-.01a2.25 2.25 0 01-1.643-1.643L12 7.636l-1.318 1.318a2.25 2.25 0 01-1.643 1.643l-.004.01-.004-.01a2.25 2.25 0 01-1.643-1.643L6 7.636 4.682 6.318z" />
        </svg>
      )
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-black">
      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        <div className="text-center mb-16">
          <motion.div
            className="inline-block mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-amber-200 font-bold tracking-widest uppercase text-sm border-b border-amber-200 pb-1">
              THE FACILITY
            </span>
          </motion.div>
          
          <motion.h2
            className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            BUILT FOR EXCELLENCE
          </motion.h2>
          
          <motion.p
            className="text-xl text-gray-300 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Experience the perfect blend of cutting-edge equipment, expert guidance, and premium recovery amenities
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="group relative h-96 overflow-hidden bg-gradient-to-br from-gray-900 to-black rounded-2xl shadow-2xl"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div className="absolute inset-0 z-0">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-8 z-10">
                <div className="text-white mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-amber-200 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-300 mb-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  {feature.description}
                </p>
                <div className="w-8 h-1 bg-amber-200 group-hover:w-16 transition-all duration-300"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TheFacility;