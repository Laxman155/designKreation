
import { motion } from 'framer-motion';
import { Palette, Layers, Monitor, Lightbulb, ArrowRight } from 'lucide-react';
import SelectedProjects from './SelectedProjects';
import { useNavigate } from 'react-router-dom';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1] } as const
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

export default function Services() {
    const navigate = useNavigate()

  const servicesList = [
    {
      id: "01",
      icon: <Palette size={20} className="text-[#E53935]" />,
      title: "Brand Identity",
      desc: "We craft visual identities that capture the essence of your space — from logo and colour palette to the full brand language."
    },
    {
      id: "02",
      icon: <Layers size={20} className="text-[#E53935]" />,
      title: "Print & Packaging",
      desc: "Tactile, considered print design that extends your brand into the physical world with the same care as your interiors."
    },
    {
      id: "03",
      icon: <Monitor size={20} className="text-[#E53935]" />,
      title: "Digital Design",
      desc: "Websites, presentations, and digital assets that present your space and brand to the world at its very best."
    },
    {
      id: "04",
      icon: <Lightbulb size={20} className="text-[#E53935]" />,
      title: "Brand Strategy",
      desc: "The thinking behind the design — positioning, messaging, and a clear creative direction that guides every decision."
    }
  ];

  return (
    <><section id="services" className="w-full bg-[#0A0A09] text-[#D4D4CE] py-24 px-6 md:px-12 lg:px-24  border-t border-white/10">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20">


              <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={staggerContainer}
                  className="lg:sticky lg:top-32 h-fit space-y-6"
              >

                  <motion.p variants={fadeInUp} className="text-[10px] md:text-xs tracking-[0.25em] text-[#E53935] uppercase font-sans font-semibold">
                      What We Offer
                  </motion.p>


                  <motion.h2 variants={fadeInUp} className="font-serif text-3xl md:text-4xl text-white font-light leading-[1.2] tracking-wide">
                      Every space, every scale
                  </motion.h2>


                  <motion.p variants={fadeInUp} className="text-xs md:text-sm text-gray-400 font-sans font-light leading-relaxed max-w-sm">
                      From a single room to a full building fit-out, we bring the same level of craft and attention to every project we take on.
                  </motion.p>


                  <motion.div variants={fadeInUp} className="pt-2">
                      <button onClick={() =>  navigate('/services-us')} className="inline-flex items-center space-x-3 text-xs uppercase tracking-[0.2em] font-sans font-medium text-[#E53935] hover:text-white transition-colors duration-300 group">
                          <span>All services</span>
                          <ArrowRight size={14} className="transform group-hover:translate-x-1.5 transition-transform duration-300" />
                      </button>
                  </motion.div>
              </motion.div>


              <div className="lg:col-span-2 space-y-10">
                  {servicesList.map((service, index) => (
                      <motion.div
                          key={service.id}
                          initial={{ opacity: 0, x: 40 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, margin: "-50px" }}
                          transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 1, 0.5, 1] }}
                          className="group flex gap-6 p-8 bg-[#131311] hover:bg-[#1A1A17] transition-all duration-500 border border-white/5 items-start cursor-pointer rounded-sm"
                      >

                          <div className="p-3 bg-black/40 border border-white/5 text-[#E53935] group-hover:scale-105 transition-transform duration-300 rounded-sm">
                              {service.icon}
                          </div>


                          <div className="flex-1 space-y-2">

                              <span className="text-[10px] text-gray-600 tracking-widest font-sans block">
                                  {service.id}
                              </span>


                              <h3 className="font-serif text-lg text-white group-hover:text-[#E53935] transition-colors duration-300 tracking-wide">
                                  {service.title}
                              </h3>


                              <p className="text-xs text-gray-400 font-sans font-light leading-relaxed">
                                  {service.desc}
                              </p>
                          </div>
                      </motion.div>
                  ))}
              </div>

          </div>
      </section><SelectedProjects /></>
  );
}
