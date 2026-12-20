import { motion } from "framer-motion";

const process = [
  "Consult",
  "Design",
  "Engineer",
  "Fabricate",
  "Build",
  "Finish",
  "Handover",
];

export default function ProcessTimeline() {
  return (
    <div className="flex flex-wrap items-center gap-3 lg:gap-4">
      {process.map((step, index) => (
        <div key={step} className="flex items-center">
          <motion.div
            whileHover={{
              y: -5,
              borderColor: "#E53935",
              backgroundColor: "#1C2025",
            }}
            transition={{ duration: 0.3 }}
            className="w-[105px] sm:w-[115px] h-[78px] rounded-xl border border-white/10 bg-[#16191D]
                       flex flex-col items-center justify-center"
          >
            <span className="text-[11px] tracking-[0.3em] text-[#E53935] font-semibold">
              {String(index + 1).padStart(2, "0")}
            </span>

            <span className="mt-2 text-sm text-gray-300 font-medium">
              {step}
            </span>
          </motion.div>

          {index !== process.length - 1 && (
            <span className="mx-2 text-xl text-gray-500 select-none">
              ›
            </span>
          )}
        </div>
      ))}
    </div>
  );
}