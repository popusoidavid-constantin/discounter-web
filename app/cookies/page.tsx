"use client";

import { motion } from "framer-motion";
import { ArrowLeft, BarChart3, Cookie, Info, ShieldCheck } from "lucide-react";
import Link from "next/link";

const CookieSection = ({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) => (
  <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
    <div className="flex items-center gap-3 mb-4">
      <div className="p-2 bg-yellow-100 text-yellow-600 rounded-lg">{icon}</div>
      <h2 className="text-2xl font-black text-gray-900 italic">{title}</h2>
    </div>
    <div className="text-gray-600 leading-relaxed space-y-4 pl-11">{children}</div>
  </motion.div>
);

export default function CookiesPage() {
  return (
    <div className="bg-[#F8FAF8] min-h-screen font-sans text-gray-900">
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-yellow-100">
        <div className="flex justify-between items-center py-4 px-8 max-w-7xl mx-auto">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
            <img src="https://i.postimg.cc/8zMckT7q/logo-Discounter.png" alt="Logo" className="h-8 w-auto" />
          </Link>
          <Link href="/" className="flex items-center gap-2 text-sm font-bold text-yellow-600">
            <ArrowLeft size={16} /> Înapoi la site
          </Link>
        </div>
      </nav>

      <main className="pt-32 pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="inline-block bg-yellow-100 text-yellow-700 px-4 py-1 rounded-full text-xs font-bold mb-4"
            >
              Transparență Totală
            </motion.span>
            <h1 className="text-4xl md:text-5xl font-black italic mb-4">Politica de Cookie-uri</h1>
            <p className="text-gray-500 font-medium">Ultima actualizare: 28 Ianuarie 2026</p>
          </div>

          <div className="bg-white rounded-[3rem] p-8 md:p-16 shadow-sm border border-yellow-50">
            <CookieSection title="1. Ce sunt cookie-urile?" icon={<Cookie size={20} />}>
              <p>
                Cookie-urile sunt fișiere text de mici dimensiuni stocate pe dispozitivul tău (computer, telefon, tabletă) atunci când
                accesezi un site web. Acestea permit site-ului să recunoască dispozitivul și să rețină anumite informații despre
                preferințele sau acțiunile tale.
              </p>
            </CookieSection>

            <CookieSection title="2. Cum le folosim?" icon={<BarChart3 size={20} />}>
              <p>
                Pe site-ul <strong>Discounter</strong>, folosim un număr minim de cookie-uri. Singura utilizare activă este cea de **Analiză
                și Statistică**.
              </p>
              <div className="bg-yellow-50 p-6 rounded-2xl border border-yellow-100 space-y-4">
                <h4 className="font-bold text-yellow-900 flex items-center gap-2">Google Analytics</h4>
                <p className="text-sm text-yellow-800">
                  Folosim acest instrument pentru a înțelege cum interacționează vizitatorii cu site-ul nostru (ex: ce pagini sunt cele mai
                  vizitate, cât timp petrece un utilizator pe pagină).
                </p>
                <ul className="text-xs text-yellow-700 list-disc ml-4 space-y-1">
                  <li>Informațiile colectate sunt anonimizate (nu te putem identifica personal).</li>
                  <li>Ne ajută să îmbunătățim experiența utilizatorului în faza de MVP.</li>
                </ul>
              </div>
            </CookieSection>

            <CookieSection title="3. Cookie-uri de Terță Parte" icon={<ShieldCheck size={20} />}>
              <p>
                Deoarece folosim Google Analytics, un serviciu furnizat de Google Inc., aceștia pot plasa propriile cookie-uri pentru a
                colecta date despre traficul pe acest site. Controlul acestor date aparține politicilor de confidențialitate ale Google.
              </p>
            </CookieSection>

            <CookieSection title="4. Cum poți controla cookie-urile?" icon={<Info size={20} />}>
              <p>Poți alege să ștergi sau să blochezi cookie-urile direct din setările browserului tău (Chrome, Safari, Firefox etc.).</p>
              <p className="font-medium">
                Reține că dezactivarea cookie-urilor de analiză nu va afecta funcționalitatea de bază a site-ului nostru, dar ne va face mai
                dificilă misiunea de a optimiza aplicația pentru tine.
              </p>
            </CookieSection>

            <CookieSection title="5. Contact" icon={<Cookie size={20} />}>
              <p>
                Dacă ai întrebări despre modul în care folosim aceste tehnologii, ne poți scrie la:{" "}
                <strong className="text-gray-900 underline">hello@discounter.ro</strong>.
              </p>
            </CookieSection>
          </div>
        </div>
      </main>
    </div>
  );
}
