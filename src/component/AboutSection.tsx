import { motion } from 'framer-motion';
import {  Users, Clock, Star, ArrowRight } from 'lucide-react';
import AboutImage from '../assets/image/portfolio8.jpeg'
import { useNavigate } from 'react-router-dom';
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 1, 0.5, 1] as const,
    },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

export default function AboutSection() {

    const navigate  = useNavigate()


  const features = [
    // {
    //   icon: <Award size={18} className="text-[#E53935]" />,
    //   title: "Award winning craft",
    //   desc: "22 national design awards recognizing our commitment to excellence in every project we deliver."
    // },
    {
      icon: <Users size={18} className="text-[#E53935]" />,
      title: "Client-first approach",
      desc: "We listen before we design. Your lifestyle, habits, and aspirations shape every decision we make."
    },
    {
      icon: <Clock size={18} className="text-[#E53935]" />,
      title: "On time, every time",
      desc: "Rigorous project management means your space is delivered on schedule — without compromising quality."
    },
    {
      icon: <Star size={18} className="text-[#E53935]" />,
      title: "95% client retention",
      desc: "Most of our new projects come from past clients and their referrals. That says everything."
    }
  ];

  return (
    <section id="about" className="w-full bg-[#0A0A09] text-[#D4D4CE] py-24 px-6 md:px-12 lg:px-24 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        
     
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.25, 1, 0.5, 1] }}
          className="relative w-full aspect-[4/5] lg:aspect-[3/4] overflow-hidden bg-zinc-900 group"
        >
          <img 
            src={AboutImage}
            alt="Interior architect workspace with blueprints and material palettes" 
            className="w-full h-full object-cover brightness-[0.85] transition-transform duration-700 group-hover:scale-102"
          />
     
          <div className="absolute bottom-6 right-6 bg-black/75 backdrop-blur-md p-6 border border-white/5 min-w-[140px] text-center">
            <span className="font-serif text-2xl text-[#E53935] font-light block tracking-wide">8+</span>
            <span className="text-[9px] text-gray-400 font-sans tracking-[0.2em] uppercase mt-1 block">Years of practice</span>
          </div>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="space-y-10"
        >
        
          <motion.p variants={fadeInUp} className="text-[10px] md:text-xs tracking-[0.25em] text-[#E53935] uppercase font-sans font-semibold">
            Why Choose Us
          </motion.p>

         
          <motion.h2 variants={fadeInUp} className="font-serif text-3xl md:text-4xl lg:text-5xl text-white font-light leading-[1.15] tracking-wide">
            Design that earns its <br />
            place in your life
          </motion.h2>

          <motion.p variants={fadeInUp} className="text-xs md:text-sm text-gray-400 font-sans font-light leading-relaxed max-w-xl">
            We are not just decorators. We are strategic thinkers, skilled craftspeople, and obsessive problem-solvers who happen to make beautiful rooms.
          </motion.p>

          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10 pt-4">
            {features.map((item, idx) => (
              <motion.div variants={fadeInUp} key={idx} className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0">{item.icon}</div>
                  <h4 className="font-serif text-base text-white font-medium tracking-wide">
                    {item.title}
                  </h4>
                </div>
                <p className="text-[11px] md:text-xs text-gray-400 font-sans font-light leading-relaxed pl-7">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>

        
          <motion.div variants={fadeInUp} className="pt-4">
            <button onClick={() => navigate('./about-us')} className="inline-flex items-center space-x-3 text-xs uppercase tracking-[0.2em] font-sans font-medium text-[#E53935] hover:text-white transition-colors duration-300 group">
              <span>Meet the studio</span>
              <ArrowRight size={14} className="transform group-hover:translate-x-1.5 transition-transform duration-300" />
            </button>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
}
