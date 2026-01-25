"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Download, Leaf, QrCode, TrendingDown, Utensils, Zap } from "lucide-react";
import { useState } from "react";

import { ReactNode } from "react";

// --- INTERFEȚE ---

interface FoodCategoryCardProps {
  emoji: string;
  title: string;
  desc: string;
  color: string;
  border: string;
  textColor: string;
  delay: number;
}

interface BenefitCardProps {
  icon: ReactNode;
  title: string;
  desc: string;
  // Am adăugat și props opționale pentru culori, dacă vrei să le folosești ca în design-ul nou
  color?: string;
  iconColor?: string;
}

interface StepProps {
  num: string;
  title: string;
  desc: string;
}

// --- COMPONENTE CU TYPES ---

const Nav: React.FC = () => (
  <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-green-100">
    <div className="flex justify-between items-center py-4 px-8 max-w-7xl mx-auto">
      <div className="flex items-center gap-2">
        <img src="https://i.postimg.cc/8zMckT7q/logo-Discounter.png" alt="Logo" className="h-10 w-auto" />
      </div>
      <div className="hidden md:flex gap-8 font-semibold text-gray-600 items-center">
        <a href="#benefits" className="hover:text-green-600 transition">
          Beneficii
        </a>
        <a href="#how-it-works" className="hover:text-green-600 transition">
          Cum funcționează
        </a>
        <button className="bg-green-600 text-white px-5 py-2 rounded-full text-sm font-bold shadow-lg shadow-green-200 hover:scale-105 transition-transform">
          Înscrie Business-ul
        </button>
      </div>
    </div>
  </nav>
);

function FoodCategoryCard({ emoji, title, desc, color, border, textColor, delay }: FoodCategoryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -8, scale: 1.02 }}
      className={`${color} ${border} p-6 rounded-[2.5rem] border shadow-sm flex flex-col items-center text-center group cursor-pointer`}
    >
      <span className="text-5xl block mb-4 group-hover:scale-125 transition-transform duration-300">{emoji}</span>
      <p className={`font-black ${textColor} text-lg mb-1`}>{title}</p>
      <p className={`${textColor} text-[11px] opacity-70 font-medium leading-tight`}>{desc}</p>
    </motion.div>
  );
}

