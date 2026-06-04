import React, { useState } from 'react';
import { Lightbulb, Users, Globe, ArrowRight, Heart, Award, ChevronRight, MessageSquare } from 'lucide-react';

export default function EnactusExperience() {
  // 1. Les états (States)
  const [activeProject, setActiveProject] = useState(0);
  const [formData, setFormData] = useState({ name: '', email: '', motivation: '' });
  const [submitted, setSubmitted] = useState(false);

  // 2. Les données des projets
  const projects = [
    {
      title: "EcoDome",
      category: "Environnement",
      description: "Construction de serres bioclimatiques à partir de matériaux recyclés pour aider les agriculteurs locaux.",
      impact: "+15 tonnes de CO2 évitées",
      status: "En incubation"
    },
    {
      title: "TechForAll",
      category: "Éducation",
      description: "Inclusion numérique via des ateliers de formation de code et de bureautique pour les seniors.",
      impact: "120 personnes formées",
      status: "En cours de déploiement"
    },
    {
      title: "BioSavor",
      category: "Agriculture Durable",
      description: "Transformation des invendus alimentaires des marchés en confitures et produits de longue conservation.",
      impact: "500kg de nourriture sauvée",
      status: "Succès Story"
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: '', email: '', motivation: '' });
  };

  // 3. Le rendu HTML/JSX
  return (
    <div className="bg-slate-50 text-slate-800 font-sans selection:bg-yellow-400 selection:text-slate-900">
      
      {/* 2. STATS COMPONENT: L'expérience chiffrée */}
      <section className="max-w-6xl mx-auto py-12 px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: <Users className="text-amber-500" size={32} />, num: "+50", label: "Membres Actifs", desc: "Esprits brillants et engagés" },
            { icon: <Lightbulb className="text-amber-500" size={32} />, num: "4", label: "Projets Viables", desc: "Créés cette année universitaire" },
            { icon: <Globe className="text-amber-500" size={32} />, num: "+2000", label: "Vies Impactées", desc: "Dans nos communautés cibles" }
          ].map((stat, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 flex items-start gap-5 hover:shadow-2xl transition-shadow">
              <div className="p-3 bg-amber-50 rounded-xl">{stat.icon}</div>
              <div>
                <span className="block text-3xl font-black text-slate-950">{stat.num}</span>
                <span className="block font-bold text-lg text-slate-800">{stat.label}</span>
                <span className="block text-sm text-slate-500 mt-1">{stat.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. INTERACTIVE GALLERY: Découverte des Projets */}
      <section id="projets" className="max-w-5xl mx-auto py-16 px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Le Laboratoire d'Innovation</h2>
          <p className="text-slate-600 max-w-xl mx-auto">Cliquez sur nos projets phares pour mesurer l'impact de nos équipes sur le terrain.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col gap-3">
            {projects.map((project, idx) => (
              <button
                key={idx}
                onClick={() => setActiveProject(idx)}
                className={`w-full text-left p-5 rounded-xl transition-all flex items-center justify-between border ${
                  activeProject === idx 
                    ? 'bg-white border-amber-500 shadow-md translate-x-2' 
                    : 'bg-transparent border-slate-200 opacity-70 hover:opacity-100'
                }`}
              >
                <div>
                  <span className="text-xs font-semibold text-amber-600 uppercase tracking-wider block mb-1">{project.category}</span>
                  <span className="text-xl font-bold text-slate-900">{project.title}</span>
                </div>
                <ChevronRight className={`text-amber-500 transition-transform ${activeProject === idx ? 'transform translate-x-1' : ''}`} />
              </button>
            ))}
          </div>

          <div className="lg:col-span-7 bg-white p-8 md:p-10 rounded-3xl shadow-lg border border-slate-100 relative overflow-hidden min-h-[320px] flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full -mr-10 -mt-10"></div>
            <div>
              <span className="inline-block bg-slate-900 text-yellow-400 font-mono text-xs px-2.5 py-1 rounded mb-4 uppercase font-bold">
                {projects[activeProject].status}
              </span>
              <h3 className="text-3xl font-extrabold text-slate-900 mb-4">{projects[activeProject].title}</h3>
              <p className="text-slate-600 text-lg leading-relaxed mb-6">
                "{projects[activeProject].description}"
              </p>
            </div>
            
            <div className="pt-6 border-t border-slate-100 flex items-center justify-between bg-amber-50/50 -mx-8 -mb-8 p-8 rounded-b-3xl">
              <div className="flex items-center gap-2 text-emerald-700 font-bold">
                <Award size={20} />
                <span>Impact Direct :</span>
              </div>
              <span className="text-xl font-black text-slate-900 bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-100">
                {projects[activeProject].impact}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. EXPERIENCE MEMBRE: Les Valeurs Enactus */}
      <section className="bg-slate-900 text-white py-16 px-6 rounded-3xl my-12">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Pourquoi vivre l'expérience Enactus ?</h2>
              <p className="text-slate-400 mb-8 leading-relaxed">
                Être membre Enactus, ce n'est pas seulement ajouter une ligne sur un CV. C'est un incubateur de soft skills, un réseau mondial et la preuve par l'action que l'économie peut servir le bien commun.
              </p>
              <ul className="space-y-4">
                {[
                  "Formations exclusives en Design Thinking et Business Model Social.",
                  "Participation aux compétitions nationales et internationales.",
                  "Accès direct à un réseau d'entrepreneurs chevronnés et de mentors."
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-slate-300">
                    <Heart className="text-yellow-400 shrink-0 mt-1" size={18} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-gradient-to-tr from-amber-500 to-orange-500 p-1 rounded-3xl shadow-2xl">
              <div className="bg-slate-950 p-8 rounded-[22px] text-center">
                <MessageSquare className="text-yellow-400 mx-auto mb-4" size={40} />
                <p className="italic text-lg text-slate-300 mb-6">
                  "Enactus m'a donné la confiance nécessaire pour manager des équipes et pitcher devant des investisseurs avant même d'obtenir mon diplôme."
                </p>
                <span className="block font-bold text-white">Sanaa M.</span>
                <span className="block text-sm text-amber-500">Chef de Projet EcoDome (Alumni 2025)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. USER ENGAGEMENT: Formulaire interactif */}
      <section id="rejoindre" className="max-w-xl mx-auto py-12 px-6">
        <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-slate-100">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-slate-900 mb-2">Prêt à faire bouger les lignes ?</h2>
          <p className="text-center text-slate-500 mb-8">Laisse tes coordonnées, l'équipe RH te recontactera pour la prochaine session d'idéation.</p>
          
          {submitted ? (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-6 rounded-2xl text-center font-medium">
              🎉 Candidature reçue ! Prépare-toi à changer le monde.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Nom complet</label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-slate-50 transition-all" 
                  placeholder="Ex: Youssef Benjelloun"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Adresse Email</label>
                <input 
                  type="email" 
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-slate-50 transition-all" 
                  placeholder="nom@universite.ma"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">En une phrase, pourquoi Enactus ?</label>
                <textarea 
                  required
                  value={formData.motivation}
                  onChange={(e) => setFormData({...formData, motivation: e.target.value})}
                  rows="3"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-slate-50 transition-all resize-none" 
                  placeholder="Quelle cause te tient à cœur ?"
                ></textarea>
              </div>
              <button type="submit" className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold py-4 rounded-xl shadow-md transition-all">
                Envoyer ma candidature
              </button>
            </form>
          )}
        </div>
      </section>

    </div>
  );
}