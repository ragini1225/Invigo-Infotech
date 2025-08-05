import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrendingSection from './components/TrendingSection';
import SuccessStories from './components/SuccessStories';
import PartnersSection from './components/PartnersSection';
import JobCategories from './components/JobCategories';
import InternshipsSection from './components/InternshipsSection';
import CoursesSection from './components/CoursesSection';
import ResumeSection from './components/ResumeSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <TrendingSection />
      <SuccessStories />
      <PartnersSection />
      <JobCategories />
      <InternshipsSection />
      <CoursesSection />
      <ResumeSection />
      <Footer />
    </div>
  );
}

export default App;