import { motion, type Variants } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Clock3,
  Handshake,
  IndianRupee,
  Leaf,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Wrench,
  Zap,
} from "lucide-react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const stagger: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const whyChoose = [
  {
    title: "Transparent Pricing",
    description: "Clear and honest pricing with no hidden surprises.",
    icon: IndianRupee,
  },
  {
    title: "Timely Project Delivery",
    description: "Planned execution to ensure your project stays on schedule.",
    icon: Clock3,
  },
  {
    title: "Dedicated Project Management",
    description: "Experienced professionals managing every stage of your project.",
    icon: Target,
  },
  {
    title: "Customized Solutions",
    description: "Every project is designed around your unique requirements.",
    icon: Sparkles,
  },
  {
    title: "Excellent After-Sales Support",
    description: "Our relationship continues even after project completion.",
    icon: Handshake,
  },
];

const pebBenefits = [
  {
    title: "Faster Construction",
    icon: Zap,
  },
  {
    title: "Lower Construction Cost",
    icon: IndianRupee,
  },
  {
    title: "High Structural Strength",
    icon: ShieldCheck,
  },
  {
    title: "Earthquake Resistant Design",
    icon: ShieldCheck,
  },
  {
    title: "Easy Future Expansion",
    icon: TrendingUp,
  },
  {
    title: "Low Maintenance",
    icon: Wrench,
  },
  {
    title: "Environment Friendly",
    icon: Leaf,
  },
  {
    title: "Precision Engineered Components",
    icon: Target,
  },
];

