import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Toaster } from '@/components/ui/toaster';
import Navbar from '@/components/Navbar';
import Home from '@/pages/Home.jsx';
import About from '@/pages/About.jsx';
import Services from '@/pages/Services.jsx';
import Staffing from '@/pages/Staffing.jsx';
import Industries from '@/pages/Industries.jsx';
import CaseStudies from '@/pages/CaseStudies.jsx';
import Careers from '@/pages/Careers.jsx';
import Blog from '@/pages/Blog.jsx';
import Contact from '@/pages/Contact.jsx';
import Courses from '@/pages/Courses.jsx';
import Footer from '@/components/Footer.jsx';
import StickyCTA from '@/components/StickyCTA';
import Loader from '@/components/Loader';
import CookieConsent from '@/components/CookieConsent';
import Background from '@/components/Background';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000); 

    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      <AnimatePresence>
        {loading && <Loader />}
      </AnimatePresence>
      
      {!loading && (
        <div className="min-h-screen scroll-smooth text-foreground relative">
          <Background />
          <div className="relative z-10">
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/staffing" element={<Staffing />} />
              <Route path="/industries" element={<Industries />} />
              <Route path="/case-studies" element={<CaseStudies />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/courses" element={<Courses />} />
            </Routes>
            <Footer />
            <StickyCTA />
            <Toaster />
            <CookieConsent />
          </div>
        </div>
      )}
    </Router>
  );
}

export default App;