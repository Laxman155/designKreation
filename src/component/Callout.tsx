export default function Callout() {
  return (
    <section className="relative py-32 overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://unsplash.com" 
          alt="Atmospheric dark dining room" 
          className="w-full h-full object-cover filter brightness-[0.4]"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>
      <div className="relative z-10 text-center max-w-2xl px-6 space-y-6">
        <h3 className="font-serif text-2xl md:text-4xl text-[#C5A880] italic font-light leading-relaxed">
          "Luxury is not nothing to add, it is when there is nothing to abstract."
        </h3>
        <p className="text-xs uppercase tracking-widest text-gray-400">— Studio Principal Architect</p>
      </div>
    </section>
  );
}
