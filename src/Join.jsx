import { useState } from "react";

const Join = () => {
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
    alert(
      "Merci pour votre intérêt ! Votre candidature a été envoyée avec succès.",
    );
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
};

export default Join;
