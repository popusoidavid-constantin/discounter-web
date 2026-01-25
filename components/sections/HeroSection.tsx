import { Download } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative pt-10 pb-20 overflow-hidden text-center">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-8 mb-16">
          {/* Text Stânga */}
          <div className="text-left space-y-4 order-2 md:order-1">
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
              Discounturi reale <br /> pentru clienți. <br />
              <span className="text-gray-900">Mai mulți clienți</span> <br />
              pentru business-uri.
            </h1>
            <p className="text-gray-400 text-sm max-w-xs leading-snug">
              Dezvoltăm o comunitate care conectează afaceri locale cu clienți prin oferte targetate.
            </p>
            <div className="pt-4">
              <button className="bg-black text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:opacity-80 transition">
                <Download size={20} />
                <div className="text-left">
                  <p className="text-[8px] uppercase leading-none">Download on the</p>
                  <p className="text-sm font-bold leading-none">App Store</p>
                </div>
              </button>
            </div>
          </div>

          {/* Telefoane Central */}
          <div className="relative flex justify-center order-1 md:order-2">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-green-500/40 blur-[80px] rounded-full"></div>
            <div className="relative z-10 flex items-center">
              <div className="w-24 h-48 bg-gray-800 rounded-2xl -mr-6 transform -rotate-12 border-2 border-gray-700 opacity-80"></div>
              <div className="w-32 h-60 bg-gray-900 rounded-3xl z-20 border-4 border-gray-800 shadow-2xl overflow-hidden">
                <div className="bg-green-500 h-full w-full flex items-center justify-center p-4">
                  <div className="text-white text-center">
                    <div className="w-10 h-10 bg-white/20 rounded-full mx-auto mb-2"></div>
                    <div className="h-2 w-16 bg-white/30 rounded mx-auto mb-1"></div>
                    <div className="h-2 w-10 bg-white/30 rounded mx-auto"></div>
                  </div>
                </div>
              </div>
              <div className="w-24 h-48 bg-gray-800 rounded-2xl -ml-6 transform rotate-12 border-2 border-gray-700 opacity-80"></div>
            </div>
          </div>

          {/* Text Dreapta */}
          <div className="text-right space-y-4 order-3">
            <h3 className="font-bold text-gray-800">Business-ul Viitorului Tău.</h3>
            <p className="text-gray-400 text-xs leading-relaxed ml-auto max-w-[200px]">
              Simplificăm modul în care oferi reduceri. Afacerea ta merită să fie descoperită de noii clienți locali.
            </p>
            <button className="bg-white border border-gray-200 px-6 py-2 rounded-full font-bold text-sm shadow-sm hover:bg-gray-50 transition">
              Devine Partener
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
