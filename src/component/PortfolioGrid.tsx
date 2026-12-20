import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Portfolio1 from '../assets/image/ATS dining2.jpg.png'
import Portfolio2 from '../assets/image/ATS living 2.jpg.jpeg'
import Portfolio3 from '../assets/image/bedroom4.jpg.jpeg'
import Portfolio4 from '../assets/image/Cleo dining2.jpg.jpeg'
import Portfolio5 from '../assets/image/cleokidbed.png'
import Portfolio6 from '../assets/image/Cleo kids window side2.jpg.jpeg'
import Portfolio7 from '../assets/image/Cleo Kitche2.png'
import Portfolio8 from '../assets/image/Cleo living 2.png'
import Portfolio9 from '../assets/image/dining1.jpg.jpeg'
import Portfolio10 from '../assets/image/Gulmohar kitchen.jpg.jpeg'
import Portfolio11 from '../assets/image/gulmohar mbr.jpg.jpeg'
import Portfolio12 from '../assets/image/Gulmohar mbr 2.jpg.jpeg'
import Portfolio13 from '../assets/image/gulmohar tv unit.jpg.jpeg'
import Portfolio14 from '../assets/image/Kkitchen cleo 2.png'
import Portfolio15 from '../assets/image/livingroom1.jpg.jpeg'
import Portfolio16 from '../assets/image/PEB building1.png'
import Portfolio17 from '../assets/image/PEB building2.png'
import Portfolio18 from '../assets/image/PEB building3.png'
import Portfolio19 from '../assets/image/PEB building4.png'
import Portfolio20 from '../assets/image/PEB building5.png'
import Portfolio21 from '../assets/image/PEB building6.png'
import Portfolio22 from '../assets/image/HomeInterior1 (1).png'
import Portfolio23 from '../assets/image/HomeInterior1 (2).png'
import Portfolio24 from '../assets/image/HomeInterior1 (3).png'
import Portfolio25 from '../assets/image/HomeInterior1 (4).png'


import { useNavigate } from 'react-router-dom';
import catalogPdf from "../assets/image/Design Kreations Catalogue.pdf";

// Define explicit Types for safety
interface Project {
  id: number;
  // title: string;
  category: 'Projects';
  // location: string;
  size: string;
  // year: string;
  // description: string;
  imageUrl: string;
}

