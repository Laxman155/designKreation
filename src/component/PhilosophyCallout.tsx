import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import OurStory from '../assets/OurStory.jpg'
import OurProcess from './OurProcess';
import { useNavigate } from 'react-router-dom';

export default function PhilosophyCallout() {
    const navigate  = useNavigate()
  return (
    <><section className="w-full bg-[#1a1814] text-[#1a1814] min-h-[500px] flex flex-col lg:flex-row items-stretch border-t border-white/10">


          <div className="w-full lg:w-1/2 relative overflow-hidden min-h-[350px] lg:min-h-auto bg-zinc-950">
              <img
                  src={OurStory}
                  alt="Low light moody dining table setting with warm candle lights"
                  className="absolute inset-0 w-full h-full object-cover brightness-[0.45] contrast-[1.1]" />

              <div className="absolute inset-0 bg-gradient-to-r from-red-950/10 via-transparent to-[#0A0A09]/40" />
          </div>


          <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 py-16 sm:px-16 md:px-20 lg:px-24 bg-[#1a1814]">
              <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
                  className="space-y-6 max-w-xl"
              >

                  <p className="text-[10px] md:text-xs tracking-[0.25em] text-[#C5A880] uppercase font-sans font-semibold">
                      OUR PHILOSOPHY
                  </p>


                  <h2 className="font-serif text-3xl md:text-4xl text-white font-light leading-[1.25] tracking-wide">
                      Beauty is nothing without livability
                  </h2>


                  <p className="text-xs md:text-sm text-gray-400 font-sans font-light leading-relaxed">
                      A room can be photographed beautifully and still feel wrong to live in. We design for the way people actually use their spaces — the morning routines, the dinner parties, the quiet evenings.
                  </p>


                  <p className="text-xs md:text-sm text-gray-400 font-sans font-light leading-relaxed">
                      Every material we specify, every piece of furniture we select, every light fitting we place — it all serves both the eye and the life being lived inside it.
                  </p>


                  <div className="pt-4">
                      <button onClick={() => navigate('/about-us')} className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-sans font-medium text-[#C5A880] hover:text-white transition-colors duration-300 group border-b border-[#C5A880]/20 pb-1">
                          <span>Our story</span>
                          <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform duration-300" />
                      </button>
                  </div>
              </motion.div>
          </div>

      </section><OurProcess /></>
  );
}
