import { motion } from 'framer-motion';

export default function Process() {
  const steps = [
    { step: "01", name: "Immersion", detail: "Deep dive catalogs mapping your sensory routines, lifestyle metrics, and raw vision blueprints." },
    { step: "02", name: "Concept", detail: "Assembling custom structural spatial schematics, interior balance layouts, and fine material renders." },
    { step: "03", name: "Curation", detail: "Procuring spatial textiles, managing bespoke artisan installations, and precise room styling." },
    { step: "04", name: "Handover", detail: "The cinematic reveal of your finished high-end spatial environment tailored to you." }
  ];

  return (
    <section className="py-24 px-6 md:px-12 bg-[#1A1A17]">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <p className="text-xs uppercase tracking-widest text-[#C5A880]">Methodology</p>
        <h2 className="font-serif text-4xl text-white font-light mt-2">Our Process</h2>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {steps.map((proc, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="p-8 bg-[#121210] border border-white/5 space-y-4 hover:border-[#C5A880]/30 transition-colors"
          >
            <span className="font-serif text-4xl text-[#C5A880]/40 font-bold block">{proc.step}</span>
            <h4 className="font-serif text-xl text-white">{proc.name}</h4>
            <p className="text-xs text-gray-400 leading-relaxed">{proc.detail}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
