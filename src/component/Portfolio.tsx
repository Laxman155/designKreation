import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Portfolio() {
  const projects = [
    { title: "The Amber Minimalist Penthouse", location: "Milan, Italy", img: "https://unsplash.com", colSpan: "md:col-span-7", pt: "" },
    { title: "Symmetry & Slate Dining", location: "Kyoto, Japan", img: "https://unsplash.com", colSpan: "md:col-span-5", pt: "md:pt-16" },
    { title: "Monolithic Raw Lounge", location: "Paris, France", img: "https://unsplash.com", colSpan: "md:col-span-5", pt: "" },
    { title: "Brutalist Light-Well Pavilion", location: "Malibu, USA", img: "https://unsplash.com", colSpan: "md:col-span-7", pt: "" }
  ];

  return (
    <section id="projects" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-16">
        <div>
          <p className="text-xs uppercase tracking-widest text-[#C5A880]">Portfolio</p>
          <h2 className="font-serif text-4xl text-white font-light mt-2">Selected projects</h2>
        </div>
        <button className="flex items-center space-x-2 text-xs uppercase tracking-widest text-[#C5A880] hover:text-white transition-colors group">
          <span>View All Works</span>
          <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {projects.map((project, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className={`${project.colSpan} ${project.pt} group cursor-pointer`}
          >
            <div className="overflow-hidden aspect-video relative bg-zinc-800">
              <img src={project.img} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-95" />
            </div>
            <h4 className="font-serif text-xl text-white mt-4">{project.title}</h4>
            <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider">{project.location}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
