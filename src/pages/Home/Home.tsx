import React from 'react';
import Hero from './Hero';
import ServicesOverview from './ServicesOverview';
import WhyChooseShifam from './WhyChooseShifam';
import CTABanner from './CTABanner';
import TheFacility from '../../components/TheFacility';
import MainLayout from '../../components/MainLayout';

const Home = () => {
  return (
    <MainLayout>
      <Hero />
      <ServicesOverview />
      <WhyChooseShifam />
      <TheFacility />
      <CTABanner />
    </MainLayout>
  );
};

export default Home;