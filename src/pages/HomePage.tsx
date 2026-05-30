import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Features from '../components/Features';
import TechStack from '../components/TechStack';
import Process from '../components/Process';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const HomePage: React.FC = () => (
  <div className="min-h-screen bg-[#0a0f1e] text-white antialiased overflow-x-hidden">
    <Header />
    <main>
      <Hero />
      <Stats />
      <Features />
      <TechStack />
      <Process />
      <Contact />
    </main>
    <Footer />
  </div>
);

export default HomePage;
