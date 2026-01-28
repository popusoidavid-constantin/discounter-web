"use client";

import { motion } from "framer-motion";
import { ArrowLeft, FileText, Gavel, Info, ShieldCheck } from "lucide-react";
import Link from "next/link";

const LegalSection = ({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) => (
  <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
    <div className="flex items-center gap-3 mb-4">
      <div className="p-2 bg-green-100 text-green-600 rounded-lg">{icon}</div>
      <h2 className="text-2xl font-black text-gray-900 italic">{title}</h2>
    </div>
    <div className="text-gray-600 leading-relaxed space-y-4 pl-11">{children}</div>
  </motion.div>
);

export default function TermsPage() {
  return (
    <div className="bg-[#F8FAF8] min-h-screen font-sans text-gray-900">
      {/* --- NAV SIMPLIFICAT --- */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-green-100">
        <div className="flex justify-between items-center py-4 px-8 max-w-7xl mx-auto">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
            <img src="https://i.postimg.cc/8zMckT7q/logo-Discounter.png" alt="Logo" className="h-8 w-auto" />
          </Link>
          <Link href="/" className="flex items-center gap-2 text-sm font-bold text-green-600">
            <ArrowLeft size={16} /> Înapoi la site
          </Link>
        </div>
      </nav>

      <main className="pt-32 pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          {/* --- HEADER --- */}
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="inline-block bg-green-100 text-green-700 px-4 py-1 rounded-full text-xs font-bold mb-4"
            >
              Versiunea 1.0 (MVP)
            </motion.span>
            <h1 className="text-4xl md:text-5xl font-black italic mb-4">Termeni și Condiții</h1>
            <p className="text-gray-500 font-medium">Ultima actualizare: 28 Ianuarie 2026</p>
          </div>

          <div className="bg-white rounded-[3rem] p-8 md:p-16 shadow-sm border border-green-50">
            <LegalSection title="1. Informații generale" icon={<Info size={20} />}>
              <p>
                Prezenta aplicație mobilă <strong>„Discounter”</strong> este operată de o persoană fizică, în cadrul unui proiect aflat în
                fază de testare și dezvoltare (MVP – Minimum Viable Product).
              </p>
              <p>
                Aplicația are rolul de a facilita publicarea și promovarea unor campanii de discount realizate de către business-uri
                independente și revendicarea acestora de către utilizatori finali. Prin utilizarea Aplicației, confirmați acceptarea
                integrală a acestor termeni.
              </p>
            </LegalSection>

            <LegalSection title="2. Definiții" icon={<FileText size={20} />}>
              <ul className="list-disc space-y-2 ml-4">
                <li>
                  <strong>Operator</strong> – persoana fizică ce administrează aplicația.
                </li>
                <li>
                  <strong>Utilizator</strong> – orice persoană care folosește aplicația.
                </li>
                <li>
                  <strong>Client</strong> – utilizator care revendică discount-uri.
                </li>
                <li>
                  <strong>Business</strong> – entitate care publică campanii.
                </li>
                <li>
                  <strong>Aplicația</strong> – software-ul mobil Discounter.
                </li>
              </ul>
            </LegalSection>

            <LegalSection title="3. Natura serviciului" icon={<ShieldCheck size={20} />}>
              <p className="bg-orange-50 p-4 rounded-2xl border border-orange-100 text-orange-800 font-medium">
                ⚠️ Operatorul nu este parte a relației comerciale dintre client și business.
              </p>
              <p>
                Operatorul nu vinde produse, nu oferă servicii comerciale, nu procesează plăți și nu garantează onorarea ofertelor de către
                parteneri. Platforma este doar un mediu digital de afișare.
              </p>
            </LegalSection>

            <LegalSection title="4. Eligibilitate și Cont" icon={<Gavel size={20} />}>
              <p>
                Utilizarea este permisă persoanelor de peste <strong>14 ani</strong> care furnizează date reale. Utilizatorul este singurul
                responsabil pentru păstrarea confidențialității contului și pentru toate acțiunile efectuate din acesta.
              </p>
              <p>Business-urile declară pe proprie răspundere că au dreptul legal de a oferi discounturile promovate.</p>
            </LegalSection>

            <LegalSection title="5. Reguli de utilizare" icon={<ShieldCheck size={20} />}>
              <h4 className="font-bold text-gray-800">Pentru Business-uri:</h4>
              <p>Sunt exclusiv responsabile pentru conținutul campaniilor, valabilitatea ofertelor și onorarea acestora la locație.</p>

              <h4 className="font-bold text-gray-800 mt-4">Pentru Clienți:</h4>
              <p>
                Înțeleg că discountul depinde de termenii business-ului. Este interzis abuzul de sistem sau crearea de conturi multiple
                pentru fraudarea ofertelor.
              </p>
            </LegalSection>

            <LegalSection title="6. Limitarea răspunderii" icon={<Info size={20} />}>
              <p>
                Aplicația este furnizată <strong>„așa cum este” (as-is)</strong>. Operatorul nu este responsabil pentru pierderi financiare,
                refuzul unui discount la locație, calitatea produselor sau erori tehnice ce pot apărea pe parcursul fazei de testare (MVP).
              </p>
            </LegalSection>

            <LegalSection title="7. Proprietate Intelectuală" icon={<FileText size={20} />}>
              <p>
                Codul sursă, designul și elementele vizuale ale Discounter aparțin Operatorului. Business-urile acordă dreptul neexclusiv de
                afișare a logo-urilor și materialelor promoționale în scopul funcționării aplicației.
              </p>
            </LegalSection>

            <LegalSection title="8. Modificări și Lege" icon={<Gavel size={20} />}>
              <p>
                Având în vedere natura de MVP, Operatorul poate modifica aplicația sau întrerupe serviciul oricând, fără notificare
                prealabilă. Acești termeni sunt guvernați de <strong>legea română</strong>.
              </p>
            </LegalSection>
          </div>

          {/* --- FOOTER SIMPLU --- */}
          <div className="mt-12 text-center text-gray-400 text-sm">
            <p>© 2026 Discounter App. Toate drepturile rezervate.</p>
            <p className="mt-2">Contact legal: legal@discounter.app</p>
          </div>
        </div>
      </main>
    </div>
  );
}
