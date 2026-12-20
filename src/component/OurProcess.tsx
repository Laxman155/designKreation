import { motion } from 'framer-motion';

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

export default function OurProcess() {
  const processSteps = [
  {
    number: "01",
    title: "Requirement Discussion",
    desc: "Understanding your project goals, budget, timeline, and functional requirements before planning begins."
  },
  {
    number: "02",
    title: "Design & Planning",
    desc: "Concept development, space planning, layouts, and detailed engineering to create the perfect solution."
  },
  {
    number: "03",
    title: "Quotation",
    desc: "Transparent pricing with a detailed scope of work so every cost is clear before execution."
  },
  {
    number: "04",
    title: "Execution",
    desc: "Professional project management with skilled workmanship to ensure smooth and timely construction."
  },
  {
    number: "05",
    title: "Quality Inspection",
    desc: "Comprehensive quality checks at every stage to ensure the project meets our highest standards."
  },
  {
    number: "06",
    title: "Project Handover",
    desc: "On-time delivery with final documentation, walkthrough, and complete client satisfaction."
  }
];

  return (
    <section className="w-full bg-[#0A0A09] text-[#D4D4CE] py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        
        {/* CENTER TOP HEADING BLOCK */}
        <div className="text-center mb-20">
          <p className="text-[10px] md:text-xs tracking-[0.25em] text-[#C5A880] uppercase font-sans font-semibold mb-2">
            HOW WE WORK
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-white font-light tracking-wide">
            Our process
          </h2>
        </div>

        {/* 4-COLUMN PROCESS GRID WITH FINE VERTICAL BORDERS */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          // className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-16 lg:gap-y-0"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
        >
          {processSteps.map((step) => (
            <motion.div 
              key={step.number}
              variants={fadeInUp}
              // className="px-6 lg:px-8 flex flex-col items-start border-r-0 lg:border-r last:border-r-0 border-white/5 space-y-4"
              className="px-8 py-12 border border-white/5 -mt-px -ml-px flex flex-col items-start space-y-4"
            >
           
              <span className="font-serif text-4xl text-white/10 font-bold block tracking-wider select-none">
                {step.number}
              </span>
              
          
              <h3 className="font-serif text-lg text-white font-light tracking-wide pt-1">
                {step.title}
              </h3>
              
        
              <p className="text-xs text-gray-400 font-sans font-light leading-relaxed max-w-xs">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
