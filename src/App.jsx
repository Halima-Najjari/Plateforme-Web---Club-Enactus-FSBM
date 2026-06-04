// src/App.jsx
import React, { useState } from 'react';
import './index.css'; 
import { clubInfo, responsabilites, accessibiliteAxes, footerLinks, evenementsClub, membresBureau } from './data';
import EnactusExperience from './EnactusExperience';
import JoinForm from "./JoinForm";

// Fonction de formatage de date
function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("fr-MA", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function App() {
const [showForm, setShowForm] = useState(false);

// ================= TÂCHE 2 : STATE DE NAVIGATION =================
  const [activeSection, setActiveSection] = useState("accueil");

  return (

  
  <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      
      {/* 1. ZONE NAVBAR */}
      <nav className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="text-xl font-black text-amber-500 tracking-wider">
            ENACTUS FSBM
          </div>
          <div className="flex space-x-6 text-sm font-semibold text-gray-600">
            <a href="#accueil" className="text-amber-500">Accueil</a>
            <a href="#evenements" className="hover:text-amber-500 transition">Événements</a>
            <a href="#responsabilites" className="hover:text-amber-500 transition">Notre Équipe</a>
          </div>
        </div>
      </nav>

      {/* 2. ZONE BANNIÈRE / HÉRO */}
      <header id="accueil" className="bg-gradient-to-b from-amber-50 to-white py-16 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <span className="bg-amber-100 text-amber-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">
            Bienvenue sur notre plateforme 🚀
          </span>
          <h1 className="text-5xl font-black tracking-tight text-gray-950 mt-4 mb-4">
            {clubInfo.name}
          </h1>
          <p className="text-xl text-amber-600 font-medium italic max-w-xl mx-auto mb-6">
            "{clubInfo.slogan}"
          </p>
          <div className="w-24 h-1 bg-amber-500 mx-auto rounded-full"></div>
        </div>
      </header>

      {/* 3. ZONE CONTENU PRINCIPAL */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        
        {/* Section À Propos */}
        <div className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b pb-2">
            À propos de notre Club
          </h2>
          <p className="text-gray-700 leading-relaxed text-lg">
            {clubInfo.description}
          </p>
        </div>
        
        {/* ================= SECTION ÉVÉNEMENTS ================= */}
        <div id="evenements" className="scroll-mt-20 mb-12">
          <Events />
        </div>
        {/* ================= SECTION NOTRE ÉQUIPE (Membres) ================= hna */}
        <section id="responsabilites" className="mt-16 scroll-mt-24">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-gray-900">Notre Bureau Exécutif</h2>
            <p className="text-gray-500 mt-2">Les leaders passionnés derrière Enactus FSBM</p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {membresBureau.map((membre) => (
              <div key={membre.id} className="bg-white border border-gray-100 rounded-2xl p-4 text-center shadow-sm hover:shadow-md transition duration-200">
                <div className="w-24 h-24 mx-auto rounded-full overflow-hidden border-2 border-amber-500 mb-3">
                  <img 
                    src={membre.image} 
                    alt={membre.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-bold text-gray-900 text-base leading-tight">{membre.name}</h3>
                <p className="text-xs text-amber-600 font-medium mt-1 uppercase tracking-wide">{membre.role}</p>
              </div>
            ))}
          </div>
        </section> {/* membre*/}
        {/* ================= SECTION RESPONSABILITÉS ================= */}
        <section id="responsabilites" className="mt-16 scroll-mt-20">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold text-slate-900">Nos Responsabilités & Missions</h2>
            <p className="text-slate-500 mt-2">Ce sur quoi s'engage Enactus FSBM au quotidien</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {responsabilites.map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:border-amber-200 transition duration-300">
                <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-lg flex items-center justify-center font-bold text-lg mb-4">
                  0{index + 1}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{item.titre}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ================= SECTION ACCESSIBILITÉ ================= */}
        <section id="accessibilite" className="mt-16 bg-gradient-to-r from-amber-500 to-amber-600 text-white p-8 rounded-2xl shadow-md scroll-mt-20">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-extrabold mb-4">Accessibilité & Ouverture</h2>
            <p className="text-amber-50 text-base leading-relaxed mb-8">
              Parce que l'entrepreneuriat social doit être accessible à tous, nous veillons à ce que nos actions profitent à l'ensemble des étudiants de la faculté.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              {accessibiliteAxes.map((axe, index) => (
                <div key={index} className="bg-amber-600/30 backdrop-blur-sm p-5 rounded-xl border border-amber-400/20">
                  <h3 className="font-bold text-lg text-white mb-2">{axe.titre}</h3>
                  <p className="text-amber-100 text-sm leading-relaxed">{axe.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      {/*tag*/}

      <EnactusExperience />
      

      <div className="text-center my-12">
  {!showForm ? (
    /* Had l-bouton howa li ghadi yban f l-awal */
    <button
      onClick={() => setShowForm(true)}
      className="bg-[#E69121] text-white px-8 py-4 rounded-xl font-bold text-lg shadow-md hover:bg-amber-600 transition duration-300 transform hover:scale-105"
    >
      Rejoignez-nous 🚀
    </button>
  ) : (
    /* Melli ycliki, ghadi t-biyyen l-formulaire */
    <div className="relative">
      <JoinForm />
      
      {/* Bouton optional ila bgha y-sded l-formulaire rje3 l-lor */}
      <button
        onClick={() => setShowForm(false)}
        className="mt-4 text-sm text-gray-500 hover:text-gray-800 underline transition"
      >
        Annuler et fermer
      </button>
    </div>
  )}
</div>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="bg-slate-900 text-slate-400 text-sm border-t border-slate-800 mt-auto">
        <div className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">
          
          <div className="space-y-3">
            <span className="text-white font-black text-lg tracking-wider">ENACTUS FSBM</span>
            <p className="text-xs text-slate-500">
              © 2026 Enactus FSBM. Tous droits réservés.<br />
              Mini-projet universitaire - Semestre 4.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-3 uppercase tracking-wider text-xs">Suivez-nous</h4>
            <div className="flex space-x-4">
              {footerLinks.reseaux.map((link, index) => (
                <a key={index} href={link.url} className="hover:text-amber-400 transition duration-200">
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-white font-bold uppercase tracking-wider text-xs">Contact & Localisation</h4>
            <p className="text-xs leading-relaxed">
              <span className="text-slate-200 font-medium">Email:</span> {footerLinks.contacts.email} <br />
              <span className="text-slate-200 font-medium">Siège:</span> {footerLinks.contacts.adresse}
            </p>
          </div>

        </div>
      </footer>

    </div>
  );
}

// ================= COMPOSANT EVENTS =================
function Events() {
  const [filter, setFilter] = useState("all");

  const filteredEvents =
    filter === "all"
      ? evenementsClub
      : evenementsClub.filter((e) => e.status === filter);

  return (
    <section className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <h2 className="text-2xl font-bold text-[#0A2240]">
          Événements Enactus
        </h2>

        <div className="flex gap-2">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-1.5 rounded-full text-sm border transition font-medium ${
              filter === "all"
                ? "bg-[#E69121] text-white border-[#E69121]"
                : "bg-white text-gray-500 border-gray-300 hover:bg-gray-50"
            }`}
          >
            Tous
          </button>

          <button
            onClick={() => setFilter("A venir")}
            className={`px-4 py-1.5 rounded-full text-sm border transition font-medium ${
              filter === "A venir"
                ? "bg-[#E69121] text-white border-[#E69121]"
                : "bg-white text-gray-500 border-gray-300 hover:bg-gray-50"
            }`}
          >
            À venir
          </button>

          <button
            onClick={() => setFilter("Passe")}
            className={`px-4 py-1.5 rounded-full text-sm border transition font-medium ${
              filter === "Passe"
                ? "bg-[#E69121] text-white border-[#E69121]"
                : "bg-white text-gray-500 border-gray-300 hover:bg-gray-50"
            }`}
          >
            Passés
          </button>
        </div>
      </div>

      {filteredEvents.length === 0 ? (
        <p className="text-center text-gray-400 py-16">
          Aucun événement trouvé.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredEvents.map((event) => (
            <div
              key={event.id}
              className="bg-white border border-gray-200 rounded-xl p-5 hover:-translate-y-1 transition-transform duration-200 relative overflow-hidden"
            >
              <div
                className={`absolute left-0 top-0 h-full w-1 rounded-l-xl ${
                  event.status === "A venir" ? "bg-[#E69121]" : "bg-gray-400"
                }`}
              />

              <div className="pl-3">
                <span
                  className={`inline-block text-xs font-medium px-3 py-1 rounded-full mb-3 ${
                    event.status === "Passe"
                      ? "bg-[#FFF3E0] text-[#E69121]"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {event.status === "A venir" ? "À venir" : "Passé"}
                </span>

                <h3 className="font-semibold text-[#0A2240] mb-1">
                  {event.title}
                </h3>

                <p className="text-sm text-[#282828] mb-4 leading-relaxed">
                  {event.desc}
                </p>

                <div className="flex flex-col gap-1 text-xs text-gray-400">
                  <span>📅 {event.date}</span>
                  <span>📍 {event.lieu}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default App;