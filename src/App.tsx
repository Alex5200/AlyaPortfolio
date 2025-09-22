import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WorkExamples from './components/WorkExample';
import Services from './components/Services';
import AboutMe from './components/AboutMe';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <WorkExamples />
        <Services />
        <AboutMe />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;