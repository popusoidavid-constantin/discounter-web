"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Download, Facebook, Instagram, Leaf, Linkedin, QrCode, TrendingDown, Utensils, Zap } from "lucide-react";
import { ReactNode, useEffect, useState } from "react";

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
        <img src="LogoDiscounter.png" alt="Logo" className="h-20 w-auto" />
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
  color?: string;
  iconColor?: string;
}

interface StepProps {
  num: string;
  title: string;
  desc: string;
}

// --- COMPONENTA COUNTDOWN ---

const TimeUnit = ({ value, label }: { value: number; label: string }) => (
  <div className="flex flex-col items-center px-4 md:px-8">
    <motion.span
      key={value}
      initial={{ y: 10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="text-3xl md:text-5xl font-black text-green-600"
    >
      {value.toString().padStart(2, "0")}
    </motion.span>
    <span className="text-[10px] md:text-xs uppercase tracking-widest font-bold text-gray-400">{label}</span>
  </div>
);

const CountdownTimer = ({ targetDate }: { targetDate: string }) => {
  const [timeLeft, setTimeLeft] = useState({
    zile: 0,
    ore: 0,
    minute: 0,
    secunde: 0,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = new Date(targetDate).getTime() - now;

      if (distance < 0) {
        clearInterval(timer);
      } else {
        setTimeLeft({
          zile: Math.floor(distance / (1000 * 60 * 60 * 24)),
          ore: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minute: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          secunde: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="flex items-center justify-center bg-white border border-green-100 rounded-[2.5rem] p-8 shadow-xl shadow-green-100/50 max-w-3xl mx-auto -mt-12 relative z-20">
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-green-600 text-white px-6 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
        Lansare Oficială: 1 Iunie
      </div>
      <TimeUnit value={timeLeft.zile} label="Zile" />
      <div className="h-10 w-[1px] bg-gray-100" />
      <TimeUnit value={timeLeft.ore} label="Ore" />
      <div className="h-10 w-[1px] bg-gray-100" />
      <TimeUnit value={timeLeft.minute} label="Min" />
      <div className="h-10 w-[1px] bg-gray-100" />
      <TimeUnit value={timeLeft.secunde} label="Sec" />
    </div>
  );
};

export default function FoodWasteLanding() {
  const [activeTab, setActiveTab] = useState("client");

  return (
    <div className="bg-[#F8FAF8] min-h-screen font-sans text-gray-900 overflow-x-hidden">
      <Nav />

      {/* --- HERO SECTION --- */}
      <section className="relative max-w-7xl mx-auto px-6 pt-32 pb-24 grid md:grid-cols-2 gap-16 items-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <span className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-1 rounded-full text-xs font-bold mb-6">
            <Leaf size={14} /> Stop Food Waste
          </span>
          <h1 className="text-4xl md:text-6xl font-black leading-tight mb-6 italic">
            Transformăm <span className="text-green-600">excesul alimentar</span> în oferte reale 🍕
          </h1>
          <p className="text-gray-500 max-w-xl mb-8 text-lg">
            Aplicația care conectează restaurantele locale cu oamenii care iubesc mâncarea bună la preț redus.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-black text-white px-8 py-4 rounded-2xl flex items-center gap-3 font-bold hover:bg-gray-800 transition-colors">
              <Download size={18} /> App Store
            </button>
            <button className="bg-white border-2 border-gray-100 px-8 py-4 rounded-2xl font-bold hover:border-green-200 transition-all">
              Devino partener
            </button>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="relative grid grid-cols-2 gap-4">
          <img
            className="rounded-[2.5rem] shadow-2xl object-cover h-56 w-full"
            src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80"
            alt="Salad"
          />
          <img
            className="rounded-[2.5rem] shadow-2xl object-cover h-56 w-full mt-8"
            src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&q=80"
            alt="Steak"
          />
          <img
            className="rounded-[2.5rem] shadow-2xl object-cover h-56 w-full -mt-8"
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80"
            alt="Food"
          />
          <img
            className="rounded-[2.5rem] shadow-2xl object-cover h-56 w-full"
            src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80"
            alt="Healthy"
          />
        </motion.div>
      </section>

      {/* --- COUNTDOWN SECTION --- */}
      <section className="px-6 relative pb-12">
        <CountdownTimer targetDate="2026-06-01T00:00:00" />
      </section>

      {/* --- STATS SECTION --- */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gray-900 rounded-[3rem] p-12 text-white grid md:grid-cols-3 gap-8 text-center relative overflow-hidden"
          >
            <div className="relative z-10">
              <p className="text-5xl font-black text-green-500 mb-2">15.400+</p>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Mese salvate</p>
            </div>
            <div className="relative z-10 border-y md:border-y-0 md:border-x border-white/10 py-8 md:py-0">
              <p className="text-5xl font-black text-white mb-2">450+</p>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Business-uri active</p>
            </div>
            <div className="relative z-10">
              <p className="text-5xl font-black text-green-500 mb-2">~25 RON</p>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Economie medie</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FOOD IMAGES */}
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="relative grid grid-cols-2 gap-4">
        <img className="rounded-3xl object-cover h-56" src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe" />
        <img className="rounded-3xl object-cover h-56" src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092" />
        <img className="rounded-3xl object-cover h-56" src="https://images.unsplash.com/photo-1504674900247-0877df9cc836" />
        <img className="rounded-3xl object-cover h-56" src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c" />
      </motion.div>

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
                <Step num="02" title="Rezervă oferta" desc="Colectezi oferta rapid în app și primești voucherul tău digital instantaneu." />
                <Step num="03" title="Ridică pachetul" desc="Mergi la locație, arăți codul QR și te bucuri de mâncare salvată." />
              </div>
            </div>

            <div className="flex justify-center relative">
              {/* Glow effect for phone */}
              <div className="absolute inset-0 bg-green-500/20 blur-[120px] rounded-full"></div>

              <motion.div
                whileHover={{ rotateY: 10, rotateX: 5 }}
                className="relative w-72 h-[580px] bg-black rounded-[3.5rem] border-[10px] border-[#1A1A1A] shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden"
              >
                {/* Screen Content */}
                <div className="absolute top-0 w-full h-full bg-[#0F0F0F] p-6 flex flex-col items-center text-center">
                  {/* Status Bar Mockup */}
                  <div className="w-full flex justify-between items-center px-2 mb-6 opacity-60">
                    <span className="text-[10px] font-bold text-white">20:31</span>
                    <div className="flex gap-1.5 items-center">
                      <div className="flex gap-0.5">
                        <div className="w-[2px] h-2 bg-white"></div>
                        <div className="w-[2px] h-2 bg-white"></div>
                        <div className="w-[2px] h-2 bg-white"></div>
                      </div>
                      <div className="w-4 h-2 bg-white/20 border border-white/30 rounded-[2px] flex items-start p-[1px]">
                        <div className="w-2/3 h-full bg-white rounded-[1px]"></div>
                      </div>
                    </div>
                  </div>

                  {/* Logo Section - Mai compact */}
                  <div className="mb-6 mt-2">
                    <div className="w-20 h-20 bg-[#141C14] rounded-full border border-green-900/40 flex items-center justify-center relative shadow-[0_0_20px_rgba(130,217,78,0.05)]">
                      <img src="/LogoDiscounter.png" alt="Logo" className="w-12 h-auto z-10" />
                    </div>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-white text-xl font-black leading-tight mb-2 uppercase tracking-tight">
                    Salvăm mâncarea,
                    <br />
                    împreună.
                  </h3>
                  <p className="text-gray-500 text-[10px] leading-relaxed mb-5 px-4 font-medium">
                    Reducem risipa alimentară oferind produse delicioase la prețuri de discount.
                  </p>

                  {/* Tags - Mai mici */}
                  <div className="flex gap-1.5 mb-8">
                    <span className="bg-[#161616] text-green-400 border border-green-900/20 px-3 py-1 rounded-full text-[8px] font-bold flex items-center gap-1 uppercase tracking-tighter">
                      🍃 Eco-Friendly
                    </span>
                    <span className="bg-[#161616] text-green-400 border border-green-900/20 px-3 py-1 rounded-full text-[8px] font-bold flex items-center gap-1 uppercase tracking-tighter">
                      ✨ Discount
                    </span>
                  </div>

                  {/* Action Buttons - ACUM SUNT COMPACTE */}
                  <div className="w-full space-y-2.5 mb-5 px-2">
                    <button className="w-full bg-[#82D94E] text-[#0A0A0A] py-3 rounded-xl font-black text-[12px] flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform active:scale-95">
                      🚀 Vreau să economisesc
                    </button>
                    <button className="w-full bg-transparent border border-[#1E2A1E] text-green-400 py-3 rounded-xl font-black text-[12px] flex items-center justify-center gap-2 hover:bg-white/5 transition-colors active:scale-95">
                      🏪 Parteneriat Business
                    </button>
                  </div>

                  <p className="text-gray-500 text-[9px] font-medium">
                    Ai deja un cont? <span className="text-[#82D94E] font-bold cursor-pointer">Loghează-te</span>
                  </p>

                  {/* Legal Text - Pozitionat fix jos */}
                  <div className="mt-auto pb-2">
                    <p className="text-[7.5px] text-gray-600 px-4 leading-normal">
                      Prin crearea contului ești de acord cu <br />
                      <span className="underline decoration-gray-700 underline-offset-2">Termenii</span> &{" "}
                      <span className="underline decoration-gray-700 underline-offset-2">Politica de Confidențialitate</span>
                    </p>
                  </div>

                  {/* Home Indicator */}
                  <div className="w-24 h-[3px] bg-white/10 rounded-full mx-auto mt-2"></div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Decorative background element */}
          <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-green-500/10 rounded-full blur-3xl"></div>
        </div>
      </section>
      {/* Footer */}
      <footer className="pt-32 pb-16 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 text-center">
          {/* CTA Card principal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="bg-green-50 rounded-[4rem] p-12 md:p-24 relative overflow-hidden"
          >
            <div className="relative z-10 max-w-2xl mx-auto space-y-10">
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-tight text-gray-900">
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

            <div className="absolute top-0 left-0 w-32 h-32 bg-green-200/40 rounded-full -translate-x-16 -translate-y-16 blur-2xl"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-green-300/20 rounded-full translate-x-20 translate-y-20 blur-3xl"></div>
          </motion.div>

          {/* --- SECTIUNEA LEGALA SI LINKS --- */}
          <div className="mt-24 grid grid-cols-1 md:grid-cols-4 gap-12 text-left border-b border-gray-100 pb-16">
            {/* Branding & Info */}
            <div className="col-span-1 md:col-span-1 space-y-6">
              <img src="/LogoDiscounter.png" alt="Logo" className="h-12 w-auto" />
              <p className="text-gray-500 text-sm leading-relaxed">
                Salvăm mâncarea proaspătă și creăm un viitor sustenabil. Prima platformă de Food-Rescue din România.
              </p>
            </div>

            {/* Meniuri Utile */}
            <div className="grid grid-cols-2 gap-8 col-span-1 md:col-span-1">
              <div className="space-y-4">
                <h4 className="font-black text-xs uppercase tracking-[0.2em] text-gray-900">Legal</h4>
                <ul className="space-y-2">
                  <li>
                    <a href="/terms" className="text-gray-500 hover:text-green-600 text-sm transition font-medium">
                      Termeni
                    </a>
                  </li>
                  <li>
                    <a href="/privacy" className="text-gray-500 hover:text-green-600 text-sm transition font-medium">
                      Privacy
                    </a>
                  </li>
                  <li>
                    <a href="/cookies" className="text-gray-500 hover:text-green-600 text-sm transition font-medium">
                      Cookies
                    </a>
                  </li>
                </ul>
              </div>
              <div className="space-y-4">
                <h4 className="font-black text-xs uppercase tracking-[0.2em] text-gray-900">Suport</h4>
                <ul className="space-y-2">
                  <li>
                    <a href="#" className="text-gray-500 hover:text-green-600 text-sm transition font-medium">
                      Contact
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-gray-500 hover:text-green-600 text-sm transition font-medium">
                      FAQ
                    </a>
                  </li>
                  <li>
                    <a href="https://anpc.ro" target="_blank" className="text-gray-500 hover:text-green-600 text-sm transition font-medium">
                      ANPC
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* SECȚIUNEA SOCIAL - ACUM MULT MAI MARE ȘI IMPUNĂTOARE */}
            <div className="col-span-1 md:col-span-2 space-y-6">
              <h4 className="font-black text-xs uppercase tracking-[0.2em] text-gray-900">Urmărește Comunitatea</h4>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#"
                  className="flex items-center gap-4 bg-gray-50 px-6 py-4 rounded-2xl hover:bg-gradient-to-tr from-purple-500 to-pink-500 hover:text-white transition-all group border border-gray-100"
                >
                  <Instagram size={28} className="group-hover:scale-110 transition-transform" />
                  <div className="text-left">
                    <span className="block text-[10px] font-bold uppercase opacity-60">Instagram</span>
                    <span className="text-sm font-black tracking-tight">@discounter.ro</span>
                  </div>
                </a>

                <a
                  href="#"
                  className="flex items-center gap-4 bg-gray-50 px-6 py-4 rounded-2xl hover:bg-blue-600 hover:text-white transition-all group border border-gray-100"
                >
                  <Linkedin size={28} className="group-hover:scale-110 transition-transform" />
                  <div className="text-left">
                    <span className="block text-[10px] font-bold uppercase opacity-60">LinkedIn</span>
                    <span className="text-sm font-black tracking-tight">Discounter Romania</span>
                  </div>
                </a>

                <a
                  href="#"
                  className="flex items-center gap-4 bg-gray-50 px-6 py-4 rounded-2xl hover:bg-blue-700 hover:text-white transition-all group border border-gray-100"
                >
                  <Facebook size={28} className="group-hover:scale-110 transition-transform" />
                  <div className="text-left">
                    <span className="block text-[10px] font-bold uppercase opacity-60">Facebook</span>
                    <span className="text-sm font-black tracking-tight">Discounter App</span>
                  </div>
                </a>
              </div>

              {/* Link-uri obligatorii RO (ANPC) */}
              <div className="flex gap-3 pt-2">
                <a
                  href="https://ec.europa.eu/consumers/odr/main/index.cfm?event=main.home2.show&lng=RO"
                  target="_blank"
                  className="h-10 px-4 bg-white rounded-lg border border-gray-200 flex items-center justify-center text-[10px] text-gray-500 font-black hover:border-blue-400 transition cursor-pointer shadow-sm"
                >
                  SOL (Soluționare Online)
                </a>
                <a
                  href="https://anpc.ro/"
                  target="_blank"
                  className="h-10 px-4 bg-white rounded-lg border border-gray-200 flex items-center justify-center text-[10px] text-gray-500 font-black hover:border-blue-400 transition cursor-pointer shadow-sm"
                >
                  SAL (Soluționare Alternativă)
                </a>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-gray-400 text-[11px] font-bold tracking-wider uppercase">
            <p>© 2026 DISCOUNTER ROMANIA. PROIECT MVP OPERAT DE PERSOANĂ FIZICĂ.</p>
            <div className="flex gap-8">
              <span className="flex items-center gap-2 italic">📍 București, România</span>
              <a href="mailto:hello@discounter.ro" className="text-gray-900 hover:text-green-600 transition underline underline-offset-4">
                hello@discounter.ro
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