export default function VisionMission() {
  return (
    <section className="relative overflow-hidden bg-[#0D0D0D] py-24 text-white md:py-32">
      {/* Background decoration */}
      <div className="pointer-events-none absolute left-0 top-20 h-72 w-72 rounded-full bg-[#E53935]/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-20 right-0 h-80 w-80 rounded-full bg-[#E53935]/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* ================= HEADER ================= */}
        {/* <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="mb-16 max-w-3xl"
        >
          <span className="mb-5 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.25em] text-[#E53935]">
            <span className="h-px w-8 bg-[#E53935]" />
            Design Kreations
          </span>

          <h2 className="font-heading text-4xl leading-tight sm:text-5xl lg:text-6xl">
            Building Spaces.
            <br />
            <span className="text-[#E53935]">Building Trust.</span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-white/60 md:text-lg">
            From thoughtfully designed interiors to precision-engineered
            structures, we combine creativity, engineering and execution
            excellence to deliver spaces that last.
          </p>
        </motion.div> */}

        {/* ================= VISION + MISSION ================= */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-6 lg:grid-cols-2"
        >
          {/* Vision */}
          <motion.div
            variants={fadeUp}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#151515] p-8 md:p-10"
          >
            <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-[#E53935]/10 blur-3xl transition-all duration-500 group-hover:bg-[#E53935]/20" />

            <div className="relative">
              <div className="mb-8 flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E53935]/10 text-[#E53935]">
                  <Target size={27} strokeWidth={1.5} />
                </div>

                <span className="font-heading text-6xl text-white/5">
                  01
                </span>
              </div>

              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#E53935]">
                Our Vision
              </p>

              <h3 className="font-heading text-3xl md:text-4xl">
                Designing the future,
                <br />
                <span className="text-[#E53935]">one space at a time.</span>
              </h3>

              <p className="mt-6 leading-8 text-white/60">
                To become one of India's most trusted design-and-build
                companies by delivering innovative interiors and high-quality
                Pre-Engineered Building solutions.
              </p>
            </div>
          </motion.div>

          {/* Mission */}
          <motion.div
            variants={fadeUp}
            className="group relative overflow-hidden rounded-3xl border border-[#E53935]/20 bg-[#E53935] p-8 text-[#0D0D0D] md:p-10"
          >
            <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/20 blur-3xl" />

            <div className="relative">
              <div className="mb-8 flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-black/10">
                  <Sparkles size={27} strokeWidth={1.5} />
                </div>

                <span className="font-heading text-6xl text-black/10">
                  02
                </span>
              </div>

              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-black/60">
                Our Mission
              </p>

              <h3 className="font-heading text-3xl md:text-4xl">
                Creativity meets
                <br />
                <span className="text-black/70">engineering excellence.</span>
              </h3>

              <p className="mt-6 leading-8 text-black/65">
                To provide cost-effective, sustainable, and customer-focused
                construction solutions through creativity, engineering
                excellence, and professional project execution.
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* ================= CLIENT COMMITMENT ================= */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="relative mt-6 overflow-hidden rounded-3xl border border-white/10 bg-[#151515] p-8 md:p-12 lg:p-14"
        >
          <div className="absolute left-0 top-0 h-full w-1 bg-[#E53935]" />

          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#E53935]">
                Client Commitment
              </span>

              <h3 className="mt-4 font-heading text-4xl md:text-5xl">
                Your vision.
                <br />
                <span className="text-[#E53935]">Our commitment.</span>
              </h3>
            </div>

            <div>
              <p className="text-lg leading-9 text-white/65">
                Every project is unique. We believe in understanding our
                clients' needs and delivering customized solutions that exceed
                expectations in quality, functionality, and value.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  "Quality",
                  "Functionality",
                  "Value",
                  "Trust",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 px-5 py-2 text-sm text-white/60"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* ================= WHY CHOOSE US ================= */}
        <div className="mt-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end"
          >
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#E53935]">
                Why Choose Us
              </span>

              <h3 className="mt-4 font-heading text-4xl md:text-5xl">
                Why Choose
                <br />
                <span className="text-[#E53935]">Design Kreations?</span>
              </h3>
            </div>

            <p className="max-w-md leading-7 text-white/50">
              We bring design, engineering and project execution together
              under one roof to make your experience seamless.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
          >
            {whyChoose.map((item) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  className="group rounded-2xl border border-white/10 bg-[#151515] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-[#E53935]/40"
                >
                  <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E53935]/10 text-[#E53935] transition-colors group-hover:bg-[#E53935] group-hover:text-[#0D0D0D]">
                    <Icon size={21} strokeWidth={1.7} />
                  </div>

                  <h4 className="font-heading text-xl">
                    {item.title}
                  </h4>

                  <p className="mt-3 text-sm leading-6 text-white/45">
                    {item.description}
                  </p>

                  <ArrowUpRight
                    size={18}
                    className="mt-7 text-white/20 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#E53935]"
                  />
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* ================= PEB INTRO ================= */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="relative mt-28 overflow-hidden rounded-[2rem] bg-[#E53935] px-8 py-14 text-[#0D0D0D] md:px-14 md:py-20"
        >
          <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-white/20 blur-[100px]" />

          <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-black/50">
                Our Expertise
              </span>

              <h3 className="mt-5 max-w-3xl font-heading text-5xl leading-tight md:text-6xl">
                We Deliver More
                <br />
                Than Just Projects.
              </h3>

              <p className="mt-6 max-w-2xl text-base leading-8 text-black/60 md:text-lg">
                We create solutions engineered for performance, built for
                longevity and designed to deliver real value to our clients.
              </p>
            </div>

            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-black/20">
              <ArrowUpRight size={30} />
            </div>
          </div>
        </motion.div>

        {/* ================= WHY PEB ================= */}
        <div className="mt-24">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="mb-12"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#E53935]">
              Pre-Engineered Buildings
            </span>

            <div className="mt-4 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <h3 className="font-heading text-4xl md:text-5xl">
                Why Choose <span className="text-[#E53935]">PEB?</span>
              </h3>

              <p className="max-w-lg text-sm leading-7 text-white/45">
                Modern construction technology that combines speed, strength,
                flexibility and sustainability.
              </p>
            </div>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {pebBenefits.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#151515] p-6 transition-all duration-300 hover:border-[#E53935]/50"
                >
                  <span className="absolute right-5 top-4 font-heading text-4xl text-white/5">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E53935]/10 text-[#E53935] transition-all duration-300 group-hover:bg-[#E53935] group-hover:text-[#0D0D0D]">
                      <Icon size={20} />
                    </div>

                    <div className="flex items-center gap-2">
                      <Check
                        size={15}
                        className="text-[#E53935]"
                      />

                      <h4 className="text-sm font-medium text-white/80">
                        {item.title}
                      </h4>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* ================= BOTTOM CTA ================= */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-10 md:flex-row md:items-center"
        >
          <div>
            <p className="font-heading text-2xl text-white md:text-3xl">
              Have a project in mind?
            </p>

            <p className="mt-2 text-sm text-white/40">
              Let's turn your vision into a space that works for you.
            </p>
          </div>

          <a
            href="/contact"
            className="group inline-flex items-center gap-3 rounded-full bg-[#E53935] px-7 py-3.5 text-sm font-semibold text-[#0D0D0D] transition-all hover:bg-white"
          >
            Start Your Project

            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}