export default function PortfolioGrid() {
  const [activeTab, setActiveTab] = useState<string>('Projects');
  const [showAll, setShowAll] = useState(false);
  const navigate  = useNavigate();

  // Categories parsed from layout tabs
  const tabs = ['Projects'];

  // Project database parsed exactly from layout image elements
  const projectData: Project[] = [
    {
      id: 1,
      // title: "The Oberoi Residence",
      category: "Projects",
      // location: "Uttam Nagar, Dehli",
      size: "4,500 sq ft",
      // year: "2024",
      // description: "A full-frame transformation for a young family — woven materials, bespoke walnut, and a layout that balances open entertaining with private retreat.",
      imageUrl: Portfolio1
    },
    {
      id: 2,
      // title: "The Kapoor Villa",
      category: "Projects",
      // location: "New Dehli",
      size: "6,200 sq ft",
      // year: "2018",
      // description: "A sprawling villa optimized around natural light and seamless outdoor living, with custom partitions and a warm interior material vocabulary.",
      imageUrl:Portfolio2
    },
    {
      id: 3,
      // title: "Saffron Kitchen",
      category: "Projects",
      // location: "City center, Noida",
      size: "3,000 sq ft",
      // year: "2023",
      // description: "A contemporary Indian restaurant where heritage craft meets modern restraint — featuring hand-beaten textures, custom earthy plaster, and a dramatic open kitchen.",
      imageUrl: Portfolio3
    },
    {
      id: 4,
      // title: "Vertex Capital HQ",
      category: "Projects",
      // location: "sector 62, Noida",
      size: "12,000 sq ft",
      // year: "2024",
      // description: "A financial service headquarters designed to project confidence and clarity — dark stone, tactile metal detailing, and custom glass elements that command the room.",
      imageUrl: Portfolio4
    },
    {
      id: 5,
      // title: "The Sharma Kitchen",
      category: "Projects",
      // location: "Sector 12, Noida",
      size: "550 sq ft",
      // year: "2023",
      // description: "A kitchen design that turned a restricted galley into a chef-worthy space — Calacatta marble, integrated appliances, and ingenious structural layout ideas for active family life.",
      imageUrl: Portfolio5
    },
    {
      id: 6,
      // title: "The Mehta Penthouse",
      category: "Projects",
      // location: "Gaziyabad",
      size: "3,800 sq ft",
      // year: "2022",
      // description: "A sky-high penthouse with panoramic city views — the design lets the skyline do the talking while every interior element earns its place cleanly.",
      imageUrl: Portfolio6
    },
    {
      id: 7,
      // title: "Modular Office Facility",
      category: "Projects",
      // location: "Pratap Vihar, Gaziyabad",
      size: "3,800 sq ft",
      // year: "2020",
      // description: "A sky-high penthouse with panoramic city views — the design lets the skyline do the talking while every interior element earns its place cleanly.",
      imageUrl: Portfolio7
    },
    {
      id: 8,
      // title: "DESIGN & ENGINEERING",
      category: "Projects",
      // location: "Pratap Vihar, Gaziyabad",
      size: "3,800 sq ft",
      // year: "2018",
      // description: "A sky-high penthouse with panoramic city views — the design lets the skyline do the talking while every interior element earns its place cleanly.",
      imageUrl: Portfolio8
    },
    {
      id: 9,
      // title: "COMPLETE ENGINEERED STEEL SYSTEMS",
      category: "Projects",
      // location: "Pratap Vihar, Gaziyabad",
      size: "3,800 sq ft",
      // year: "2019",
      // description: "A sky-high penthouse with panoramic city views — the design lets the skyline do the talking while every interior element earns its place cleanly.",
      imageUrl: Portfolio9
    },
    {
      id: 10,
      // title: "DESIGN & ENGINEERING",
      category: "Projects",
      // location: "Indira Gandhi International (IGI) Airport, Delhi",
      size: "8,200 sq ft",
      // year: "2018",
      // description: "A sky-high penthouse with panoramic city views — the design lets the skyline do the talking while every interior element earns its place cleanly.",
      imageUrl: Portfolio10
    },
    {
      id: 11,
      // title: "DESIGN & ENGINEERING",
      category: "Projects",
      // location: "Pratap Vihar, Gaziyabad",
      size: "3,800 sq ft",
      // year: "2022",
      // description: "A sky-high penthouse with panoramic city views — the design lets the skyline do the talking while every interior element earns its place cleanly.",
      imageUrl: Portfolio11
    },
    {
      id: 12,
      // title: "CUSTOM PREFAB SOLUTIONS",
      category: "Projects",
      // location: "Pratap Vihar, Gaziyabad",
      size: "3,800 sq ft",
      // year: "2020",
      // description: "A sky-high penthouse with panoramic city views — the design lets the skyline do the talking while every interior element earns its place cleanly.",
      imageUrl: Portfolio12
    },
    {
      id: 13,
      // title: "Modular Office Facility",
      category: "Projects",
      // location: "Indira Gandhi International (IGI) Airport, Delhi",
      size: "9,800 sq ft",
      // year: "2022",
      // description: "A sky-high penthouse with panoramic city views — the design lets the skyline do the talking while every interior element earns its place cleanly.",
      imageUrl: Portfolio13
    },
    {
      id: 14,
      // title: "COMPLETE ENGINEERED STEEL SYSTEMS",
      category: "Projects",
      // location: "Noida International Airport, Noida",
      size: "8,600 sq ft",
      // year: "2019",
      // description: "A sky-high penthouse with panoramic city views — the design lets the skyline do the talking while every interior element earns its place cleanly.",
      imageUrl: Portfolio14
    },
    {
      id: 15,
      // title: "DESIGN & ENGINEERING",
      category: "Projects",
      // location: "Lodhi Garden, Dehli",
      size: "3,000 sq ft",
      // year: "2020",
      // description: "A sky-high penthouse with panoramic city views — the design lets the skyline do the talking while every interior element earns its place cleanly.",
      imageUrl: Portfolio15
    },
    {
      id: 16,
      // title: "CUSTOM PREFAB SOLUTIONS",
      category: "Projects",
      // location: "Okhla Bird Sanctuary",
      size: "5,500 sq ft",
      // year: "2020",
      // description: "A sky-high penthouse with panoramic city views — the design lets the skyline do the talking while every interior element earns its place cleanly.",
      imageUrl: Portfolio16
    },
    {
      id: 17,
      // title: "The Mehta Penthouse",
      category: "Projects",
      // location: "Khan Market, Delhi",
      size: "3,200 sq ft",
      // year: "2021",
      // description: "A sky-high penthouse with panoramic city views — the design lets the skyline do the talking while every interior element earns its place cleanly.",
      imageUrl: Portfolio17
    },
    {
      id: 18,
      // title: "COMPLETE ENGINEERED STEEL SYSTEMS",
      category: "Projects",
      // location: "Advant Navis Business Park",
      size: "7,200 sq ft",
      // year: "2022",
      // description: "A sky-high penthouse with panoramic city views — the design lets the skyline do the talking while every interior element earns its place cleanly.",
      imageUrl: Portfolio18
    },
    {
      id: 19,
      // title: "Modular Office Facility",
      category: "Projects",
      // location: "Chanakyapuri, Delhi",
      size: "6,800 sq ft",
      // year: "2023",
      // description: "A sky-high penthouse with panoramic city views — the design lets the skyline do the talking while every interior element earns its place cleanly.",
      imageUrl: Portfolio19
    },
    {
      id: 20,
      // title: "CUSTOM PREFAB SOLUTIONS",
      category: "Projects",
      // location: "Khan Market, Delhi",
      size: "4,800 sq ft",
      // year: "2022",
      // description: "A sky-high penthouse with panoramic city views — the design lets the skyline do the talking while every interior element earns its place cleanly.",
      imageUrl: Portfolio20
    },
    {
      id: 21,
      // title: "CUSTOM PREFAB SOLUTIONS",
      category: "Projects",
      // location: "Khan Market, Delhi",
      size: "4,800 sq ft",
      // year: "2024",
      // description: "A sky-high penthouse with panoramic city views — the design lets the skyline do the talking while every interior element earns its place cleanly.",
      imageUrl: Portfolio21
    },
    {
      id: 22,
      // title: "CUSTOM PREFAB SOLUTIONS",
      category: "Projects",
      // location: "Khan Market, Delhi",
      size: "4,800 sq ft",
      // year: "2025",
      // description: "A sky-high penthouse with panoramic city views — the design lets the skyline do the talking while every interior element earns its place cleanly.",
      imageUrl: Portfolio22
    },
    {
      id: 23,
      // title: "CUSTOM PREFAB SOLUTIONS",
      category: "Projects",
      // location: "Khan Market, Delhi",
      size: "4,800 sq ft",
      // year: "2025",
      // description: "A sky-high penthouse with panoramic city views — the design lets the skyline do the talking while every interior element earns its place cleanly.",
      imageUrl: Portfolio23
    },
    {
      id: 24,
      // title: "CUSTOM PREFAB SOLUTIONS",
      category: "Projects",
      // location: "Khan Market, Delhi",
      size: "4,800 sq ft",
      // year: "2024",
      // description: "A sky-high penthouse with panoramic city views — the design lets the skyline do the talking while every interior element earns its place cleanly.",
      imageUrl: Portfolio24
    },
    {
      id: 25,
      // title: "CUSTOM PREFAB SOLUTIONS",
      category: "Projects",
      // location: "Khan Market, Delhi",
      size: "4,800 sq ft",
      // year: "2023",
      // description: "A sky-high penthouse with panoramic city views — the design lets the skyline do the talking while every interior element earns its place cleanly.",
      imageUrl: Portfolio25
    },
  ];

  // Filtering Logic
 const filteredProjects =
  activeTab === "Projects"
    ? projectData
    : projectData.filter((p) => p.category === activeTab);

const displayedProjects = showAll
  ? filteredProjects
  : filteredProjects.slice(0, 6);


  const handleCatalog = () => {
  window.open(catalogPdf, "_blank");

  // const link = document.createElement("a");
  // link.href = catalogPdf;
  // link.download = "Design-Kreations-Catalog.pdf";
  // link.click();
};

  return (
    <div className="bg-[#0B0B0A] text-[#D4D4CE] font-sans antialiased selection:bg-[#E53935] selection:text-black min-h-screen">

      {/* PORTFOLIO INTRO SECTION */}
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-12">
        <p className="text-xs uppercase tracking-widest text-[#E53935] mb-3">Our Work</p>
        <h1 className="font-serif text-4xl md:text-6xl text-white font-light tracking-wide leading-tight max-w-3xl">
          Spaces we have shaped
        </h1>
        <p className="text-sm text-gray-400 mt-4 max-w-lg leading-relaxed">
          Every project here began with a conversation. Browse our portfolio of Projects interiors across Noida.
        </p>
      </section>


      {/* FILTER TABS BUTTON BAR */}
      <div className="max-w-7xl mx-auto px-6 mb-16 border-b border-white/5 pb-4">
        <div className="flex space-x-8 overflow-x-auto scrollbar-none py-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative text-xs uppercase tracking-widest pb-2 transition-colors whitespace-nowrap ${
                activeTab === tab ? 'text-[#E53935] font-medium' : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <motion.div 
                  layoutId="activeIndicator"
                  className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#E53935]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* 2-COLUMN ASYMMETRIC PORTFOLIO GRID */}
      <section className="max-w-7xl mx-auto px-6 pb-32">
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20">
          <AnimatePresence mode="popLayout">
            {displayedProjects.map((project, index) => {
              // Alternating height offsets matching the layout image
              const isEven = index % 2 === 1;
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.6, ease: [0.215, 0.61, 0.355, 1] }}
                  className={`flex flex-col group cursor-pointer ${isEven ? 'md:translate-y-12' : ''}`}
                >
                  {/* Photo Container */}
                  <div className="overflow-hidden aspect-[4/3] bg-zinc-900 relative">
                    <img 
                      src={project.imageUrl} 
                      // alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 brightness-[0.9] group-hover:brightness-100"
                    />
                    <div className="absolute top-4 right-4 bg-black/60 p-2.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm border border-white/10">
                      <ArrowUpRight size={16} className="text-[#E53935]" />
                    </div>
                  </div>

                  {/* Title Block & Meta Specs */}
                  <div className="mt-6 flex justify-between items-start border-b border-white/5 pb-3">
                    <div>
                      {/* <h3 className="font-serif text-xl text-white font-medium group-hover:text-[#E53935] transition-colors">
                        {project.title}
                      </h3> */}
                      {/* <p className="text-[11px] text-gray-500 uppercase tracking-widest mt-1">
                        {project.location} <span className="mx-2">•</span> {project.size}
                      </p> */}
                    </div>
                    {/* <span className="font-serif text-sm text-gray-600 tracking-wider">
                      {project.year}
                    </span> */}
                  </div>

                  {/* Context Description Block */}
                  {/* <p className="text-xs text-gray-400 mt-3 leading-relaxed font-light">
                    {project.description}
                  </p> */}
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </section>

      <div className="flex justify-center gap-5 mt-15 mb-10">

  <button
    onClick={() => setShowAll(!showAll)}
    className="px-8 py-4 bg-[#E53935] text-white uppercase tracking-[0.2em] text-xs font-semibold rounded-lg hover:bg-white hover:text-black transition-all duration-300"
  >
    {showAll ? "Show Less" : "Show More"}
  </button>

  <button
    onClick={handleCatalog}
    className="px-8 py-4 border border-[#E53935] text-[#E53935] uppercase tracking-[0.2em] text-xs font-semibold rounded-lg hover:bg-[#E53935] hover:text-white transition-all duration-300"
  >
    View Catalogue
  </button>

</div>

      {/* FOOTER CALL-TO-ACTION PROMPT SECTION */}
      <section className="bg-[#080807] border-t border-white/5 py-28 px-6 text-center">
        <div className="max-w-xl mx-auto space-y-6">
          <p className="text-[11px] uppercase tracking-widest text-[#E53935]">Start Your Project</p>
          <h2 className="font-serif text-3xl md:text-4xl text-white font-light leading-snug">
            Ready to add your space to <br className="hidden sm:inline" /> this list?
          </h2>
          <p className="text-xs text-gray-500 leading-relaxed max-w-sm mx-auto">
            Tell us about your project and we will get back to you within one business day.
          </p>
          <div className="pt-4">
            <button onClick={() => navigate('/contact')} className="bg-[#E53935] text-black text-xs font-medium uppercase tracking-widest px-8 py-4 hover:bg-white hover:text-black transition-all shadow-2xl inline-flex items-center space-x-2">
              <span>Book a Consultation</span>
              <span>→</span>
            </button>
          </div>
        </div>
      </section>

      {/* COMPACT MINIMALIST FOOTER NOTATION */}
      <footer className="max-w-7xl mx-auto px-6 py-8 flex flex-col sm:flex-row justify-between items-center text-[15px] text-gray-600 tracking-wider border-t border-white/10">
        <div>&copy; {new Date().getFullYear()} Design Creations. All rights reserved.</div>
        <div className="flex space-x-6 mt-4 sm:mt-0 uppercase">
          <a href="#" className="hover:text-gray-400 transition-colors">Privacy</a>
          <a href="#" className="hover:text-gray-400 transition-colors">Terms</a>
        </div>
      </footer>

    </div>
  );
}
