import React from 'react';
import { motion } from 'framer-motion';
import AnimatedCard from '../../components/AnimatedCard';

const PhilosophyCards = () => {
  const philosophies = [
    {
      title: "Strength & Discipline",
      description: "Building physical and mental fortitude through structured training and mindful practice.",
      icon: (
        <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      title: "Wellness & Recovery",
      description: "Emphasizing the importance of recovery and balance for optimal performance and health.",
      icon: (
        <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      )
    },
    {
      title: "Consistency & Care",
      description: "Long-term results through consistent practice and genuine care for your wellbeing.",
      icon: (
        <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    }
  ];

  return (
    <section className="py-20 bg-gray-900">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            Our Philosophy
          </motion.h2>
          <motion.p
            className="text-gray-400 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            We believe in the harmony between strength and serenity, discipline and compassion
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {philosophies.map((philosophy, index) => (
            <AnimatedCard
              key={index}
              className="bg-gray-800 p-10 rounded-xl text-center group hover:bg-gray-700 transition-all duration-300"
              index={index}
              hoverEffect={true}
            >
              <div className="flex justify-center mb-6">
                <div className="bg-gradient-to-br from-gray-200 to-gray-700 p-4 rounded-full w-24 h-24 flex items-center justify-center group-hover:from-gray-100 group-hover:to-gray-600 transition-all">
                  {philosophy.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{philosophy.title}</h3>
              <p className="text-gray-400">{philosophy.description}</p>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PhilosophyCards;