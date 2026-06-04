// src/data.js
import younesImg from './PHOTOS/younes.png';
import maryamImg from './PHOTOS/maryam.png';
import wiamImg from './PHOTOS/wiam.png';
import ammarImg from './PHOTOS/ammar.png';
import hindImg from './PHOTOS/hind.png';
import abdelwadoudImg from './PHOTOS/abdelwadoud.png';
import basmaImg from './PHOTOS/basma.png';
import imaneImg from './PHOTOS/imane.png';

export const clubInfo = {
    name: "Enactus FSBM",
    slogan: "Entreprendre pour Agir, s'unir pour un impact durable",
    description: "Enactus FSBM est un club d'entrepreneuriat social de la Faculté des Sciences Ben M'Sik. Nous rassemblons des étudiants passionnés qui utilisent l'innovation économique pour répondre aux défis sociaux et environnementaux de notre communauté."
};

export const membresBureau = [
    { id: 1, name: "Younes TAOUMI", role: "Team Leader", image: younesImg },
    { id: 2, name: "Maryam BADRI", role: "Vice Team Leader", image: maryamImg },
    { id: 3, name: "Wiam ABOUTARA BELRHITI", role: "Vice President Project", image: wiamImg },
    { id: 4, name: "Ammar MASSAOUDI", role: "Communication Manager", image: ammarImg },
    { id: 5, name: "Hind ZAKY", role: "Human Ressources Manager", image: hindImg },
    { id: 6, name: "Abdelwadoud EL BAROUJI", role: "Treasurer", image: abdelwadoudImg },
    { id: 7, name: "Basma JAWHAR", role: "Event Manager", image: basmaImg },
    { id: 8, name: "Imane OUAZZANI CHAHDI", role: "Head of partnerships", image: imaneImg }
];
/* salma */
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

/* hanane */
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
        { name: "LinkedIn", url: "https://www.linkedin.com/company/enactusfsbm/" },
        { name: "Instagram", url: "https://www.instagram.com/3nac1us.fsbm?igsh=NGx4b2kwczRoam9l" },
        { name: "Facebook", url: "https://www.facebook.com/share/1DxmMbfaB5/" }
    ],
    contacts: {
        email: "enactus.fsbm.contact@gmail.com",
        adresse: "Faculté des Sciences Ben M'Sik, Casablanca"
    }
};