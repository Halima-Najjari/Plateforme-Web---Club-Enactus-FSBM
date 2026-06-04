import React, { useState } from "react";

const JoinForm = () => {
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
    alert("Merci pour votre intérêt ! Votre candidature a été envoyée avec succès. 🎉");
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      studyYear: "",
      field: "",
      motivation: "",
      skills: "",
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-8 md:p-12 max-w-4xl mx-auto my-8">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Prénom & Nom */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="firstName" className="block text-sm font-semibold text-gray-700 mb-2">
              Prénom *
            </label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E69121] focus:border-transparent"
              placeholder="Votre prénom"
            />
          </div>
          <div>
            <label htmlFor="lastName" className="block text-sm font-semibold text-gray-700 mb-2">
              Nom *
            </label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E69121] focus:border-transparent"
              placeholder="Votre nom"
            />
          </div>
        </div>

        {/* Email & Téléphone */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
              Email *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E69121] focus:border-transparent"
              placeholder="votre.email@example.com"
            />
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
              Téléphone
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E69121] focus:border-transparent"
              placeholder="+212 6XX XXX XXX"
            />
          </div>
        </div>

        {/* Année d'études & Filière */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="studyYear" className="block text-sm font-semibold text-gray-700 mb-2">
              Année d'études *
            </label>
            <select
              id="studyYear"
              name="studyYear"
              value={formData.studyYear}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E69121] focus:border-transparent"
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
            <label htmlFor="field" className="block text-sm font-semibold text-gray-700 mb-2">
              Filière *
            </label>
            <input
              type="text"
              id="field"
              name="field"
              value={formData.field}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E69121] focus:border-transparent"
              placeholder="Ex: SMI, SMA, PC..."
            />
          </div>
        </div>

        {/* Motivation */}
        <div>
          <label htmlFor="motivation" className="block text-sm font-semibold text-gray-700 mb-2">
            Pourquoi voulez-vous rejoindre Enactus FSBM ? *
          </label>
          <textarea
            id="motivation"
            name="motivation"
            value={formData.motivation}
            onChange={handleChange}
            required
            rows={4}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E69121] focus:border-transparent resize-none"
            placeholder="Partagez votre motivation..."
          />
        </div>

        {/* Skills */}
        <div>
          <label htmlFor="skills" className="block text-sm font-semibold text-gray-700 mb-2">
            Compétences particulières
          </label>
          <textarea
            id="skills"
            name="skills"
            value={formData.skills}
            onChange={handleChange}
            rows={3}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E69121] focus:border-transparent resize-none"
            placeholder="Ex: Design, Programmation, Communication..."
          />
        </div>

        {/* Bouton d'envoi */}
        <button
          type="submit"
          className="w-full bg-[#E69121] text-white py-4 rounded-lg font-bold text-lg hover:bg-amber-600 transition-colors duration-300 transform hover:scale-[1.01]"
        >
          Envoyer ma candidature
        </button>
      </form>
    </div>
  );
};

export default JoinForm;
