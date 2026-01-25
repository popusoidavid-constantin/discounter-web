const PartenersSection = () => {
  return (
    <section className="py-12 bg-white text-center">
      <p className="text-gray-400 font-bold mb-8">Peste 200 de business-uri folosesc deja aplicatia</p>
      <p className="text-gray-400 text-xs max-w-xl mx-auto mb-10">
        Platforma care conectează comunitatea de afaceri locale prin oferte targetate.
      </p>
      <div className="flex flex-wrap justify-center items-center gap-10 opacity-30 grayscale mb-12 max-w-4xl mx-auto">
        {/* Logo Icons - Reprezentative pentru imagine */}
        <div className="flex items-center gap-2 font-bold">
          <div className="w-8 h-8 rounded-full bg-black"></div> SEVEN
        </div>
        <div className="flex items-center gap-2 font-bold text-lg italic underline">EFFICIENT</div>
        <div className="flex items-center gap-2 font-bold tracking-widest uppercase text-sm">Cofetărie</div>
        <div className="flex items-center gap-2 font-bold underline">TEMERARE</div>
        <div className="flex items-center gap-2 font-bold italic">SHOPS</div>
      </div>
      s
    </section>
  );
};

export default PartenersSection;
