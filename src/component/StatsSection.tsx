// import React from 'react';
// import { motion } from 'framer-motion';
// import  {CountUp}  from 'react-countup';

// export default function StatsSection() {

//   const marqueeItems = [
//     "Space Planning",
//     "Hospitality Design",
//     "Concept & Styling",
//     "Renovation",
//     "Residential Design",
//     "Commercial Interiors"
//   ];


//   const stats = [
//     { value: 12, suffix: "+", label: "YEARS OF PRACTICE" },
//     { value: 180, suffix: "+", label: "SPACES DESIGNED" },
//     { value: 95, suffix: "%", label: "CLIENT RETENTION" },
//     { value: 22, suffix: "", label: "DESIGN AWARDS" }
//   ];

//   return (
//     <div className="w-full bg-[#11110F] flex flex-col">
      
//       {/* 1. CONTINUOUS RUNNING TEXT MARQUEE BAR */}
//       <div className="w-full bg-[#C5A880] py-3 overflow-hidden border-b border-black/10 flex relative whitespace-nowrap select-none">
        
//         <motion.div 
//           animate={{ x: ["0%", "-50%"] }}
//           transition={{ 
//             ease: "linear", 
//             duration: 20, 
//             repeat: Infinity 
//           }}
//           className="flex space-x-12 pr-12 text-black text-[10px] md:text-xs font-sans font-semibold uppercase tracking-[0.25em] items-center"
//         >
  
//           {marqueeItems.map((item, idx) => (
//             <React.Fragment key={`set1-${idx}`}>
//               <span>{item}</span>
//               <span className="text-black/40 font-light">•</span>
//             </React.Fragment>
//           ))}

//           {marqueeItems.map((item, idx) => (
//             <React.Fragment key={`set2-${idx}`}>
//               <span>{item}</span>
//               <span className="text-black/40 font-light">•</span>
//             </React.Fragment>
//           ))}
//         </motion.div>
//       </div>

//       {/* 2. STATS COUNTUP BLOCK */}
//       <div className="w-full max-w-7xl mx-auto px-6 py-16 md:py-15">
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-6">
//           {stats.map((stat, index) => (
//             <div 
//               key={index} 
//               className="text-center border-r last:border-0 border-white/5 flex flex-col justify-center items-center"
//             >
//               <h3 className="font-serif text-4xl md:text-5xl text-[#C5A880] font-light tracking-wide">
//                 {CountUp ? (
//                   <CountUp 
//                     start={0} 
//                     end={stat.value} 
//                     suffix={stat.suffix} 
//                     duration={2.5}
//                     enableScrollSpy 
//                     scrollSpyOnce 
//                   />
//                 ) : (
//                   <span>{stat.value}{stat.suffix}</span>
//                 )}
//               </h3>
              
//               <p className="text-[9px] md:text-[10px] uppercase tracking-[0.25em] text-gray-500 font-sans font-medium mt-3">
//                 {stat.label}
//               </p>
//             </div>
//           ))}
//         </div>
//       </div>

//     </div>
//   );
// }


import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const SafeCounter = ({ end, duration = 2.5, suffix = "" }: { end: number; duration?: number; suffix?: string }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      
      setCount(Math.floor(progress * end));
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [end, duration]);

  return <span>{count}{suffix}</span>;
};

export default function StatsSection() {
  const marqueeItems = [
    "Space Planning",
    "Hospitality Design",
    "Concept & Styling",
    "Renovation",
    "Residential Design",
    "Commercial Interiors"
  ];

  const stats = [
    { value: 15, suffix: "+", label: "YEARS OF PRACTICE" },
    { value: 180, suffix: "+", label: "SPACES DESIGNED" },
    { value: 95, suffix: "%", label: "CLIENT RETENTION" },
    { value: 22, suffix: "", label: "DESIGN AWARDS" }
  ];

  return (
    <div className="w-full bg-[#1a1814] flex flex-col">
      
      {/* 1. CONTINUOUS RUNNING TEXT MARQUEE BAR */}
      <div className="w-full bg-[#C5A880] py-3 overflow-hidden border-b border-black/10 flex relative whitespace-nowrap select-none">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ 
            ease: "linear", 
            duration: 20, 
            repeat: Infinity 
          }}
          className="flex space-x-12 pr-12 text-black text-[10px] md:text-xs font-sans font-semibold uppercase tracking-[0.25em] items-center"
        >
          {marqueeItems.map((item, idx) => (
            <React.Fragment key={`set1-${idx}`}>
              <span>{item}</span>
              <span className="text-black/40 font-light">•</span>
            </React.Fragment>
          ))}
          {marqueeItems.map((item, idx) => (
            <React.Fragment key={`set2-${idx}`}>
              <span>{item}</span>
              <span className="text-black/40 font-light">•</span>
            </React.Fragment>
          ))}
        </motion.div>
      </div>

      {/* 2. STATS BLOCK */}
      <div className="w-full max-w-7xl mx-auto px-6 py-16 md:py-15">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-6">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="text-center border-r last:border-0 border-white/5 flex flex-col justify-center items-center"
            >
              <h3 className="font-serif text-4xl md:text-5xl text-[#C5A880] font-light tracking-wide">
                <SafeCounter end={stat.value} suffix={stat.suffix} duration={2.5} />
              </h3>
              
              <p className="text-[9px] md:text-[10px] uppercase tracking-[0.25em] text-gray-500 font-sans font-medium mt-3">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
