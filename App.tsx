
import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Packages from './components/Packages';
import SpeedTest from './components/SpeedTest';
import About from './components/About';
import WhyUs from './components/WhyUs';
import Testimonials from './components/Testimonials';
import Coverage from './components/Coverage';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { MessageCircle, ChevronUp } from 'lucide-react';
import { CONTACT_INFO } from './constants';

function App() {
  useEffect(() => {
    const handleScroll = () => {
      const scrollBtn = document.getElementById('scroll-top-btn');
      if (scrollBtn) {
        if (window.scrollY > 800) {
          scrollBtn.classList.remove('opacity-0', 'translate-y-10');
          scrollBtn.classList.add('opacity-100', 'translate-y-0');
        } else {
          scrollBtn.classList.add('opacity-0', 'translate-y-10');
          scrollBtn.classList.remove('opacity-100', 'translate-y-0');
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white selection:bg-blue-600 selection:text-white">
      <Navbar />
      
      <main>
        <Hero />
        <WhyUs />
        <Packages />
        <SpeedTest />
        <Coverage />
        <About />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>

      <Footer />

      {/* Enhanced Floating WhatsApp Button */}
      <a
        href={`https://wa.me/92${CONTACT_INFO.whatsapp.substring(1)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 bg-green-500 text-white p-5 rounded-[2rem] shadow-[0_20px_40px_-10px_rgba(34,197,94,0.4)] hover:scale-110 active:scale-95 transition-all flex items-center justify-center group border-4 border-white"
        aria-label="Contact on WhatsApp"
      >
        <MessageCircle className="h-7 w-7 fill-current" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs group-hover:ml-3 transition-all duration-500 font-black text-sm uppercase tracking-widest">
          Live Chat
        </span>
      </a>

      {/* Refined Scroll to top */}
      <button
        id="scroll-top-btn"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-28 right-8 z-50 bg-white text-gray-900 p-4 rounded-2xl shadow-xl border border-gray-100 hover:bg-blue-600 hover:text-white transition-all transform opacity-0 translate-y-10"
      >
        <ChevronUp className="h-6 w-6 stroke-[3px]" />
      </button>
    </div>
  );
}

export default App;
