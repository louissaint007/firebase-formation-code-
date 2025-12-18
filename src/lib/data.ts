import { PlaceHolderImages } from './placeholder-images';
import type { Course, Testimonial, User } from './types';

const findImage = (id: string) => {
  const image = PlaceHolderImages.find((img) => img.id === id);
  if (!image) {
    throw new Error(`Placeholder image with id "${id}" not found.`);
  }
  return image;
};

export const courses: Course[] = [
  {
    id: 'dev-web-complet',
    title: 'Formation Complète Développeur Web',
    description: 'Devenez un développeur web full-stack en partant de zéro. Apprenez HTML, CSS, JavaScript, React, Node.js et plus encore.',
    longDescription: `Cette formation est conçue pour les débutants complets et vous guidera pas à pas dans le monde du développement web. Vous apprendrez à construire des sites web et des applications web interactives et professionnelles. Le programme est axé sur la pratique avec de nombreux projets pour construire votre portfolio.`,
    targetAudience: 'Les débutants passionnés par la technologie, les personnes en reconversion professionnelle, et ceux qui veulent créer leurs propres projets web.',
    learningOutcomes: [
      'Maîtriser HTML5 et CSS3 pour créer des pages web structurées et stylées.',
      'Programmer en JavaScript et manipuler le DOM.',
      'Construire des applications web modernes avec React.',
      'Développer des serveurs et des APIs avec Node.js et Express.',
      'Gérer des bases de données.',
    ],
    thumbnail: findImage('course-dev-web'),
    modules: [
      {
        id: 'module-1-intro',
        title: 'Module 1: Introduction au Web',
        lessons: [
          {
            id: 'lesson-1-1',
            title: 'Comment fonctionne Internet ?',
            videoUrl: findImage('video-placeholder').imageUrl,
            content: `<h3>Comprendre les bases</h3><p>Dans cette leçon, nous allons démystifier le fonctionnement d'Internet. Nous aborderons les notions de client, serveur, protocole HTTP, adresses IP et DNS. C'est la base indispensable pour tout développeur web.</p>`,
            resources: [{ name: 'Glossaire des termes web', url: '#' }],
          },
          {
            id: 'lesson-1-2',
            title: 'Les outils du développeur',
            videoUrl: findImage('video-placeholder').imageUrl,
            content: `<p>Découvrez les outils essentiels que nous utiliserons tout au long de la formation : l'éditeur de code (VS Code), le terminal, et le navigateur et ses outils de développement.</p>`,
            resources: [{ name: 'Liens de téléchargement', url: '#' }],
          },
        ],
      },
      {
        id: 'module-2-html-css',
        title: 'Module 2: HTML5 & CSS3',
        lessons: [
          {
            id: 'lesson-2-1',
            title: 'Les bases de HTML',
            videoUrl: findImage('video-placeholder').imageUrl,
            content: `<p>Apprenez à structurer une page web avec HTML. Nous verrons les balises les plus importantes, la sémantique et comment créer un document HTML valide.</p>`,
            resources: [{ name: 'Référence des balises HTML', url: '#' }],
          },
          {
            id: 'lesson-2-2',
            title: 'Styliser avec CSS',
            videoUrl: findImage('video-placeholder').imageUrl,
            content: `<p>Donnez vie à vos pages web avec CSS. Nous aborderons les sélecteurs, les propriétés de base, le modèle de boîtes (box model) et les couleurs.</p>`,
            resources: [],
          },
        ],
      },
    ],
  },
  {
    id: 'marketing-digital',
    title: 'Les Clés du Marketing Digital',
    description: 'Attirez plus de clients et développez votre présence en ligne grâce aux stratégies de marketing digital.',
    longDescription: `Ce cours pratique vous enseigne les fondamentaux du marketing en ligne. Vous apprendrez à utiliser les réseaux sociaux, le référencement (SEO), la publicité en ligne et l'emailing pour atteindre vos objectifs commerciaux.`,
    targetAudience: 'Entrepreneurs, commerçants, et toute personne souhaitant promouvoir un produit ou service en ligne.',
    learningOutcomes: [
        'Définir une stratégie de marketing digital efficace.',
        'Optimiser un site web pour les moteurs de recherche (SEO).',
        'Créer et gérer des campagnes publicitaires sur les réseaux sociaux.',
        'Construire une liste de contacts et mener des campagnes d\'emailing.',
    ],
    thumbnail: findImage('course-marketing'),
    modules: [
      {
        id: 'module-1-strat',
        title: 'Module 1: Stratégie Digitale',
        lessons: [
          {
            id: 'lesson-1-1',
            title: 'Définir ses objectifs et sa cible',
            videoUrl: findImage('video-placeholder').imageUrl,
            content: `<p>Une bonne stratégie commence par une vision claire. Apprenez à définir des objectifs SMART et à identifier précisément votre client idéal (persona).</p>`,
            resources: [{ name: 'Template de Persona', url: '#' }],
          },
        ],
      },
    ],
  },
  {
    id: 'design-graphique',
    title: 'Introduction au Design Graphique',
    description: 'Apprenez les principes fondamentaux du design et créez des visuels percutants pour vos projets.',
    longDescription: `Ce cours est une introduction complète aux concepts clés du design graphique. Vous explorerez la théorie des couleurs, la typographie, la composition et apprendrez à utiliser des outils de design pour créer des logos, des affiches et des visuels pour le web.`,
    targetAudience: 'Les débutants créatifs, les marketeurs souhaitant améliorer leurs visuels, les développeurs voulant comprendre le design.',
    learningOutcomes: [
        'Comprendre et appliquer les principes de la composition visuelle.',
        'Choisir des palettes de couleurs harmonieuses et efficaces.',
        'Associer des typographies pour une lisibilité et un impact maximum.',
        'Créer des designs simples et professionnels.',
    ],
    thumbnail: findImage('course-design'),
    modules: [
        {
            id: 'module-1-principes',
            title: 'Module 1: Les Principes du Design',
            lessons: [
                {
                    id: 'lesson-1-1',
                    title: 'Composition et Équilibre',
                    videoUrl: findImage('video-placeholder').imageUrl,
                    content: `<p>Découvrez comment arranger les éléments sur une page pour guider l'œil et transmettre un message clair. Nous parlerons de la règle des tiers, de la symétrie et de l'asymétrie.</p>`,
                    resources: [],
                },
            ],
        },
    ]
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 'testimonial-1',
    name: 'Jean-Marc Toussaint',
    role: 'Étudiant en reconversion',
    avatar: findImage('avatar-1'),
    quote: 'La formation est très claire et bien structurée. J\'ai pu apprendre à mon rythme et le formateur est toujours disponible pour répondre aux questions. Je me sens enfin prêt à postuler pour mon premier emploi de développeur !',
  },
  {
    id: 'testimonial-2',
    name: 'Stéphanie Dubois',
    role: 'Entrepreneure',
    avatar: findImage('avatar-2'),
    quote: 'Grâce à Lakou Online, j\'ai compris comment fonctionne le marketing digital. J\'ai appliqué les conseils à ma petite entreprise et j\'ai vu mes ventes augmenter en quelques semaines. C\'est incroyable !',
  },
  {
    id: 'testimonial-3',
    name: 'David Pierre',
    role: 'Artiste amateur',
    avatar: findImage('avatar-3'),
    quote: 'Je ne pensais pas pouvoir créer des visuels aussi professionnels. Ce cours de design m\'a ouvert les yeux et m\'a donné confiance en mes capacités créatives. Un grand merci !',
  },
];

export const users: User[] = [
  {
    id: 'user-1',
    name: 'Jean-Marc Toussaint',
    email: 'jm.toussaint@example.com',
    avatar: findImage('avatar-1'),
    courses: ['dev-web-complet'],
  },
  {
    id: 'user-2',
    name: 'Stéphanie Dubois',
    email: 's.dubois@example.com',
    avatar: findImage('avatar-2'),
    courses: ['marketing-digital', 'design-graphique'],
  },
    {
    id: 'user-3',
    name: 'David Pierre',
    email: 'd.pierre@example.com',
    avatar: findImage('avatar-3'),
    courses: ['design-graphique'],
  },
];
