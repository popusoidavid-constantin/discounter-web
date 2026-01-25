import { Home, Layout, MapPin, Smartphone } from "lucide-react";

const HowItWorks = () => {
  return (
    <>
      <section className="py-20 max-w-4xl mx-auto px-6">
        <h2 className="text-2xl font-black text-center mb-12 italic tracking-tight">Cum Funcționăm?</h2>

        <div className="flex justify-center gap-2">
          <button className="px-6 py-2 bg-green-500 text-white rounded-full text-xs font-bold shadow-lg shadow-green-200">
            Pentru Clienți
          </button>
          <button className="px-6 py-2 bg-gray-100 text-gray-400 rounded-full text-xs font-bold">Pentru Business-uri</button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: <Smartphone size={24} />, text: "1. Descarcă aplicația" },
            { icon: <MapPin size={24} />, text: "2. Vezi discounturi din apropiere" },
            { icon: <Layout size={24} />, text: "3. Găsește oferta la locație" },
            { icon: <Home size={24} />, text: "4. Folosește oferta la locație" },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center gap-3"
            >
              <div className="text-green-500 bg-green-50 p-3 rounded-full">{item.icon}</div>
              <p className="text-[11px] font-bold text-gray-700 leading-tight">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-green-500 py-16 px-6 mx-4 rounded-[2.5rem] relative overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-black text-white text-center mb-12 italic">Beneficii Cheie</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {["Economisești bani", "Oferte aproape de tine", "Control total oferte rapid și eficient", "Gestiune simplă și eficientă"].map(
              (benefit, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl text-left relative min-h-[140px]">
                  <div className="text-green-500 text-3xl font-serif absolute top-4 left-4">“</div>
                  <p className="text-gray-700 font-bold text-xs mt-6 leading-tight italic">{benefit}</p>
                  <div className="text-green-500 text-3xl font-serif absolute bottom-4 right-4 rotate-180">“</div>
                </div>
              ),
            )}
          </div>

          <div className="flex flex-col items-center justify-center gap-10">
            <div className="flex flex-col md:flex-row gap-[-20px] items-center">
              <div className="w-36 h-64 bg-gray-900 rounded-2xl border-2 border-gray-800 transform -rotate-12 translate-x-6 z-10 shadow-xl overflow-hidden">
                <div className="bg-gray-100 h-full p-2 space-y-2">
                  <div className="h-20 bg-gray-200 rounded-lg"></div>
                  <div className="h-2 w-full bg-gray-200 rounded"></div>
                </div>
              </div>
              <div className="w-40 h-72 bg-gray-900 rounded-3xl border-4 border-gray-800 z-20 shadow-2xl relative">
                <div className="bg-white h-full flex flex-col items-center p-4">
                  <div className="w-12 h-12 bg-green-500 rounded-full mb-4"></div>
                  <div className="h-2 w-20 bg-gray-100 rounded mb-2"></div>
                  <div className="h-2 w-12 bg-gray-100 rounded"></div>
                </div>
              </div>
              <div className="w-36 h-64 bg-gray-900 rounded-2xl border-2 border-gray-700 transform rotate-12 -translate-x-6 z-10 shadow-xl overflow-hidden">
                <div className="bg-white h-full p-2">
                  <div className="flex gap-1 mb-2">
                    <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                    <div className="h-2 w-10 bg-gray-100 rounded"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center space-y-6">
              <h3 className="text-2xl font-black text-white italic tracking-tight">Descoperă Aplicația Discounte</h3>
              <div className="flex flex-col md:flex-row gap-6 items-center">
                <div className="bg-white/95 backdrop-blur p-5 rounded-2xl flex gap-3 items-center max-w-sm">
                  <div className="w-10 h-10 bg-gray-300 rounded-full flex-shrink-0 overflow-hidden">
                    <img src="https://i.pravatar.cc/150?u=ana" alt="avatar" />
                  </div>
                  <div className="text-left">
                    <p className="text-gray-800 font-bold text-[10px] leading-tight italic">
                      “Economisim constant la ieșirile în oraș. Super util!”
                    </p>
                    <p className="text-gray-400 text-[9px] mt-1">— Ana R., Client</p>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-2xl shadow-xl w-64">
                  <div className="bg-gray-50 rounded-lg h-32 flex items-center justify-center border border-gray-100">
                    <div className="space-y-2 w-full px-4">
                      <div className="h-1 bg-green-500 w-full rounded"></div>
                      <div className="h-1 bg-green-300 w-3/4 rounded"></div>
                      <div className="h-1 bg-green-100 w-1/2 rounded"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HowItWorks;
