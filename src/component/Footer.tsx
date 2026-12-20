
import { useNavigate } from 'react-router-dom';

export default function Footer() {
  const navigate = useNavigate();
  return (
    <footer className="w-full bg-[#0A0A09] text-[#998f80] py-32 px-6 md:px-12 lg:px-24 relative overflow-hidden flex flex-col items-center justify-center text-center">
      
  
      <div className="absolute inset-0 bg-gradient-to-b from-[#11110F] via-[#0A0A09] to-[#050505] z-0" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#E53935]/3 rounded-full blur-[120px] pointer-events-none z-0" />

  
      <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center space-y-7 mb-12">
        
      
        <p className="text-[10px] md:text-xs tracking-[0.25em] text-[#E53935] uppercase font-sans font-semibold">
          LET'S CREATE TOGETHER
        </p>

      
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white font-light leading-[1.2] tracking-wide max-w-xl">
          Your dream space is one conversation away
        </h2>

        <p className="text-xs md:text-sm text-gray-400 font-sans font-semi-bold leading-relaxed max-w-md px-10">
          Share your vision with us and we will show you what is possible. Initial consultations are complimentary.
        </p>

        
        <div className="pt-4">
          <button onClick={() => navigate('/contact')} className="bg-[#E53935] hover:bg-white text-black font-sans font-medium text-[11px] md:text-xs uppercase tracking-[0.22em] px-8 py-4 transition-all duration-300 rounded-sm shadow-xl cursor-pointer">
            Book a Consultation
          </button>
        </div>

      </div>

    
      <div className="relative z-10 w-full max-w-7xl mx-auto pt-8 mt-16 flex flex-col sm:flex-row justify-between items-center text-[15px] text-gray-600 tracking-wider border-t border-white/5 gap-4 font-sans font-semi-bold">
    
        <div>&copy; {new Date().getFullYear()} Design Kreations. All rights reserved.</div>
        
        
        <div className="flex space-x-6">
          <a href="#" className="hover:text-white transition-colors duration-300">Privacy</a>
          <a href="#" className="hover:text-white transition-colors duration-300">Terms</a>
        </div>
      </div>

    </footer>
  );
}

