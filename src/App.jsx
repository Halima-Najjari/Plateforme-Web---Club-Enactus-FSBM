// src/App.jsx
import React, { useState } from "react";
import "./index.css";
import {
  clubInfo,
  responsabilites,
  accessibiliteAxes,
  footerLinks,
  evenementsClub,
} from "./data";

// ================= FONCTIONS UTILITAIRES =================
function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("fr-MA", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

// ================= COMPOSANT EVENTS (Placé avant App) =================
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
                  {/* Utilisation de la fonction formatDate ici */}
                  <span>📅 {formatDate(event.date)}</span>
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
function Joindre() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    studyYear: "",
    field: "",
    motivation: "",
    skills: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Formulaire soumis:", formData);
  };
  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold text-center mb-4 text-gray-800">
          Rejoindre Enactus FSBM
        </h1>
        <p className="text-xl text-center text-gray-600 mb-12 max-w-3xl mx-auto">
          Devenez membre de notre club et contribuez à créer un impact social
          positif
        </p>

        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="firstName"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Prénom *
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-enactus-primary focus:border-transparent"
                  placeholder="Votre prénom"
                />
              </div>
              <div>
                <label
                  htmlFor="lastName"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Nom *
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-enactus-primary focus:border-transparent"
                  placeholder="Votre nom"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-enactus-primary focus:border-transparent"
                  placeholder="votre.email@example.com"
                />
              </div>
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Téléphone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-enactus-primary focus:border-transparent"
                  placeholder="+212 6XX XXX XXX"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="studyYear"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Année d'études *
                </label>
                <select
                  id="studyYear"
                  name="studyYear"
                  value={formData.studyYear}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-enactus-primary focus:border-transparent"
                >
                  <option value="">Sélectionnez votre année</option>
                  <option value="1">1ère année</option>
                  <option value="2">2ème année</option>
                  <option value="3">3ème année</option>
                  <option value="4">4ème année</option>
                  <option value="5">5ème année</option>
                  <option value="6">6ème année</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="field"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Filière *
                </label>
                <input
                  type="text"
                  id="field"
                  name="field"
                  value={formData.field}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-enactus-primary focus:border-transparent"
                  placeholder="Ex: Génie Informatique, Biologie, Chimie..."
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="motivation"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Pourquoi voulez-vous rejoindre Enactus FSBM ? *
              </label>
              <textarea
                id="motivation"
                name="motivation"
                value={formData.motivation}
                onChange={handleChange}
                required
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                placeholder="Partagez votre motivation et ce que vous espérez apporter au club..."
              />
            </div>

            <div>
              <label
                htmlFor="skills"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Compétences particulières
              </label>
              <textarea
                id="skills"
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                placeholder="Ex: Design, Programmation, Communication, Gestion de projet..."
              />
            </div>

            <button
              type="submit"
              className="w-full bg-enactus-primary text-enactus-secondary py-4 rounded-lg font-bold text-lg hover:bg-amber-400 transition-colors duration-300 transform hover:scale-[1.02]"
            >
              Envoyer ma candidature
            </button>
          </form>
        </div>

        <div className="mt-12 text-center">
          <div className="bg-amber-50 rounded-2xl p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold mb-4 text-gray-800">
              Pourquoi nous rejoindre ?
            </h3>
            <ul className="text-left text-gray-600 space-y-3">
              <li className="flex items-start">
                <svg
                  className="w-6 h-6 mr-3 text-enactus-primary flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span>
                  Développez vos compétences en entrepreneuriat et leadership
                </span>
              </li>
              <li className="flex items-start">
                <svg
                  className="w-6 h-6 mr-3 text-enactus-primary flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span>Travaillez sur des projets à impact social réel</span>
              </li>
              <li className="flex items-start">
                <svg
                  className="w-6 h-6 mr-3 text-enactus-primary flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span>
                  Rencontrez des personnes passionnées et créez un réseau
                </span>
              </li>
              <li className="flex items-start">
                <svg
                  className="w-6 h-6 mr-3 text-enactus-primary flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span>
                  Participez à des compétitions nationales et internationales
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

// ================= COMPOSANT PRINCIPAL APP =================
function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* 1. ZONE NAVBAR */}
      <nav className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="text-xl font-black text-amber-500 tracking-wider">
            ENACTUS FSBM
          </div>
          <div className="flex space-x-6 text-sm font-semibold text-gray-600">
            <a href="#accueil" className="text-amber-500">
              Accueil
            </a>
            <a href="#evenements" className="hover:text-amber-500 transition">
              Événements
            </a>
            <a href="#" className="hover:text-amber-500 transition">
              Notre Équipe
            </a>
            <a href="#joindre" className="hover:text-amber-500 transition">
              Joindre notre équipe
            </a>
          </div>
        </div>
      </nav>
      {/* 2. ZONE BANNIÈRE / HÉRO */}
      <header
        id="accueil"
        className="bg-gradient-to-b from-amber-50 to-white py-16 px-6 text-center"
      >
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

        {/* ================= SECTION RESPONSABILITÉS ================= */}
        <section id="responsabilites" className="mt-16 scroll-mt-20">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold text-slate-900">
              Nos Responsabilités & Missions
            </h2>
            <p className="text-slate-500 mt-2">
              Ce sur quoi s'engage Enactus FSBM au quotidien
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {responsabilites.map((item, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:border-amber-200 transition duration-300"
              >
                <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-lg flex items-center justify-center font-bold text-lg mb-4">
                  0{index + 1}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  {item.titre}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ================= SECTION ACCESSIBILITÉ ================= */}
        <section
          id="accessibilite"
          className="mt-16 bg-gradient-to-r from-amber-500 to-amber-600 text-white p-8 rounded-2xl shadow-md scroll-mt-20"
        >
          <div className="max-w-3xl">
            <h2 className="text-3xl font-extrabold mb-4">
              Accessibilité & Ouverture
            </h2>
            <p className="text-amber-50 text-base leading-relaxed mb-8">
              Parce que l'entrepreneuriat social doit être accessible à tous,
              nous veillons à ce que nos actions profitent à l'ensemble des
              étudiants de la faculté.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              {accessibiliteAxes.map((axe, index) => (
                <div
                  key={index}
                  className="bg-amber-600/30 backdrop-blur-sm p-5 rounded-xl border border-amber-400/20"
                >
                  <h3 className="font-bold text-lg text-white mb-2">
                    {axe.titre}
                  </h3>
                  <p className="text-amber-100 text-sm leading-relaxed">
                    {axe.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <div id="joindre" className="scroll-mt-20 mb-12">
        <Joindre />
      </div>

      {/* ================= FOOTER ================= */}
      <footer className="bg-slate-900 text-slate-400 text-sm border-t border-slate-800 mt-auto">
        <div className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <span className="text-white font-black text-lg tracking-wider">
              ENACTUS FSBM
            </span>
            <p className="text-xs text-slate-500">
              © 2026 Enactus FSBM. Tous droits réservés.
              <br />
              Mini-projet universitaire - Semestre 4.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-3 uppercase tracking-wider text-xs">
              Suivez-nous
            </h4>
            <div className="flex space-x-4">
              {footerLinks.reseaux.map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  className="hover:text-amber-400 transition duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-white font-bold uppercase tracking-wider text-xs">
              Contact & Localisation
            </h4>
            <p className="text-xs leading-relaxed">
              <span className="text-slate-200 font-medium">Email:</span>{" "}
              {footerLinks.contacts.email} <br />
              <span className="text-slate-200 font-medium">Siège:</span>{" "}
              {footerLinks.contacts.adresse}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
