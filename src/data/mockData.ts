export const navLinks = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'fonctionnalites', label: 'Fonctionnalites' },
  { id: 'stack', label: 'Stack' },
  { id: 'processus', label: 'Processus' },
  { id: 'contact', label: 'Contact' },
];

export const features = [
  {
    id: 'auth',
    title: 'Authentification securisee',
    description:
      'Connexion, inscription et recuperation de mot de passe avec chiffrement des donnees sensibles.',
    icon: 'shield',
    color: '#007BFF',
  },
  {
    id: 'ui',
    title: 'Interface interactive',
    description:
      'Navigation fluide, recherche, filtres et integration de medias pour une experience immersive.',
    icon: 'layers',
    color: '#7B1FA2',
  },
  {
    id: 'push',
    title: 'Notifications push',
    description:
      'Alertes en temps reel via Firebase Cloud Messaging pour tenir vos utilisateurs informes.',
    icon: 'bell',
    color: '#40E0D0',
  },
];

export const stackItems = [
  { name: 'Flutter', category: 'Frontend', desc: 'Dart cross-platform iOS et Android' },
  { name: 'Node.js', category: 'Backend', desc: 'API RESTful performantes' },
  { name: 'Firebase', category: 'Backend', desc: 'Auth, FCM et hebergement' },
  { name: 'Firestore', category: 'Base de donnees', desc: 'Synchronisation temps reel' },
  { name: 'MongoDB', category: 'Base de donnees', desc: 'Donnees flexibles et scalables' },
];

export const processSteps = [
  {
    step: '01',
    title: 'Analyse des besoins',
    description: 'Finalisation du cahier des charges et validation des objectifs.',
  },
  {
    step: '02',
    title: 'Conception UI/UX',
    description: 'Wireframes et prototypes conformes aux guidelines iOS et Android.',
  },
  {
    step: '03',
    title: 'Developpement iteratif',
    description: 'Sprints Flutter avec tests unitaires et utilisateurs continus.',
  },
  {
    step: '04',
    title: 'Deploiement',
    description: 'Publication sur App Store et Google Play avec monitoring.',
  },
];

export const stats = [
  { value: '2', label: 'Plateformes', suffix: '' },
  { value: '4', label: 'Semaines moy.', suffix: '' },
  { value: '99', label: 'Performance', suffix: '%' },
  { value: '100', label: 'Made in France', suffix: '%' },
];

export const phoneScreens = [
  {
    id: 1,
    title: 'Accueil',
    image:
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&q=80',
  },
  {
    id: 2,
    title: 'Contenu',
    image:
      'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&q=80',
  },
  {
    id: 3,
    title: 'Profil',
    image:
      'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=400&q=80',
  },
];

export const heroImage =
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80';

export const teamImage =
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80';
