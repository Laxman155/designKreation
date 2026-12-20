// import { motion } from 'framer-motion';
// // import heroImage from '../assets/Hero1.jpg'
// import heroImage from '../assets/image/hero.jpeg'
// import StatsSection from './StatsSection';
// import { useNavigate } from 'react-router-dom';

// const fadeInUp = {
//   hidden: { opacity: 0, y: 30 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: {
//       duration: 0.8,
//       ease: [0.25, 1, 0.5, 1] as const,
//     },
//   },
// };

// const staggerContainer = {
//   hidden: { opacity: 0 },
//   visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
// };

// export default function Hero() {
//   const navigate  =  useNavigate();

//   return (
//     <><section className="relative min-h-screen w-full overflow-hidden flex flex-col justify-between px-6 py-12 md:px-16 lg:px-24">

//       <div className="absolute inset-0 z-0">
//         <img
//           src={heroImage}
//           alt="Luxury Resort Interior Open View"
//           className="w-full h-full object-cover brightness-[0.95]" />

//         <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-transparent" />
//         <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
//       </div>


//       <div className="relative z-10 max-w-xl md:max-w-2xl mt-auto pt-32 pb-8">
//         <motion.div
//           initial="hidden"
//           animate="visible"
//           variants={staggerContainer}
//           className="space-y-6"
//         >

//           <motion.p
//             variants={fadeInUp}
//             className="text-[10px] md:text-xs tracking-[0.25em] text-white/80 uppercase font-sans font-medium"
//           >
//             Interior Design Studio • Noida
//           </motion.p>

//           <motion.h1
//             variants={fadeInUp}
//             className="font-serif text-4xl sm:text-5xl md:text-6xl text-white font-light leading-[1.1] tracking-wide"
//           >
//             Spaces that speak <br />
//             before you do.
//           </motion.h1>

//           <motion.p
//             variants={fadeInUp}
//             className="text-xs md:text-sm text-white/90 font-sans font-light leading-relaxed max-w-md"
//           >
//             We design residential and commercial interior spaces that are refined, liveable, and unmistakably yours — from first sketch to final finish.
//           </motion.p>

//           <motion.div
//             variants={fadeInUp}
//             className="flex items-center space-x-6 pt-4"
//           >
//             <button className="bg-[#C5A880] hover:bg-white text-black font-sans font-medium text-xs uppercase tracking-widest px-6 py-3.5 transition-all duration-300">
//               Begin your project
//             </button>

//             {/* <button className="text-white hover:text-[#C5A880] font-sans font-medium text-xs uppercase tracking-widest border-b border-white hover:border-[#C5A880] pb-1 transition-all duration-300">
//       View our work
//     </button> */}
//             <button onClick={() =>  navigate("/portfolio")} className="text-white hover:text-[#C5A880] font-sans font-medium text-xs uppercase tracking-widest border border-white hover:border-[#C5A880] px-4 py-2 transition-all duration-300">
//               View our work
//             </button>
//           </motion.div>
//         </motion.div>
//       </div>
//     </section>
//     <StatsSection /></>
//   );
// }



import { motion } from "framer-motion";
import heroImage from '../assets/image/hero.jpeg'
import { useNavigate } from "react-router-dom";
import catalogPdf from "../assets/image/Design Kreations Catalogue.pdf"; 

const services = [
  {
    no: "01",
    title: "PEB Buildings",
    desc: "Engineered steel systems for industrial and commercial applications.",
  },
  {
    no: "02",
    title: "Prefab Buildings",
    desc: "Fast, flexible modular structures with durable finishes.",
  },
  {
    no: "03",
    title: "Interior Fit-Outs",
    desc: "Functional spaces with refined materials and turnkey execution.",
  },
  {
    no: "04",
    title: "Civil & MEP",
    desc: "Coordinated services for ready-to-operate buildings.",
  },
];

export default function Hero() {
  const navigate = useNavigate();
    const handleViewCatalog = () => {
    window.open(catalogPdf, "_blank");
  };
  return (
    <section className="bg-[#0d0d0d]">

      {/* Hero */}

      <div
        className="relative h-[560px] md:h-[600px] bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        {/* Overlay */}

        <div className="absolute inset-0 bg-black/30" />

        <div className="relative max-w-7xl mx-auto h-full flex items-start px-6 pt-10">

          {/* Left Content */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
            className="relative bg-black/65 backdrop-blur-sm max-w-[670px] px-8 py-6 md:px-10 md:py-8"
          >
            {/* Red Line */}

            <div className="absolute left-0 top-0 h-full w-1 bg-[#E53935]" />

            <p className="uppercase tracking-[0.35em] text-[#E53935] text-xs mb-5 font-semibold">
              Integrated Building Solutions
            </p>

            <h1 className="font-heading text-white text-[60px] leading-[1.05] font-medium">

              From Engineered
              <br />

              Structures to
              <span className="text-[#E53935]">
                {" "}Finished
              </span>

              <br />

              <span className="text-[#E53935]">
                Spaces
              </span>

            </h1>

            <p className="mt-5 text-[17px] leading-8 text-gray-300 max-w-[560px]">
              PEB buildings, prefabricated structures,
              civil and MEP services, and complete
              interior fit-outs delivered through one
              coordinated turnkey team.
            </p>

            <div className="flex gap-3 mt-7">

              <button onClick={handleViewCatalog} className="bg-[#E53935] hover:bg-red-700 text-white px-8 py-4 uppercase tracking-[0.18em] text-sm font-semibold transition">
                Explore Capabilities
              </button>

              <button onClick={() =>  navigate("/contact")} className="border border-white/40 hover:bg-white hover:text-black text-white px-8 py-4 uppercase tracking-[0.18em] text-sm font-semibold transition">
                Discuss Your Project
              </button>

            </div>

            <p className="uppercase tracking-[0.30em] text-gray-400 text-[12px] mt-6">
              Design • Engineer • Fabricate • Build • Finish • Deliver
            </p>

          </motion.div>
        </div>
      </div>

      {/* Bottom Cards */}

      <div className="grid grid-cols-1 md:grid-cols-4 bg-[#12171C] border-t border-white/10">
        {services.map((item, index) => (
          <div
            key={item.no}
            className={`px-8 py-10 min-h-[170px] flex flex-col justify-start ${index !== services.length - 1 ? "border-r border-white/10" : ""
              }`}
          >
            {/* Number */}
            <span className="text-[#F44336] text-[14px] tracking-[0.28em] font-medium">
              {item.no}
            </span>

            {/* Title */}
            <h3 className="mt-3 font-heading text-[22px] md:text-[24px] text-white leading-tight">
              {item.title}
            </h3>

            {/* Description */}
            <p className="mt-2 text-[14px] leading-7 text-[#9A9A9A] max-w-[250px]">
              {item.desc}
            </p>
          </div>
        ))}
      </div>

    </section>
  );
}