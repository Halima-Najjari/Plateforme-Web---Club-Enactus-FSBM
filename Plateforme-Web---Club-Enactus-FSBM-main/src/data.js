// src/data.js

export const clubInfo = {
    name: "Enactus FSBM",
    slogan: "Entreprendre pour Agir, s'unir pour un impact durable",
    description: "Enactus FSBM est un club d'entrepreneuriat social de la Faculté des Sciences Ben M'Sik. Nous rassemblons des étudiants passionnés qui utilisent l'innovation économique pour répondre aux défis sociaux et environnementaux de notre communauté."
};

export const membresBureau = [
    { id: 1, name: "Asmaa", role: "Vice-Présidente", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150" },
    { id: 2, name: "Halima", role: "Présidente", image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=150" },
    { id: 3, name: "Salma", role: "Trésorière", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150" },
    { id: 4, name: "Marwa", role: "Responsable Marketing", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150" },
    { id: 5, name: "Hanan", role: "Chef de Projet Social", image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=150" }
];
/*salma*/

export const evenementsClub = [{
        id: 1,
        title: "Workshop Idéation S4",
        date: "18 Mai 2026",
        status: "A venir",
        desc: "Atelier intensif pour brainstormer et trouver des idées de projets sociaux innovants pour la faculté."
    },
    {
        id: 2,
        title: "Bootcamp Entrepreneuriat",
        date: "05 Avril 2026",
        status: "Passe",
        desc: "Formation sur le Business Model Canvas et la création d'entreprises sociales autonomes."
    },
    {
        id: 3,
        title: "Action Terrain - Collecte Éco",
        date: "12 Mars 2026",
        status: "Passe",
        desc: "Sensibilisation et mise en place de bacs de recyclage au sein de la FSBM Casablanca."
    }
];
/*Hanane*/

export const responsabilites = [{
        titre: "Innovation Sociale",
        description: "Créer des solutions durables pour répondre aux défis économiques, sociaux et environnementaux de notre communauté."
    },
    {
        titre: "Développement des Compétences",
        description: "Formé les étudiants au leadership, à la gestion de projet et à l'esprit d'entreprise."
    },
    {
        titre: "Impact Communautaire",
        description: "Accompagner les populations locales à travers des projets générateurs de revenus et d'autonomie."
    }
];

export const accessibiliteAxes = [{
        titre: "Inclusion & Diversité",
        description: "Le club est ouvert à tous les étudiants de la FSBM, sans distinction de filière ou de niveau. Chaque idée compte."
    },
    {
        titre: "Partage de Ressources",
        description: "Mise à disposition de formations gratuites, de workshops pratiques et d'outils collaboratifs pour tous nos membres."
    }
];

export const footerLinks = {
    reseaux: [
        { name: "LinkedIn", url: "#" },
        { name: "Instagram", url: "#" },
        { name: "GitHub", url: "#" }
    ],
    contacts: {
        email: "enactus.fsbm.contact@gmail.com",
        adresse: "Faculté des Sciences Ben M'Sik, Casablanca"
    }
}