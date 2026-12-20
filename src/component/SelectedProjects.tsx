import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Residential1 from '../assets/image/ATS living 2.jpg.jpeg'
import Residential2 from '../assets/image/Cleo living 2.png'
import Residential3 from '../assets/image/Gulmohar kitchen.jpg.jpeg'
import Residential4 from '../assets/image/PEB building1.png'
// import PhilosophyCallout from './PhilosophyCallout';

export default function SelectedProjects() {
  return (
    <><section id="portfolio" className="w-full bg-[#1a1814] text-[#D4D4CE] py-24 px-6 md:px-12 lg:px-24 border-t border-white/10">
          <div className="max-w-7xl mx-auto">

              {/* TOP BAR */}
              <div className="flex justify-between items-end mb-16">
                  <div>
                      <p className="text-[10px] md:text-xs tracking-[0.25em] text-[#E53935] uppercase font-sans font-semibold mb-2">
                          OUR WORK
                      </p>
                      <h2 className="font-serif text-3xl md:text-4xl text-white font-light tracking-wide">
                          Selected projects
                      </h2>
                  </div>
                  <Link
                      to="/portfolio"
                      className="inline-flex items-center space-x-2 text-[10px] md:text-xs uppercase tracking-[0.2em] font-sans font-medium text-[#E53935] hover:text-white transition-colors duration-300 group border-b border-[#E53935]/30 pb-1"
                  >
                      <span>Full portfolio</span>
                      <span className="transform group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform duration-300">→</span>
                  </Link>
              </div>


              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">

                  <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8 }}
                      className="md:col-span-7 h-[500px] md:h-auto min-h-[450px] group flex flex-col justify-end relative overflow-hidden bg-zinc-900 cursor-pointer rounded-sm"
                  >
                      <img
                          src={Residential1}
                        //   alt="The Oberoi Residence"
                          className="absolute inset-0 w-full h-full object-cover brightness-[0.75] group-hover:scale-103 transition-all duration-700 ease-out" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                      <div className="relative z-10 p-6 md:p-8">
                          {/* <p className="text-[9px] text-[#E53935] tracking-[0.25em] font-sans font-semibold uppercase mb-1">RESIDENTIAL</p>
                          <h3 className="font-serif text-lg md:text-xl text-white font-light group-hover:text-[#E53935] transition-colors">The Oberoi Residence</h3>
                          <p className="text-[10px] text-gray-400 font-sans tracking-wide mt-1">Uttam Nagar, Dehli</p> */}
                      </div>
                  </motion.div>

                  <div className="md:col-span-5 flex flex-col justify-between gap-8">

                      <motion.div
                          initial={{ opacity: 0, y: 30 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: 0.1 }}
                          className="h-[236px] group flex flex-col justify-end relative overflow-hidden bg-zinc-900 cursor-pointer rounded-sm"
                      >
                          <img
                              src={Residential2}
                            //   alt="Saffron Kitchen"
                              className="absolute inset-0 w-full h-full object-cover brightness-[0.75] group-hover:scale-103 transition-all duration-700 ease-out" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                          <div className="relative z-10 p-6">
                              {/* <p className="text-[9px] text-[#E53935] tracking-[0.25em] font-sans font-semibold uppercase mb-1">HOSPITALITY</p>
                              <h3 className="font-serif text-lg text-white font-light group-hover:text-[#E53935] transition-colors">Saffron Kitchen</h3>
                              <p className="text-[10px] text-gray-400 font-sans tracking-wide mt-1">Sector 62, Noida</p> */}
                          </div>
                      </motion.div>

                      <motion.div
                          initial={{ opacity: 0, y: 30 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: 0.15 }}
                          className="h-[236px] group flex flex-col justify-end relative overflow-hidden bg-zinc-900 cursor-pointer rounded-sm"
                      >

                          <img
                              src={Residential3}
                            //   alt="Vertex Capital HQ"
                              className="absolute inset-0 w-full h-full object-cover brightness-[0.75] group-hover:scale-103 transition-all duration-700 ease-out" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                          <div className="relative z-10 p-6">
                              {/* <p className="text-[9px] text-[#E53935] tracking-[0.25em] font-sans font-semibold uppercase mb-1">COMMERCIAL</p>
                              <h3 className="font-serif text-lg text-white font-light group-hover:text-[#E53935] transition-colors">Vertex Capital HQ</h3>
                              <p className="text-[10px] text-gray-400 font-sans tracking-wide mt-1">sector 12, Noida</p> */}
                          </div>
                      </motion.div>

                  </div>

                  <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className="md:col-span-12 h-[350px] md:h-[480px] mt-4 group flex flex-col justify-end relative overflow-hidden bg-zinc-900 cursor-pointer rounded-sm"
                  >
                      <img
                          src={Residential4}
                        //   alt="The Kapoor Villa"
                          className="absolute inset-0 w-full h-full object-cover brightness-[0.75] group-hover:scale-103 transition-all duration-700 ease-out" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                      <div className="relative z-10 p-6 md:p-8">
                          {/* <p className="text-[9px] text-[#E53935] tracking-[0.25em] font-sans font-semibold uppercase mb-1">RESIDENTIAL</p>
                          <h3 className="font-serif text-lg md:text-xl text-white font-light group-hover:text-[#E53935] transition-colors">The Kapoor Villa</h3>
                          <p className="text-[10px] text-gray-400 font-sans tracking-wide mt-1">Pratap Vihar, Ghaziyabad</p> */}
                      </div>
                  </motion.div>

              </div>

          </div>
      </section>
      {/* <PhilosophyCallout /> */}
      </>
  );
}
