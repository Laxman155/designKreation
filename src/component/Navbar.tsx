import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import logo from '../assets/image/siteLogo.jpeg'
import { FaWhatsapp } from "react-icons/fa";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const whatsappNumber = "918999214365";

  const openWhatsApp = () => {
    const message = encodeURIComponent(
      "Hello Design Kreations, I'm interested in your services."
    );

    window.open(
      `https://wa.me/${whatsappNumber}?text=${message}`,
      "_blank"
    );
  };

  const navigate = useNavigate();

  const navLinks = [
    { name: 'Home', path: '/', hash: '' },
    { name: 'Services', path: '/services-us', hash: '' },
    { name: 'Portfolio', path: '/portfolio', hash: '' },
    { name: 'About', path: '/about-us', hash: '' },
  ];

  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location]);

  return (
    <header className="w-full bg-[#0A0A09] border-b border-white/5 sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-24 flex items-center justify-between">

        {/* Left: Branding/Logo */}
        <Link to="/" className="flex items-center flex-shrink-0">
          <img
            src={logo}
            alt="Design Creations Logo"
            className="h-12 w-auto md:h-16 object-contain"
          />
        </Link>

        {/* Right Side Group */}
        <div className="hidden md:flex items-center space-x-12">
          <nav className="flex items-center space-x-8 text-xs tracking-[0.2em] uppercase font-sans font-medium">
            {navLinks.map((link) => {
              const isActive = link.hash
                ? location.pathname === link.path && location.hash === link.hash
                : location.pathname === link.path;

              return (
                <Link
                  key={link.name}
                  to={`${link.path}${link.hash}`}
                  // className={`transition-colors duration-300 pb-1 ${
                  //   isActive 
                  //     ? 'text-[#C5A880] border-b border-[#C5A880]' 
                  //     : 'text-[#A3A39E] hover:text-white'
                  // }`}
                  className={`transition-all duration-300 uppercase tracking-[0.2em] text-xs font-medium ${isActive
                    ? "text-[#E53935]"
                    : "text-[#E5E5E5] hover:text-[#E53935]"
                    }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>


          {/* <button 
            onClick={() => navigate('/contact')}
            className="border border-[#C5A880]/60 text-[#C5A880] px-8 py-3.5 text-xs uppercase tracking-[0.18em] hover:bg-[#C5A880] hover:text-black hover:border-[#C5A880] transition-all duration-300 font-sans font-medium cursor-pointer"
          >
            Contact
          </button> */}
          <button
            onClick={() => navigate("/contact")}
            className="bg-[#E53935] hover:bg-[#d32f2f] text-white px-7 py-3 rounded-sm text-xs uppercase tracking-[0.18em] font-semibold transition-all duration-300"
          >
            REQUEST
            <br />
            A QUOTE
          </button>

          <button
            onClick={openWhatsApp}
            className="flex items-center gap-3 bg-[#25D366] hover:bg-[#1ebe5d] text-white px-6 py-3 rounded-lg transition-all duration-300"
          >
            <FaWhatsapp size={22} />
            <span>WhatsApp Us</span>
          </button>
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setIsOpen(!isOpen)} className="text-[#A3A39E] hover:text-white p-1">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

      </div>

      {/* Mobile Responsive Drawer */}
      {isOpen && (
        <div className="md:hidden bg-[#0A0A09] border-b border-white/5 px-6 pb-8 pt-2 flex flex-col space-y-4">
          {navLinks.map((link) => {
            const isActive = link.hash
              ? location.pathname === link.path && location.hash === link.hash
              : location.pathname === link.path;

            return (
              <Link
                key={link.name}
                to={`${link.path}${link.hash}`}
                onClick={() => setIsOpen(false)}
                className={`text-sm uppercase tracking-widest py-3 border-b border-white/5 transition-colors ${isActive ? 'text-[#C5A880] font-medium' : 'text-[#A3A39E]'
                  }`}
              >
                {link.name}
              </Link>
            );
          })}

          {/* 4. [MOBILE CONTACT BUTTON] */}
          {/* <button 
            onClick={() => {
              setIsOpen(false);
              navigate('/contact');
            }}
            className="w-full text-center border border-[#C5A880]/50 text-[#C5A880] py-3.5 text-sm uppercase tracking-widest hover:bg-[#C5A880] hover:text-black transition-all duration-300 mt-2 font-medium cursor-pointer"
          >
            Contact
          </button> */}
          <button
             onClick={() => {
              setIsOpen(false);
              navigate('/contact');
            }}
            className="bg-[#E53935] hover:bg-[#d32f2f] text-white px-7 py-3 rounded-sm text-xs uppercase tracking-[0.18em] font-semibold transition-all duration-300"
          >
            REQUEST
            <br />
            A QUOTE
          </button>

          <button
            onClick={openWhatsApp}
            className="flex items-center gap-3 bg-[#25D366] hover:bg-[#1ebe5d] text-white px-6 py-3 rounded-lg transition-all duration-300"
          >
            <FaWhatsapp size={22} />
            <span>WhatsApp Us</span>
          </button>
        </div>
      )}
    </header>
  );
}
