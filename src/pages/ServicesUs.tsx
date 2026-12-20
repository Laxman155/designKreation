import { motion } from 'framer-motion';
import { 
  Home, 
  Briefcase, 
  Coffee, 
  Maximize, 
  ClipboardList, 
  Sparkles, 
} from 'lucide-react';
import Services from '../assets/service1.jpg'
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
    transition: { staggerChildren: 0.12 } as const
  }
};

export default function ServicesUs() {
  const navigate  = useNavigate()
  
  // 1. Matched Data Matrix for the 6 Service Cards
  const services = [
    {
      icon: <Home size={20} className="text-[#E53935]" />,
      title: "Residential Design",
      subtitle: "Homes crafted for life",
      desc: "Whether you are furnishing a new apartment or transforming a family home, we design every room with the same care — balancing beauty, practicality, and the way you actually live.",
      bullets: ["Full home and single room projects", "Custom joinery and space planning", "Material and finish specification", "Lighting design and placement", "Turnkey furniture procurement"]
    },
    {
      icon: <Briefcase size={20} className="text-[#E53935]" />,
      title: "Commercial Interiors",
      subtitle: "Workspaces crafted for growth",
      desc: "We design offices, retail environments, and showroom spaces that reflect your brand identity, support your team, and make a lasting first impression on every visitor.",
      bullets: ["Office and workplace strategy", "Retail and showroom design", "Reception and lobby layout", "Bespoke commercial furniture", "Full contract detailing"]
    },
    {
      icon: <Coffee size={20} className="text-[#E53935]" />,
      title: "Hospitality Design",
      subtitle: "Experiences crafted with intent",
      desc: "Dining rooms, lobbies, and wellness spaces require design that creates atmosphere and drives operational flow. We understand the commercial realities as well as the aesthetics.",
      bullets: ["Restaurant and bar layouts", "Hotel rooms and public areas", "Cafe and boutique retail interiors", "Durable materials and finishes", "Bespoke ambient lighting packages"]
    },
    {
      icon: <Maximize size={20} className="text-[#E53935]" />,
      title: "Space Planning",
      subtitle: "Blueprints for efficiency",
      desc: "Good design starts with a good layout. We analyze your space, understand how you use it, and build blueprints that maximize flow, light, and function before any choices are made.",
      bullets: ["Measured surveys and analysis", "Multiple layout options explored", "Traffic flow optimization", "Furniture configuration Blueprints", "Structural alteration advice"]
    },
    {
      icon: <ClipboardList size={20} className="text-[#E53935]" />,
      title: "Concept & Mood Boarding",
      subtitle: "The vision before the build",
      desc: "Not ready for a full project? We offer standalone conceptual design — Mood boards, material palettes, and spatial ideas that give you a clear direction to execute on your own.",
      bullets: ["Digital mood boards and concepts", "Physical material swatch boxes", "Furniture layout schematics", "Colour palette directories", "Sourcing guides for furnishings"]
    },
    {
      icon: <Sparkles size={20} className="text-[#E53935]" />,
      title: "Renovation Styling",
      subtitle: "Refresh without the remodeling",
      desc: "Sometimes a space just needs a new perspective. We work with your existing architecture and furniture to realign materials and refresh layout details down to the last architectural accent.",
      bullets: ["Curation and artwork sourcing", "Soft furnishing upgrades", "Paint and wallcovering curation", "Lighting alterations", "Styling and dressing on site"]
    }
  ];

  // 2. Matched Data Matrix for the 6 Process Steps
  const processSteps = [
    { num: "01", title: "Initial consultation", desc: "A complimentary 45-minute call or meeting to understand your project scope, budget, and timeline before we write the brief." },
    { num: "02", title: "Proposal & agreement", desc: "A clear cost breakdown covering phases, timelines, deliverables, and fees. No surprises down the road." },
    { num: "03", title: "Concept development", desc: "Mood boards, space plans, and spatial layouts presented to you for initial review, feedback, and directional adjustment." },
    { num: "04", title: "Design development", desc: "Detailed drawings, 3D renders, and construction documents — everything the build team needs to calculate accurate quotes." },
    { num: "05", title: "Procurement", desc: "We manage ordering, tracking, and delivery logistics for all specified furniture, fixtures, and trade items." },
    { num: "06", title: "Installation & handover", desc: "On-site setup coordination, final trade snagging, and architectural styling touches before revealing your finished home ecosystem." }
  ];

  return (
    <div className="bg-[#0A0A09] text-[#D4D4CE] font-sans antialiased selection:bg-[#E53935] selection:text-black">
               {/* SECTION I: TOP CAPABILITIES MATRIX HEADER WITH BACKGROUND IMAGE */}
      <section className="relative w-full py-28 px-6 md:px-12 lg:px-24 border-b border-white/10 overflow-hidden flex flex-col justify-center min-h-[400px]">
        
        <div className="absolute inset-0 z-0">
          <img 
            src={Services} 
            alt="Interior design studio consultation meeting" 
            className="w-full h-full object-cover brightness-[0.35] contrast-[1.05] object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent" />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        <div className="relative z-10 max-w-xl md:max-w-2xl text-left space-y-4">
          <p className="text-[10px] md:text-xs tracking-[0.25em] text-[#E53935] uppercase font-sans font-semibold">
            WHAT WE OFFER
          </p>
          
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white font-light leading-[1.2] tracking-wide max-w-lg">
            Design services for every space
          </h1>
          
          <p className="text-xs md:text-sm text-gray-300 font-sans font-light leading-relaxed max-w-md">
            From a single room to a full building fit-out, we bring the same level of craft and attention to every project. Here is how we can help.
          </p>
        </div>

      </section>

      
      {/* SECTION I: TOP CAPABILITIES MATRIX HEADER */}
      <section className="relative w-full pt-32 pb-24 px-6 md:px-12 lg:px-24 border-b border-white/5">
        <div className="max-w-7xl mx-auto">
          
          {/* 3x2 Grid Column for Services on Right Side */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
           className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {services.map((item, idx) => (
              <motion.div 
                key={idx}
                variants={fadeInUp}
                className="bg-[#121210] border border-white/5 p-8 flex flex-col space-y-5 rounded-sm hover:border-[#E53935]/20 transition-all duration-500"
              >
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-black/40 border border-white/5 rounded-sm flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-serif text-lg text-white font-light tracking-wide">{item.title}</h3>
                    <p className="text-[10px] text-gray-500 font-sans tracking-wide mt-0.5">{item.subtitle}</p>
                  </div>
                </div>

                <p className="text-xs text-gray-400 leading-relaxed font-light font-sans">
                  {item.desc}
                </p>

                {/* Sub-Bullet Points List */}
                <ul className="space-y-2 pt-2 border-t border-white/5">
                  {item.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="text-[11px] text-gray-400 flex items-start space-x-2 font-sans font-light">
                      <span className="text-[#E53935] mt-1 text-[8px]">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* SECTION II: PROGRESSIVE WORKING TIMELINE PROCESS */}
      <section className="w-full py-28 px-6 md:px-12 lg:px-24 bg-[#0A0A09]">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center mb-20 space-y-2">
            <p className="text-[10px] md:text-xs tracking-[0.25em] text-[#E53935] uppercase font-semibold">
              How It Works
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-white font-light tracking-wide">
              From first call to final finish
            </h2>
          </div>

          {/* 3-Column Structured Layout Grid */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {processSteps.map((step, idx) => (
              <motion.div 
                key={idx}
                variants={fadeInUp}
                className="bg-[#121210] border border-white/5 p-8 flex flex-col space-y-4 rounded-sm hover:bg-[#161614] transition-all duration-300"
              >
                <span className="font-serif text-3xl text-white/10 font-bold block tracking-wider">
                  {step.num}
                </span>
                <h4 className="font-serif text-base text-white font-medium tracking-wide">
                  {step.title}
                </h4>
                <p className="text-xs text-gray-400 font-sans font-light leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* SECTION III: SYSTEM ACTION ACCENT STRIP BAR */}
      <section className="w-full bg-[#11110F] border-t border-b border-white/5 py-12 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
          <div>
            <p className="text-[9px] tracking-[0.25em] text-[#E53935] uppercase font-semibold mb-1">
              SEE IT IN ACTION
            </p>
            <h3 className="font-serif text-xl text-white font-light">
              Browse our completed projects
            </h3>
          </div>
          <button onClick={() => navigate('/portfolio')} className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-sans font-medium text-[#E53935] hover:text-white transition-colors duration-300 group border-b border-[#E53935]/20 pb-1 cursor-pointer">
            <span>View Portfolio</span>
            <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
          </button>
        </div>
      </section>

      {/* SECTION IV: CENTER CALL-TO-ACTION BLOCK */}
      <section className="w-full py-32 px-6 text-center bg-[#0A0A09] relative overflow-hidden">
        {/* Subtle Ambient Radial Highlight Pattern */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#E53935]/3 rounded-full blur-[100px] pointer-events-none z-0" />
        
        <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center space-y-6">
          <p className="text-[10px] md:text-xs tracking-[0.25em] text-[#E53935] uppercase font-semibold">
            LET'S TALK
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-light leading-[1.25] tracking-wide">
            Not sure which service you need?
          </h2>
          <p className="text-xs md:text-sm text-gray-400 font-sans font-light leading-relaxed max-w-md">
            Tell us about your space and we will recommend the right approach. Initial consultations are always complimentary.
          </p>
          <div className="pt-4">
            <button onClick={() => navigate('/contact')} className="bg-[#E53935] hover:bg-white text-black font-sans font-medium text-xs uppercase tracking-[0.22em] px-8 py-4 transition-all duration-300 rounded-sm shadow-2xl cursor-pointer">
              Book a Free Consultation
            </button>
          </div>
        </div>
      </section>

      {/* SECTION V: COMPACT BOUNDARY NOTATION FOOTER */}
      <footer className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-8 flex flex-col sm:flex-row justify-between items-center text-[15px] text-gray-600 tracking-wider border-t border-white/5 gap-4 font-sans font-light bg-[#0A0A09]">
        <div>&copy; {new Date().getFullYear()} Design Kreations. All rights reserved.</div>
        <div className="flex space-x-6 uppercase">
          <a href="#" className="hover:text-white transition-colors duration-300">Privacy</a>
          <a href="#" className="hover:text-white transition-colors duration-300">Terms</a>
        </div>
      </footer>

    </div>
  );
}
