import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Hero from './component/Hero';
import Services from './component/Services';
import Testimonials from './component/Testimonials';
import ScrollToTop from './component/ScrollToTop';
import Navbar from './component/Navbar';
import PortfolioGrid from './component/PortfolioGrid';
import Contact from './pages/Contact';
import AboutSection from './component/AboutSection';
import AboutUs from './pages/About';
import ServicesUs from './pages/ServicesUs';
import NotFound from './pages/NotFound';
import Capabilities from './component/Capabilities';
import CatalogCTA from './component/CatalogCTA';
import VisionMission from './component/VisionMission';

// Main Landing Page Sections
const MainLandingPage = () => (
  <>
    <div id="home"><Hero /></div>
    <div id="capabilities"><Capabilities /></div>
    <div id="catalog"><CatalogCTA /></div>
    <div id="about"><AboutSection /></div>
    <div id="services"><Services /></div>
    <div id="visionmission"><VisionMission /></div>
    <div id="testimonials"><Testimonials /></div>
  </>
);

export default function App() {
  return (
    <Router>
      <ScrollToTop /> 
      
      <div className="bg-[#0B0B0A] text-[#D4D4CE] min-h-screen flex flex-col selection:bg-[#C5A880] selection:text-black">
        <Navbar />
        
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<MainLandingPage />} />
            <Route path="/portfolio" element={<PortfolioGrid />} />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/services-us" element={<ServicesUs />} />
            <Route path="/contact" element={<Contact />} />
            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
        {/* <Footer /> */}
      </div>
    </Router>
  );
}

