import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import StatsSection from './components/StatsSection';
import GallerySection from './components/GallerySection';
import WhyChooseSection from './components/WhyChooseSection';
import LeadershipSection from './components/LeadershipSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

const Home = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <FeaturesSection />
      <StatsSection />
      <GallerySection />
      <WhyChooseSection />
      <LeadershipSection />
      <CTASection />
      <Footer />
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<Home />} />
        <Route path="/life-at-gos" element={<Home />} />
        <Route path="/campuses" element={<Home />} />
        <Route path="/admissions" element={<Home />} />
        <Route path="/contact" element={<Home />} />
        <Route path="/gallery" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
