"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Database, Lock, Mail, ShieldCheck, UserCheck } from "lucide-react";
import Link from "next/link";

// Reutilizăm structura de la Termeni pentru consistență
const PrivacySection = ({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) => (
  <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
    <div className="flex items-center gap-3 mb-4">
      <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">{icon}</div>
      <h2 className="text-2xl font-black text-gray-900 italic">{title}</h2>
    </div>
    <div className="text-gray-600 leading-relaxed space-y-4 pl-11">{children}</div>
  </motion.div>
);

export default function PrivacyPolicy() {
  return (
    <div className="bg-[#F8FAF8] min-h-screen font-sans text-gray-900">
      {/* --- NAV --- */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-blue-100">
        <div className="flex justify-between items-center py-4 px-8 max-w-7xl mx-auto">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
            <img src="https://i.postimg.cc/8zMckT7q/logo-Discounter.png" alt="Logo" className="h-8 w-auto" />
          </Link>
          <Link href="/" className="flex items-center gap-2 text-sm font-bold text-blue-600">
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
              className="inline-block bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-xs font-bold mb-4"
            >
              Protecția Datelor (GDPR)
            </motion.span>
            <h1 className="text-4xl md:text-5xl font-black italic mb-4">Politica de Confidențialitate</h1>
            <p className="text-gray-500 font-medium">Ultima actualizare: 28 Ianuarie 2026</p>
          </div>

          <div className="bg-white rounded-[3rem] p-8 md:p-16 shadow-sm border border-blue-50">
            <PrivacySection title="1. Introducere" icon={<ShieldCheck size={20} />}>
              <p>
                Prezenta Politică descrie modul în care datele personale sunt colectate, utilizate și protejate în cadrul aplicației{" "}
                <strong>Discounter</strong>, administrată de o persoană fizică în scopul testării conceptului MVP.
              </p>
            </PrivacySection>

            <PrivacySection title="2. Date colectate" icon={<Database size={20} />}>
              <div className="grid md:grid-cols-2 gap-6 mt-4">
                <div className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100">
                  <h4 className="font-bold text-blue-900 mb-2 text-sm">Date furnizate direct:</h4>
                  <ul className="text-sm space-y-1 list-disc ml-4">
                    <li>Adresă de email</li>
                    <li>Nume și prenume (opțional)</li>
                    <li>Date business (nume, locație, descriere)</li>
                  </ul>
                </div>
                <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                  <h4 className="font-bold text-gray-900 mb-2 text-sm">Date colectate automat:</h4>
                  <ul className="text-sm space-y-1 list-disc ml-4">
                    <li>Adresa IP</li>
                    <li>Tip dispozitiv și sistem operare</li>
                    <li>Date de utilizare (click-uri, vizualizări)</li>
                  </ul>
                </div>
              </div>
            </PrivacySection>

            <PrivacySection title="3. Scopul și Temeiul legal" icon={<UserCheck size={20} />}>
              <p>
                Utilizăm datele pentru crearea conturilor, funcționarea tehnică a aplicației și afișarea campaniilor relevante. Temeiul
                legal include:
              </p>
              <ul className="list-disc ml-4 space-y-2">
                <li>
                  <strong>Consimțământul</strong> dumneavoastră la crearea contului;
                </li>
                <li>
                  <strong>Executarea serviciului</strong> (furnizarea ofertelor);
                </li>
                <li>
                  <strong>Interesul legitim</strong> pentru optimizarea funcționării MVP-ului.
                </li>
              </ul>
            </PrivacySection>

            <PrivacySection title="4. Stocarea și Partajarea datelor" icon={<Lock size={20} />}>
              <p>
                Datele sunt stocate în sisteme securizate de tip <strong>cloud</strong> pe durata existenței contului sau până la
                solicitarea ștergerii acestuia.
              </p>
              <p className="italic">
                <strong>Nu vindem datele dumneavoastră.</strong> Acestea pot fi partajate doar cu furnizori tehnici (hosting, analytics) sau
                autorități publice dacă legea o impune.
              </p>
            </PrivacySection>

            <PrivacySection title="5. Drepturile utilizatorilor" icon={<UserCheck size={20} />}>
              <p>Conform GDPR, beneficiați de următoarele drepturi:</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm font-bold text-center">
                {["Acces", "Rectificare", "Ștergere", "Restricționare", "Portabilitate", "Retragere consimțământ"].map((d) => (
                  <div key={d} className="border border-gray-100 py-2 rounded-xl bg-gray-50/50">
                    {d}
                  </div>
                ))}
              </div>
            </PrivacySection>

            <PrivacySection title="6. Datele minorilor" icon={<ShieldCheck size={20} />}>
              <p className="bg-red-50 p-4 rounded-2xl border border-red-100 text-red-800">
                Aplicația nu este destinată și nu colectează cu bună știință date de la persoane sub vârsta de <strong>18 ani</strong> (sau
                14 ani cu acord parental conform termenilor).
              </p>
            </PrivacySection>

            <PrivacySection title="7. Contact" icon={<Mail size={20} />}>
              <p>Pentru orice solicitare privind datele personale (inclusiv ștergerea contului), ne puteți contacta la adresa de email:</p>
              <a
                href="mailto:hello@discounter.ro"
                className="inline-block bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200"
              >
                hello@discounter.ro
              </a>
            </PrivacySection>
          </div>

          <div className="mt-12 text-center text-gray-400 text-sm">
            <p>© 2026 Discounter App. Confidențialitatea ta este prioritatea noastră.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
