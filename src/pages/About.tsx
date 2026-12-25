
import { motion } from 'framer-motion';
import { 
  Palette, 
  Layers, 
  Monitor, 
  Lightbulb, 
  Award, 
  Compass, 
  ShieldCheck 
} from 'lucide-react';
import AbountUs from '../assets/image/capability1.jpeg'
import { useNavigate } from 'react-router-dom';
import kartikeya from '../assets/image/kartikeya.png'
import sunil from '../assets/image/sunil.jpeg'
import Nuzhat from '../assets/image/Nuzhat1.png'

const fadeInUp = {
  hidden: { opacity: 0, y: 35 },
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
    transition: { staggerChildren: 0.12 }
  }
};

export default function AboutUs() {
  const navigate = useNavigate();
  
  // 1. Matched Capabilities Badges (Right side of Our Story)
  const capabilitiesBadges = [
    { icon: <Palette size={16} />, label: "Brand Identity" },
    { icon: <Layers size={16} />, label: "Print & Packaging" },
    { icon: <Monitor size={16} />, label: "Digital Design" },
    { icon: <Lightbulb size={16} />, label: "Brand Strategy" }
  ];

  // 2. Matched Core Values Data Matrix
  const values = [
    {
      icon: <Award size={18} className="text-[#E53935]" />,
      title: "Craft-first design",
      desc: "Every pixel, every typeface choice, every colour decision is deliberate. We treat design as philosophy, not decoration."
    },
    {
      icon: <Compass size={18} className="text-[#E53935]" />,
      title: "Strategy-led creativity",
      desc: "Beautiful work that does not perform is useless. We root every creative decision in your business goals and audience."
    },
    {
      icon: <ShieldCheck size={18} className="text-[#E53935]" />,
      title: "End-to-end thinking",
      desc: "From initial concept to final production file, we own the entire process so nothing gets lost in translation."
    }
  ];

  // 3. Matched Team Profiles Database
  const team = [
    {
      // name: "Neha Kapoor",
      name: "Mr. Sunil Jain",
      role: "Founder & Creative Director",
      // number: "9810109173",
      desc: "Mr. Sunil Jain, B.Tech. (Mechanical), brings 40 years of extensive experience in the Pre-Engineered Building (PEB) sector, with deep expertise in engineering, fabrication, project execution, erection, quality control, and site management.",
      imgUrl: sunil
    },
    {
      name: "Ms. Nuzhat Warsa",
      role: "Founder & Creative Director",
      // number : "9910934620",
      desc: "Nuzhat Warsa is an experienced Interior Designer bringing over 10 years of experience in interior design, space planning, project coordination, and turnkey execution. She specializes in creating functional, aesthetically balanced spaces for residential, commercial, office, and institutional projects.",
      imgUrl: Nuzhat
    },
    {
      // name: "Arjun Mehta",
      name: "Mr. Kartikeya Chahar",
      role: "Founder & Creative Director",
      // number : "8999214365",
      desc: "Kartikeya Chahar is a Project Manager at Design Kreations with over 4 years of experience in project planning, coordination, site execution, and management of PEB and construction projects.",
      imgUrl: kartikeya
    },
    
  ];

  return (
    <div className="bg-[#0A0A09] text-[#D4D4CE] font-sans antialiased selection:bg-[#E53935] selection:text-black">

      {/* SECTION I: SEPIA HERO BANNER WITH INTEGRATED STATS BAR */}
      <section className="relative w-full overflow-hidden flex flex-col pt-36 pb-16 px-6 md:px-12 lg:px-24">
        {/* Background Blur Workspace Asset with Elegant Warm/Sepia Visual Layer */}
        <div className="absolute inset-0 z-0">
          <img 
            src={AbountUs}
            alt="Studio Design Workspace Boardroom" 
            className="w-full h-full object-cover brightness-[0.4] contrast-[0.95]"
          />
          {/* Sepia tone color matrix mapping filter overlay */}
          <div className="absolute inset-0 bg-[#E53935]/15 mix-blend-color-burn" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A09] via-transparent to-black/30" />
        </div>

        {/* Centered Hero Content */}
        <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6 my-auto pb-16">
          <span className="text-[10px] md:text-xs tracking-[0.25em] text-[#E53935] uppercase font-semibold">
            Est. 2018 • Noida, India
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white font-light leading-[1.15] tracking-wide">
            We design brands that mean something
          </h1>
          <p className="text-xs md:text-sm text-gray-300 font-sans font-light leading-relaxed max-w-2xl mx-auto">
            Design Kreations is a full-service creative studio specializing in brand identity, print, and digital design. We partner with founders, businesses, and organizations who believe that great design is a competitive advantage.
          </p>
        </div>

        {/* 4-Column Row Clean Stats Block */}
        <div className="relative z-10 max-w-5xl w-full mx-auto grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-4 border-t border-white/10 pt-10 mt-auto text-center">
          {[
            { value: "8+", label: "Years in business" },
            { value: "250+", label: "Projects delivered" },
            { value: "50+", label: "Happy clients" },
            { value: "5", label: "Industry awards" }
          ].map((stat, sIdx) => (
            <div key={sIdx} className="space-y-1">
              <h3 className="font-serif text-2xl md:text-3xl text-white font-light tracking-wide">{stat.value}</h3>
              <p className="text-[9px] md:text-[10px] uppercase tracking-[0.18em] text-gray-500 font-medium font-sans">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION II: ASYMMETRIC OUR STORY SECTION */}
      <section className="w-full py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        
        {/* Left Side Philosophy Copy */}
        <div className="lg:col-span-7 space-y-6">
          <p className="text-[10px] md:text-xs tracking-[0.25em] text-[#E53935] uppercase font-semibold">
            Our Story
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-white font-light tracking-wide leading-[1.2]">
            Creating Functional Spaces. Building Strong Structures.
          </h2>
          <div className="text-xs md:text-sm text-gray-400 font-sans font-light space-y-4 leading-relaxed">
            <p>
              With years of experience in interior design and construction, Design Kreations provides comprehensive solutions for residential, commercial, industrial, and institutional projects.
            </p>
            <p>
              Our expertise combines creative interior design with advanced Pre-Engineered Building (PEB) technology to deliver projects that are aesthetically appealing, structurally sound, and completed on time.
            </p>
            <p>
             Whether you are planning a dream home, corporate office, warehouse, factory, showroom, or commercial complex, our experienced team manages every stage—from concept and design to execution and handover.
            </p>
          </div>
          {/* <div className="pt-4 flex items-center space-x-3 text-[10px] md:text-xs uppercase tracking-wider text-gray-500 font-sans border-t border-white/5">
            <Award size={14} className="text-[#E53935]" />
            <span>Recognised by the Design Council of India and featured in Communication Arts.</span>
          </div> */}
        </div>

        {/* Right Side 2x2 Capabilities Badge Grid Box */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-4 lg:pt-12 w-full">
          {capabilitiesBadges.map((badge, bIdx) => (
            <div 
              key={bIdx}
              className="bg-[#121210] border border-white/5 p-8 flex flex-col items-center justify-center text-center space-y-3 aspect-square rounded-sm hover:border-[#E53935]/20 transition-all duration-300"
            >
              <div className="p-3 bg-black/40 border border-white/5 text-[#E53935] rounded-sm">
                {badge.icon}
              </div>
              <span className="text-[11px] md:text-xs font-serif text-white tracking-wide font-light">
                {badge.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION III: CORE VALUES GRID */}
      <section className="w-full py-24 px-6 md:px-12 lg:px-24 bg-[#11110F] border-t border-b border-white/5">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center mb-16 space-y-2">
            <p className="text-[10px] md:text-xs tracking-[0.25em] text-[#E53935] uppercase font-semibold">
              What Drives Us
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-white font-light tracking-wide">
              Our values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v, idx) => (
              <div 
                key={idx} 
                className="bg-[#0A0A09] border border-white/5 p-8 space-y-4 rounded-sm"
              >
                <div className="flex items-center space-x-3">
                  {v.icon}
                  <h4 className="font-serif text-base text-white font-medium tracking-wide">
                    {v.title}
                  </h4>
                </div>
                <p className="text-xs text-gray-400 font-sans font-light leading-relaxed pl-7">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION IV: MEET THE TEAM ARCHITECTURE */}
      <section className="w-full py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
        <div className="text-center mb-20 space-y-2">
          <p className="text-[10px] md:text-xs tracking-[0.25em] text-[#E53935] uppercase font-semibold">
            The People Behind The Work
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-white font-light tracking-wide">
            Meet the team
          </h2>
        </div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-12"
        >
          {team.map((member, mIdx) => (
            <motion.div 
              key={mIdx}
              variants={fadeInUp}
              className="flex flex-col items-center text-center space-y-4 group"
            >
              {/* Circular Fine Framed Avatar Container */}
              <div className="w-28 h-28 rounded-full p-1 border border-white/10 group-hover:border-[#E53935]/40 transition-colors duration-500 overflow-hidden bg-zinc-900">
                <img 
                  src={member.imgUrl} 
                  alt={member.name} 
                  className="w-full h-full object-cover rounded-full filter grayscale group-hover:grayscale-0 transition-all duration-700 ease-out"
                />
              </div>
              <div className="space-y-1">
                <h4 className="font-serif text-lg text-white font-light tracking-wide">{member.name}</h4>
                <p className="text-[10px] text-[#E53935] uppercase tracking-[0.2em] font-sans font-medium">{member.role}</p>
                {/* <p className="text-[10px] text-[#C5A880] uppercase tracking-[0.2em] font-sans font-medium">{`Mobile : ${member.number}`}</p> */}
              </div>
              <p className="text-xs text-gray-400 font-sans font-light leading-relaxed max-w-xs">
                {member.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* SECTION V: SIGNATURE SOLID BEIGE CALL-TO-ACTION FRAME */}
      <section className="w-full bg-[#E53935] text-black py-24 px-6 text-center relative overflow-hidden flex flex-col items-center justify-center">
        <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center space-y-6">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light tracking-wide text-zinc-900">
            Ready to start a project?
          </h2>
          <p className="text-xs md:text-sm font-sans font-normal leading-relaxed text-zinc-800 max-w-md mx-auto">
            Tell us what you are working on and we will get back to you within one business day.
          </p>
          <div className="pt-2">
            <button onClick={() =>  navigate("/contact")} className="bg-zinc-900 hover:bg-white text-white hover:text-black font-sans font-medium text-xs uppercase tracking-[0.22em] px-8 py-4 transition-all duration-300 rounded-sm shadow-2xl cursor-pointer">
              Get in touch
            </button>
          </div>
        </div>
      </section>

      {/* SECTION VI: BOUNDARY NOTATION MINIMALIST FOOTER REPLICA */}
      <footer className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-8 flex flex-col sm:flex-row justify-between items-center text-[15px] text-gray-600 tracking-wider border-t border-white/5 gap-4 font-sans font-light bg-[#0A0A09]">
        <div>&copy; {new Date().getFullYear()} Design Kreations. All rights reserved.</div>
        <div className="flex space-x-6 uppercase">
          <a href="#" className="hover:text-gray-400 transition-colors duration-300">Privacy</a>
          <a href="#" className="hover:text-gray-400 transition-colors duration-300">Terms</a>
        </div>
      </footer>

    </div>
  );
}
