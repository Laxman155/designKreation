import { motion } from "framer-motion";
import { ArrowLeft, Home } from "lucide-react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="min-h-screen bg-[#0A0A09] text-white flex items-center justify-center px-6">
      <div className="max-w-2xl mx-auto text-center">

        <motion.p
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="uppercase tracking-[0.35em] text-[#C5A880] text-xs font-semibold mb-6"
        >
          Error 404
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="font-serif text-7xl md:text-9xl text-white leading-none"
        >
          404
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .2 }}
          className="font-serif text-3xl md:text-5xl mt-8"
        >
          Page Not Found
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .4 }}
          className="text-gray-400 text-sm md:text-base leading-8 max-w-lg mx-auto mt-6"
        >
          The page you're looking for may have been moved, deleted,
          or never existed. Let's help you find your way back.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: .6 }}
          className="flex flex-col sm:flex-row justify-center gap-4 mt-12"
        >
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 bg-[#C5A880] text-black px-7 py-3 uppercase tracking-[0.18em] text-xs font-semibold hover:bg-[#d4b88d] transition"
          >
            <Home size={16} />
            Back Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 border border-[#C5A880]/40 text-[#C5A880] px-7 py-3 uppercase tracking-[0.18em] text-xs font-semibold hover:bg-[#C5A880]/10 transition"
          >
            <ArrowLeft size={16} />
            Go Back
          </button>
        </motion.div>

      </div>
    </section>
  );
}