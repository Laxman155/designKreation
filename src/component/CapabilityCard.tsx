// import { motion } from "framer-motion";

// interface CapabilityCardProps {
//   id: string;
//   title: string;
//   ribbon: string;
//   image: string;
// }

// export default function CapabilityCard({
//   id,
//   title,
//   ribbon,
//   image,
// }: CapabilityCardProps) {
//   return (
//     <motion.div
//       whileHover={{ y: -8 }}
//       transition={{ duration: 0.35 }}
//       className="group relative h-[430px] overflow-hidden rounded-xl border border-white/10 bg-[#16191D]"
//     >
//       {/* Background Image */}
//       <img
//         src={image}
//         alt={title}
//         className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
//       />

//       {/* Dark Overlay */}
//       <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

//       {/* ===========================
//            TOP RIBBON
//       =========================== */}
//       <div className="absolute top-0 right-0 flex items-start">
//         {/* Red Arrow */}
//         <div
//           className="h-12 w-12 bg-[#E53935]"
//           style={{
//             clipPath:
//               "polygon(0 0,100% 0,72% 50%,100% 100%,0 100%,28% 50%)",
//           }}
//         />

//         {/* Black Label */}
//         <div className="bg-black px-5 py-3">
//           <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#E53935] leading-tight">
//             {ribbon}
//           </p>
//         </div>
//       </div>

//       {/* Bottom Content */}
//       <div className="absolute bottom-0 left-0 right-0 p-6">
//         <span className="text-xs tracking-[0.35em] text-[#E53935]">
//           {id}
//         </span>

//         <h3 className="mt-2 font-heading text-[22px] leading-tight text-white">
//           {title}
//         </h3>
//       </div>

//       {/* Bottom Red Accent */}
//       <div className="absolute bottom-0 left-0 h-2 w-full bg-[#E53935]" />
//     </motion.div>
//   );
// }





import { motion } from "framer-motion";

interface CapabilityCardProps {
  id: string;
  title: string;
  ribbon: string;
  image: string;
  // description?: string;
}

export default function CapabilityCard({
  id,
  title,
  ribbon,
  image,
  // description = "FUNCTIONAL SPACES. REFINED INTERIORS. TURNKEY EXECUTION.",
}: CapabilityCardProps) {
  return (
    <motion.div
      initial="initial"
      whileHover="hover"
      variants={{
        initial: {
          y: 0,
          boxShadow: "0 0 0 rgba(0,0,0,0)",
        },
        hover: {
          y: -12,
          boxShadow: "0 25px 60px rgba(0,0,0,.45)",
        },
      }}
      transition={{ duration: 0.45 }}
      className="group relative h-[300px] lg:h-[300px] overflow-hidden rounded-2xl border border-white/10 bg-[#16191D] cursor-pointer"
    >
      {/* ================= IMAGE ================= */}

      <motion.img
        src={image}
        alt={title}
        variants={{
          initial: {
            scale: 1,
            rotate: 0,
          },
          hover: {
            scale: 1.12,
            rotate: -1,
          },
        }}
        transition={{
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute top-0 left-0 h-full w-full object-cover"
      />

      {/* ================= OVERLAY ================= */}

      <motion.div
        variants={{
          initial: {
            opacity: 0.55,
          },
          hover: {
            opacity: 0.82,
          },
        }}
        transition={{ duration: 0.45 }}
        className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"
      />

      {/* ================= RIBBON ================= */}

      <div className="absolute top-0 right-0 z-20 flex h-14">

        {/* RED CHEVRON */}

        {/* 
         */}

        {/* BLACK LABEL */}

        <motion.div
          variants={{
            initial: {
              x: 0,
            },
            hover: {
              x: -8,
            },
          }}
          transition={{ duration: 0.35 }}
          className="flex items-center bg-black/95 px-5 backdrop-blur-sm rounded-bl-xl"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] leading-tight text-right text-[#E53935]">
            {ribbon}
          </p>
        </motion.div>
      </div>

      {/* ================= CONTENT ================= */}

      <motion.div
        variants={{
          initial: {
            y: 0,
          },
          hover: {
            y: -10,
          },
        }}
        transition={{ duration: 0.35 }}
        className="absolute bottom-0 left-0 right-0 z-20 p-6"
      >
        <span className="block text-[13px] font-bold tracking-[0.25em] text-[#E53935]">
          {id}
        </span>

        <h3 className="mt-2 font-heading text-[22px] leading-tight text-white">
          {title}
        </h3>

        <motion.div
          variants={{
            initial: {
              opacity: 0,
              y: 15,
              height: 0,
            },
            hover: {
              opacity: 1,
              y: 0,
              height: "auto",
            },
          }}
          transition={{
            duration: 0.35,
          }}
          className="overflow-hidden"
        >
          {/* <p className="mt-3 border-t border-white/10 pt-3 text-[9px] uppercase tracking-[0.18em] text-gray-400">
            {description}
          </p> */}
        </motion.div>
      </motion.div>

      {/* ================= BOTTOM RED STRIP ================= */}

      <motion.div
        variants={{
          initial: {
            scaleX: 0.6,
          },
          hover: {
            scaleX: 1,
          },
        }}
        transition={{ duration: 0.35 }}
        className="absolute bottom-0 left-0 h-[6px] w-full origin-left bg-[#E53935]"
      />

      {/* LEFT RED CORNER */}

      <div
        className="absolute bottom-0 left-0 h-6 w-16 bg-[#E53935]"
        style={{
          clipPath: "polygon(0 100%,100% 100%,78% 0,0 0)",
        }}
      />
    </motion.div>
  );
}