function BenefitCard({ icon, title, desc, color = "bg-[#F8FAF8]", iconColor = "text-green-600" }: BenefitCardProps) {
  return (
    <div className={`p-8 rounded-[2rem] ${color} border border-green-50 text-left hover:bg-white hover:shadow-xl transition-all group`}>
      <div
        className={`w-14 h-14 bg-green-100 ${iconColor} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
      >
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}

function Step({ num, title, desc }: StepProps) {
  return (
    <div className="flex gap-6">
      <div className="text-4xl font-black text-green-300 opacity-50">{num}</div>
      <div>
        <h4 className="text-xl font-bold mb-1">{title}</h4>
        <p className="text-green-100 opacity-80">{desc}</p>
      </div>
    </div>
  );
}

export default function FoodWasteLanding() {
  const [activeTab, setActiveTab] = useState("client");

  return (
    <div className="bg-[#F8FAF8] min-h-screen font-sans text-gray-900 overflow-x-hidden">
      <Nav />

      {/* --- HERO SECTION --- */}
      <section className="relative max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <span className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-1 rounded-full text-xs font-bold mb-6">
            <Leaf size={14} /> Stop Food Waste
          </span>
          <h1 className="text-4xl md:text-6xl font-black leading-tight mb-6">
            Transformăm <span className="text-green-600">excesul alimentar</span> în oferte reale 🍕🥗
          </h1>
          <p className="text-gray-500 max-w-xl mb-8">
            Aplicația care conectează restaurantele și magazinele locale cu oamenii care iubesc mâncarea bună la preț redus.
          </p>
          <div className="flex gap-4">
            <button className="bg-black text-white px-6 py-3 rounded-xl flex items-center gap-3 font-semibold">
              <Download size={18} /> App Store
            </button>
            <button className="border border-gray-200 px-6 py-3 rounded-xl font-semibold">Devino partener</button>
          </div>
        </motion.div>

        {/* FOOD IMAGES */}
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="relative grid grid-cols-2 gap-4">
          <img className="rounded-3xl object-cover h-56" src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe" />
          <img className="rounded-3xl object-cover h-56" src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092" />
          <img className="rounded-3xl object-cover h-56" src="https://images.unsplash.com/photo-1504674900247-0877df9cc836" />
          <img className="rounded-3xl object-cover h-56" src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c" />
        </motion.div>
      </section>

      {/* --- STATS SECTION --- */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gray-900 rounded-[2.5rem] p-12 text-white grid md:grid-cols-3 gap-8 text-center relative overflow-hidden"
          >
            <div className="relative z-10">
              <p className="text-4xl font-black text-green-500 mb-2">15.400+</p>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Mese salvate de la gunoi</p>
            </div>
            <div className="relative z-10 border-y md:border-y-0 md:border-x border-white/10 py-8 md:py-0">
              <p className="text-4xl font-black text-white mb-2">450+</p>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Business-uri locale active</p>
            </div>
            <div className="relative z-10">
              <p className="text-4xl font-black text-green-500 mb-2">~25 RON</p>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Economie medie per comandă</p>
            </div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 blur-[100px] rounded-full"></div>
          </motion.div>
        </div>
      </section>

      {/* --- CE POTI GASI IN APLICATIE --- */}
      {/* --- CE GASESTI IN APP (CLIENT FOCUS) --- */}
      <section className="py-24 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-1 rounded-full text-xs font-bold"
            >
              🔥 Oferte active acum în orașul tău
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-black italic tracking-tight">
              Mâncarea ta preferată, <br />
              la <span className="text-green-600">prețuri de nerefuzat.</span>
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed max-w-md">
              Nu mai plăti prețul întreg! Discounter îți deschide ușa către cele mai apreciate restaurante, cafenele și brutării locale.
            </p>
          </div>

          <div className="grid gap-4">
            {[
              {
                t: "Locații de Top din Oraș",
                d: "Găsești business-urile pe care le iubești, de la cofetării artizanale la burgerii tăi preferați.",
                e: "📍",
              },
              {
                t: "Reduceri Masive (50-80%)",
                d: "Prinzi oferte imbatabile la produse proaspete, gătite sau coapte chiar în ziua respectivă.",
                e: "💰",
              },
              {
                t: "Apreciază și Salvează",
                d: "Urmărește business-urile favorite și fii primul care află când scot oferte noi la bătaie.",
                e: "❤️",
              },
            ].map((item, i) => (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                key={i}
                className="flex items-start gap-5 bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100 hover:border-green-200 transition-all group"
              >
                <div className="bg-gray-50 w-14 h-14 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0 group-hover:scale-110 transition-transform">
                  {item.e}
                </div>
                <div>
                  <h4 className="font-black text-gray-800 text-lg leading-tight mb-1">{item.t}</h4>
                  <p className="text-sm text-gray-500 leading-snug">{item.d}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 font-bold text-green-600 hover:text-green-700 transition-colors"
          >
            Vezi harta magazinelor partenere <ArrowRight size={18} />
          </motion.button>
        </div>

        {/* Partea Vizuală - Food Display */}
        <div className="relative">
          <div className="absolute inset-0 bg-green-200/20 blur-[120px] rounded-full -z-10"></div>

          <div className="grid grid-cols-2 gap-4 md:gap-6">
            <div className="space-y-4 md:space-y-6 pt-12">
              <FoodCategoryCard
                emoji="🍕"
                title="Cina Delicioasă"
                desc="Pizza & Burgeri de la restaurante locale."
                color="bg-orange-50"
                border="border-orange-100"
                textColor="text-orange-800"
                delay={0.1}
              />
              <FoodCategoryCard
                emoji="🧁"
                title="Deserturi Fresh"
                desc="Prăjituri artizanale de la cofetării de top."
                color="bg-pink-50"
                border="border-pink-100"
                textColor="text-pink-800"
                delay={0.3}
              />
            </div>
            <div className="space-y-4 md:space-y-6">
              <FoodCategoryCard
                emoji="☕"
                title="Mic Dejun & Cafea"
                desc="Patiserie caldă de la brutăriile tale preferate."
                color="bg-yellow-50"
                border="border-yellow-100"
                textColor="text-yellow-800"
                delay={0.2}
              />
              <div className="bg-green-600 p-8 rounded-[2.5rem] flex flex-col items-center justify-center text-center text-white shadow-xl shadow-green-200">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4 text-3xl">✨</div>
                <p className="font-black text-xl leading-tight">Zilnic, noi oferte adăugate!</p>
                <p className="text-[10px] uppercase font-bold tracking-widest mt-2 opacity-80">Rămâi pe fază</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- B2B FEATURES SECTION --- */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="text-green-600 font-bold text-sm tracking-widest uppercase mb-4 block italic">Marketing pe Pilot Automat</span>
          <h2 className="text-4xl font-black mb-16 italic">
            Cel mai ieftin mod de a <br /> câștiga clienți loiali. 📈
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-8 bg-[#F8FAF8] rounded-[2rem] border border-transparent hover:border-green-200 hover:bg-white hover:shadow-xl transition-all">
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mb-6 mx-auto">
                <Zap size={24} />
              </div>
              <h4 className="font-black text-lg mb-2">Zero Pierderi</h4>
              <p className="text-gray-500 text-sm">Transformă stocul care ar fi fost aruncat în profit net instant.</p>
            </div>

            <div className="p-8 bg-[#F8FAF8] rounded-[2rem] border border-transparent hover:border-green-200 hover:bg-white hover:shadow-xl transition-all">
              <div className="w-12 h-12 bg-yellow-100 text-yellow-600 rounded-xl flex items-center justify-center mb-6 mx-auto">
                <QrCode size={24} />
              </div>
              <h4 className="font-black text-lg mb-2">Scanare Rapidă</h4>
              <p className="text-gray-500 text-sm">Validezi voucherele în 2 secunde direct de pe telefonul tău.</p>
            </div>

            <div className="p-8 bg-[#F8FAF8] rounded-[2rem] border border-transparent hover:border-green-200 hover:bg-white hover:shadow-xl transition-all">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6 mx-auto">
                <CheckCircle2 size={24} />
              </div>
              <h4 className="font-black text-lg mb-2">Costuri ZERO</h4>
              <p className="text-gray-500 text-sm">Fără taxe de administrare sau abonamente ascunse momentan.</p>
            </div>

            <div className="p-8 bg-[#F8FAF8] rounded-[2rem] border border-transparent hover:border-green-200 hover:bg-white hover:shadow-xl transition-all">
              <div className="w-12 h-12 bg-red-100 text-red-600 rounded-xl flex items-center justify-center mb-6 mx-auto">
                <TrendingDown size={24} />
              </div>
              <h4 className="font-black text-lg mb-2">Brand Eco</h4>
              <p className="text-gray-500 text-sm">Poziționează-ți afacerea ca lider în sustenabilitate în orașul tău.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- BENEFIT SELECTOR (REFACUT) --- */}
      <section id="benefits" className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-black italic tracking-tight">Cum te ajută Discounter? 🤝</h2>
            <p className="text-gray-500 font-medium">Alege experiența care ți se potrivește</p>

            <div className="flex p-1.5 bg-gray-100 rounded-[2rem] mt-8 max-w-[340px] mx-auto border border-gray-200 shadow-inner">
              <button
                onClick={() => setActiveTab("client")}
                className={`flex-1 py-3.5 rounded-[1.5rem] font-bold text-sm transition-all duration-300 ${
                  activeTab === "client" ? "bg-white shadow-lg text-green-600 scale-[1.02]" : "text-gray-400 hover:text-gray-600"
                }`}
              >
                Sunt Client 🍏
              </button>
              <button
                onClick={() => setActiveTab("business")}
                className={`flex-1 py-3.5 rounded-[1.5rem] font-bold text-sm transition-all duration-300 ${
                  activeTab === "business" ? "bg-white shadow-lg text-green-600 scale-[1.02]" : "text-gray-400 hover:text-gray-600"
                }`}
              >
                Sunt Business 📈
              </button>
            </div>
          </div>

          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {activeTab === "client" ? (
              <>
                <BenefitCard
                  icon={<Utensils size={28} />}
                  title="Mâncare Premium"
                  desc="Primești aceleași produse fresh care nu s-au vândut în timpul zilei la calitate maximă."
                  color="bg-orange-50"
                  iconColor="text-orange-600"
                />
                <BenefitCard
                  icon={<TrendingDown size={28} />}
                  title="Prețuri Mici"
                  desc="Economisești până la 80% din prețul original al meniului tău preferat."
                  color="bg-green-50"
                  iconColor="text-green-600"
                />
                <BenefitCard
                  icon={<Leaf size={28} />}
                  title="Eco-Friendly"
                  desc="Fiecare comandă salvată reduce amprenta de carbon cu aproximativ 2.5kg CO2."
                  color="bg-blue-50"
                  iconColor="text-blue-600"
                />
              </>
            ) : (
              <>
                <BenefitCard
                  icon={<Zap size={28} />}
                  title="Zero Pierderi"
                  desc="Transformă surplusul de stoc în profit imediat și eliberează inventarul rapid."
                  color="bg-yellow-50"
                  iconColor="text-yellow-600"
                />
                <BenefitCard
                  icon={<QrCode size={28} />}
                  title="Marketing Gratuit"
                  desc="Expunere masivă către clienții locali fără bugete de ads. Te facem cunoscut!"
                  color="bg-purple-50"
                  iconColor="text-purple-600"
                />
                <BenefitCard
                  icon={<CheckCircle2 size={28} />}
                  title="Simplitate"
                  desc="Scanezi voucherele instant. Fără integrări complexe sau sisteme noi de POS."
                  color="bg-emerald-50"
                  iconColor="text-emerald-600"
                />
              </>
            )}
          </motion.div>
        </div>
      </section>

      {/* --- HOW IT WORKS (REFACUT) --- */}
      <section id="how-it-works" className="py-20 px-4 md:px-6">
        <div className="max-w-7xl mx-auto bg-gray-900 rounded-[3.5rem] p-8 md:p-20 text-white relative overflow-hidden">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-12">
              <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-black italic italic tracking-tight">
                  Gata în 3 pași <br /> <span className="text-green-400">magici ✨</span>
                </h2>
                <p className="text-gray-400 font-medium">Simplitatea este nucleul experienței noastre.</p>
              </div>

              <div className="space-y-10">
                <Step
                  num="01"
                  title="Explorează harta"
                  desc="Vezi ce restaurante sau cofetării din jurul tău au oferte active chiar acum."
                />
                <Step num="02" title="Rezervă oferta" desc="Plătești securizat în app și primești voucherul tău digital instantaneu." />
                <Step num="03" title="Ridică pachetul" desc="Mergi la locație, arăți codul QR și te bucuri de mâncare salvată." />
              </div>
            </div>

            <div className="flex justify-center relative">
              {/* Glow effect for phone */}
              <div className="absolute inset-0 bg-green-500/20 blur-[120px] rounded-full"></div>

              <motion.div
                whileHover={{ rotateY: 10, rotateX: 5 }}
                className="relative w-72 h-[580px] bg-black rounded-[3.5rem] border-[10px] border-gray-800 shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden"
              >
                {/* Dynamic UI Simulation */}
                <div className="absolute top-0 w-full h-full bg-[#F8FAF8] p-6 text-black">
                  <div className="w-12 h-1 bg-gray-200 rounded-full mx-auto mb-6"></div>
                  <div className="flex justify-between items-center mb-8">
                    <div className="w-8 h-8 bg-green-500 rounded-full"></div>
                    <div className="w-20 h-4 bg-gray-200 rounded-full"></div>
                  </div>
                  <div className="space-y-6">
                    <div className="h-48 bg-white rounded-3xl shadow-md p-4 space-y-3">
                      <div className="w-full h-28 bg-gray-100 rounded-2xl animate-pulse"></div>
                      <div className="w-2/3 h-3 bg-green-500 rounded"></div>
                      <div className="w-1/2 h-2 bg-gray-200 rounded"></div>
                    </div>
                    <div className="h-48 bg-white rounded-3xl shadow-md p-4 opacity-40 translate-y-4"></div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Decorative background element */}
          <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-green-500/10 rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* --- FOOTER FINAL CALL (REFACUT) --- */}
      <footer className="pt-32 pb-16 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="bg-green-50 rounded-[4rem] p-12 md:p-24 relative overflow-hidden"
          >
            <div className="relative z-10 max-w-2xl mx-auto space-y-10">
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-tight">
                Ești gata să faci parte din <span className="text-green-600">schimbare?</span>
              </h2>
              <p className="text-gray-500 text-lg font-medium">
                Alătură-te celor peste 500 de business-uri partenere care combat risipa alimentară în fiecare zi în România.
              </p>

              <div className="flex flex-col sm:flex-row gap-5 justify-center">
                <button className="bg-green-600 text-white px-10 py-5 rounded-[2rem] font-black text-lg hover:bg-green-700 hover:shadow-2xl hover:-translate-y-1 transition-all flex items-center justify-center gap-3">
                  Înscrie Business-ul <ArrowRight size={20} />
                </button>
                <button className="bg-black text-white px-10 py-5 rounded-[2rem] font-black text-lg hover:shadow-2xl hover:-translate-y-1 transition-all flex items-center justify-center gap-3">
                  <Download size={20} /> Descarcă App
                </button>
              </div>
            </div>

            {/* Background elements for footer card */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-green-200/40 rounded-full -translate-x-16 -translate-y-16 blur-2xl"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-green-300/20 rounded-full translate-x-20 translate-y-20 blur-3xl"></div>
          </motion.div>

          <div className="mt-24 pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-3">
              <img src="https://i.postimg.cc/8zMckT7q/logo-Discounter.png" alt="Logo" className="h-10 w-auto" />
            </div>

            <p className="text-gray-400 text-sm font-medium">
              © 2026 Discounter App. Un pas mic pentru tine, un salt uriaș pentru planetă. 🍎
            </p>

            <div className="flex gap-8">
              {["Instagram", "LinkedIn", "TikTok"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-sm font-bold text-gray-400 hover:text-green-600 transition-colors uppercase tracking-widest"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
