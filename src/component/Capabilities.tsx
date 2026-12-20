import { motion } from "framer-motion";

import CapabilityCard from "./CapabilityCard";
import ProcessTimeline from "./ProcessTimeline";

import capability1 from "../assets/image/capability1.jpeg";
import capability2 from "../assets/image/capability2.jpeg";
import capability3 from "../assets/image/capability3.jpeg";
import capability4 from "../assets/image/capability4.jpeg";

const capabilities = [
  {
    id: "01",
    title: "PEB Buildings",
    ribbon: "Industrial Applications",
    image: capability1,
  },
  {
    id: "02",
    title: "Prefab Buildings",
    ribbon: "Prefabricated Building Solutions",
    image: capability2,
  },
  {
    id: "03",
    title: "Interior Fit-Outs",
    ribbon: "Interior Fit-Outs",
    image: capability3,
  },
  {
    id: "04",
    title: "Civil & MEP",
    ribbon: "MEP And Allied Services",
    image: capability4,
  },
];

export default function Capabilities() {
  return (
    <section className="bg-[#111416] py-24">
      <div className="max-w-[1450px] mx-auto px-6 lg:px-10">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          viewport={{ once: true }}
        >
          <p className="uppercase tracking-[0.45em] text-[#E53935] text-sm font-semibold">
            WHAT WE DELIVER
          </p>

          <h2 className="mt-5 text-white font-bold font-heading text-2xl md:text-3xl xl:text-4xl leading-tight max-w-6xl">
            Four connected capabilities. One accountable team.
          </h2>
        </motion.div>

        {/* Cards */}

        <motion.div
          initial={{ opacity:0 }}
          whileInView={{ opacity:1 }}
          transition={{ delay:.2 }}
          viewport={{ once:true }}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-16"
        >
          {capabilities.map((item) => (
            <CapabilityCard
              key={item.id}
              {...item}
            />
          ))}
        </motion.div>

        {/* Bottom Section */}

        <div className="grid lg:grid-cols-[420px_1fr] gap-16 items-start mt-20">

          {/* Left */}

          <motion.div
            initial={{ opacity:0,x:-40 }}
            whileInView={{ opacity:1,x:0 }}
            transition={{ duration:.6 }}
            viewport={{ once:true }}
          >
            <h3 className="text-white font-heading text-3xl lg:text-5xl leading-tight">
              One Partner. Complete Building
              <br />
              Solution.
            </h3>

            <p className="mt-6 text-gray-400 leading-8 text-lg">
              The website should explain the entire
              value chain in one glance.
            </p>
          </motion.div>

          {/* Right */}

          <motion.div
            initial={{ opacity:0,x:40 }}
            whileInView={{ opacity:1,x:0 }}
            transition={{ duration:.6 }}
            viewport={{ once:true }}
          >
            <ProcessTimeline />
          </motion.div>

        </div>

      </div>
    </section>
  );
}