import React, { Suspense, lazy } from 'react';
import Hero from '../components/Hero';

// Lazy load components for better performance
const CleanServices = lazy(() => import('../components/CleanServices'));
const AboutPreview = lazy(() => import('../components/AboutPreview'));
const PortfolioPreview = lazy(() => import('../components/PortfolioPreview'));
const MinimalPricing = lazy(() => import('../components/MinimalPricing'));
const SimpleTestimonials = lazy(() => import('../components/SimpleTestimonials'));
const ProjectSteps = lazy(() => import('../components/ProjectSteps'));

// Loading component for lazy loaded sections
const SectionLoader: React.FC = () => (
  <div className="py-16 bg-cyber">
    <div className="container mx-auto px-4">
      <div className="flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div>
      </div>
    </div>
  </div>
);

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      
      <Suspense fallback={<SectionLoader />}>
        <CleanServices />
      </Suspense>
      
      <Suspense fallback={<SectionLoader />}>
        <AboutPreview />
      </Suspense>
      
      <Suspense fallback={<SectionLoader />}>
        <ProjectSteps />
      </Suspense>
      
      <Suspense fallback={<SectionLoader />}>
        <PortfolioPreview />
      </Suspense>
      
      <Suspense fallback={<SectionLoader />}>
        <MinimalPricing />
      </Suspense>
      
      <Suspense fallback={<SectionLoader />}>
        <SimpleTestimonials />
      </Suspense>
    </>
  );
};

export default Home;