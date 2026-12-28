import { ServiceTier, ServiceOption, CorePillar, FaqItem, ComparisonRow, TestimonialItem, ReferenceItem } from '../types';

export const COMPANY_INFO = {
  name: 'Cognitive Studio',
  legalName: 'Cognitive-Studio (Entreprise Individuelle)',
  founder: 'Simon Maistriau',
  founderTitle: 'Fondateur & Consultant en organisation numérique des cabinets',
  founderCredentials: 'Master en Global Archaeology (Université de Leiden), orienté cognition et évolution humaine • Année passerelle vers le Master en droit (ULB)',
  bce: '1034.236.665',
  address: 'Avenue Heydenberg n°39, 1200 Woluwe-Saint-Lambert, Bruxelles, Belgique',
  phone: '+32 472 23 06 14',
  phoneRaw: '+32472230614',
  whatsappUrl: 'https://wa.me/32472230614?text=Bonjour%20Simon,%20je%20souhaite%20un%20renseignement%20sur%20Cognitive%20Studio',
  email: 'info@cognitive-studio.be',
  personalEmail: 'Maistriau.Simon@gmail.com',
  city: 'Bruxelles (Woluwe-Saint-Lambert), Belgique',
  zones: ['Woluwe-Saint-Lambert', 'Woluwe-Saint-Pierre', 'Etterbeek', 'Ixelles', 'Uccle', 'Auderghem', 'En distanciel'],
  googleReviewsUrl: 'https://maps.google.com/?q=Avenue+Heydenberg+39+1200+Woluwe-Saint-Lambert',
  googleRating: 4.8,
  googleReviewCount: 6,
  hourlyRatePro: '100 €',
  // Mention TVA (régime de franchise des petites entreprises)
  vatNote: 'Prix nets • TVA non applicable (régime de franchise)',
  // Lien vers une page de réservation en ligne (ex. Google Agenda). Vide = les boutons « Réserver » mènent au formulaire de contact.
  bookingUrl: 'https://calendar.app.google/cH4wxPYQGEBx1XRU8',
  hours: [
    { days: 'Lundi au vendredi', time: '9h – 18h' },
    { days: 'Samedi & dimanche', time: 'Urgences uniquement' },
  ],
  socials: {
    linkedin: 'https://linkedin.com/company/cogntive-studio/',
    instagram: 'https://instagram.com/cognitivestudio.be/',
  }
};

export const CORE_PILLARS: CorePillar[] = [
  {
    letter: 'C',
    word: 'Comprendre',
    subtitle: 'Diagnostiquer avant de toucher à quoi que ce soit',
    description: 'Nous observons comment votre cabinet travaille réellement : outils, fichiers, facturation, échanges avec les clients. On ne réorganise rien sans avoir compris où se perd le temps et où se trouvent les risques.',
    businessApplication: 'Diagnostic de 2 h (offert si vous poursuivez) : cartographie de vos flux, des ressaisies inutiles et des failles d’accès, avec une proposition chiffrée.',
    iconName: 'Brain'
  },
  {
    letter: 'O',
    word: 'Organiser',
    subtitle: 'Une place pour chaque information',
    description: 'Une structure claire réduit la charge mentale. Chaque donnée — un client, un dossier, une prestation — est encodée une seule fois, au bon endroit, selon des règles simples que toute l’équipe comprend.',
    businessApplication: 'Arborescence des dossiers, fichier maître clients et dossiers, règles de nommage, Drive et agenda professionnels.',
    iconName: 'FolderTree'
  },
  {
    letter: 'R',
    word: 'Restructurer',
    subtitle: 'Relier, automatiser, sécuriser',
    description: 'L’outil ne doit jamais précéder la pensée. Une fois la structure posée, nous relions vos fichiers, automatisons les tâches répétitives et sécurisons les accès — sans boîte noire.',
    businessApplication: 'Feuille de temps reliée au relevé des prestations, double authentification, sauvegardes et conformité RGPD.',
    iconName: 'Cpu'
  },
  {
    letter: 'E',
    word: 'Exécuter',
    subtitle: 'Livrer, former, rendre autonome',
    description: 'Tout accompagnement se termine par des outils qui fonctionnent, une documentation claire et une équipe qui sait s’en servir. Tout ce qui est livré vous appartient.',
    businessApplication: 'Mise en ligne, prise en main et documentation écrite. Ensuite, vous êtes autonome, sans abonnement.',
    iconName: 'Zap'
  }
];

export const SERVICE_TIERS: ServiceTier[] = [
  {
    id: 'site',
    name: 'Site et relation client',
    price: '1 000 €',
    tagline: 'Un site sobre, qui dit ce que vous faites et permet de vous joindre.',
    features: [
      'Cinq pages : accueil, expertises, honoraires, questions fréquentes, contact',
      'Prise de rendez-vous reliée à votre agenda',
      'Référencement de base et Google Search Console'
    ],
    result: 'Des clients qui vous trouvent et prennent rendez-vous seuls.'
  },
  {
    id: 'bureau',
    name: 'Bureau numérique et facturation',
    price: '1 750 €',
    tagline: 'Vos e-mails, vos dossiers et votre facturation au même endroit, dans Google Workspace.',
    features: [
      'E-mail au nom du cabinet, agenda et Drive organisé par dossier client',
      'Règle de nommage unique et un libellé Gmail par dossier',
      'Feuille de temps, relevé des prestations en PDF et tableau de suivi des honoraires'
    ],
    result: 'Du temps presté au relevé à facturer, sans ressaisie.'
  },
  {
    id: 'finances',
    name: 'Finances',
    price: '750 €',
    tagline: 'La gestion financière quotidienne de votre cabinet, avec un accompagnement pendant un an.',
    features: [
      'Installation et configuration de votre outil de gestion financière',
      'Prise en main : factures, dépenses et échéances',
      'Suivi de l’utilisation pendant un an'
    ],
    result: 'Une vue claire de vos finances. Ce service ne remplace pas votre comptable.'
  },
  {
    id: 'securite',
    name: 'Sécurité et RGPD',
    price: '500 €',
    tagline: 'Les mesures de base pour protéger les données de vos clients.',
    features: [
      'Double authentification et gestionnaire de mots de passe',
      'Sauvegardes et revue des accès',
      'Registre des traitements'
    ],
    result: 'Des accès maîtrisés et des données protégées.'
  },
  {
    id: 'ia',
    name: 'Outils IA',
    price: '990 €',
    tagline: 'Un assistant IA installé pour un cabinet d’avocats, dans le respect du secret professionnel.',
    features: [
      'Compte professionnel et réglages de confidentialité',
      'Neuf modules IA compris : anonymisation, correspondance, état de dossier, note de recherche, organisation du Drive, Code civil, Code judiciaire, Code pénal et Constitution',
      'Formation à l’utilisation et à la relecture'
    ],
    result: 'L’assistant IA prépare, l’avocat relit et décide.'
  }
];

export const FULL_PACKAGE: ServiceTier = {
    id: 'complet',
    name: 'Cabinet complet',
    price: '4 500 €',
    tagline: 'Les cinq axes ensemble, au lieu de 4 990 € : vous économisez 490 €. Pour le cabinet qui s’installe ou veut tout remettre à plat en une fois.',
    features: [

    ],
    result: ''
  };

export const SERVICE_OPTIONS: ServiceOption[] = [
  { name: 'Module IA existant', detail: 'Contentieux, recouvrement, contributions alimentaires, liquidation-partage, recherche croisée, ou un code : instruction criminelle, droit économique, droit international privé, droits d’enregistrement, pénal social, logement bruxellois, habitation durable wallonne', price: '30 €' },
  { name: 'Routine', detail: 'Contrôle des e-mails, traitement des dictées Plaud ou mise à jour des codes', price: '75 €' },
  { name: 'Module IA sur mesure, simple', detail: 'Une tâche, à partir de vos consignes et de vos modèles', price: '125 €' },
  { name: 'Module IA sur mesure, complexe', detail: 'Avec un tableur ou une connexion à d’autres outils', price: '200 €' },
  { name: 'Script d’interconnexion, simple', detail: 'Relie deux outils ou fichiers du cabinet', price: '200 €' },
  { name: 'Script d’interconnexion, complexe', detail: 'Relie plusieurs outils ou enchaîne plusieurs étapes', price: '300 €' },
  { name: 'Travail complémentaire', detail: 'Toute autre demande, sans abonnement', price: '100 € / h' }
];

export const PRO_COMPARISON: ComparisonRow[] = [
  {
    aspect: 'Connaissance du secteur',
    traditional: 'Prestataire généraliste, qui découvre vos contraintes',
    cognitiveStudio: 'Spécialisé dans les cabinets libéraux : secret professionnel, déontologie, RGPD',
    advantage: 'Moins d’explications, moins de risques'
  },
  {
    aspect: 'Interlocuteurs',
    traditional: 'Une agence pour le site, un informaticien, un consultant',
    cognitiveStudio: 'Un seul interlocuteur pour le site, le bureau numérique, les finances, la sécurité et l’IA',
    advantage: 'Une vision d’ensemble cohérente'
  },
  {
    aspect: 'Transparence des tarifs',
    traditional: 'Devis au cas par cas, TVA en sus',
    cognitiveStudio: 'Prix fixes publiés, nets (TVA non applicable)',
    advantage: 'Aucune surprise sur la facture'
  },
  {
    aspect: 'Diagnostic',
    traditional: 'Audit payant avant tout projet',
    cognitiveStudio: 'Diagnostic offert si vous poursuivez',
    advantage: 'Aucun risque pour démarrer'
  },
  {
    aspect: 'Propriété des outils',
    traditional: 'Solutions propriétaires, dépendance au prestataire',
    cognitiveStudio: 'Site, fichiers, comptes et accès à votre nom, avec documentation',
    advantage: 'Vous restez libre'
  },
  {
    aspect: 'Engagement',
    traditional: 'Contrats de maintenance de 12 mois',
    cognitiveStudio: 'Aucun abonnement chez nous : un prix fixe, puis vous êtes autonome',
    advantage: 'Budget maîtrisé'
  }
];

export const FAQ_DATA: FaqItem[] = [
  {
    category: 'tarifs',
    question: 'Pourquoi vos prix sont-ils indiqués sans TVA ?',
    answer: 'Cognitive Studio relève du régime de franchise de TVA des petites entreprises. La TVA n’est donc pas applicable : le prix affiché est le prix que vous payez, sans supplément.'
  },
  {
    category: 'tarifs',
    question: 'Le diagnostic est-il vraiment gratuit ?',
    answer: 'Oui, si vous poursuivez dans les 30 jours. Si vous décidez de ne pas poursuivre, il est facturé 200 € (2 h), et vous gardez le rapport et les recommandations.'
  },
  {
    category: 'methode',
    question: 'Travaillez-vous uniquement avec des avocats ?',
    answer: 'Notre spécialité est l’organisation numérique des cabinets d’avocats et des professions libérales, dont nous connaissons les contraintes (secret professionnel, déontologie, RGPD). Nous accompagnons aussi des indépendants et de petites entreprises qui ont des besoins similaires.'
  },
  {
    category: 'methode',
    question: 'Comment protégez-vous la confidentialité de mes dossiers ?',
    answer: 'Un engagement de confidentialité et un contrat de sous-traitance RGPD sont signés avant tout accès à vos données. Nous n’accédons qu’à ce qui est nécessaire, les comptes restent à votre nom, et les accès qui nous sont donnés sont retirés en fin de mission.'
  },
  {
    category: 'tarifs',
    question: 'À qui appartiennent le site, les fichiers et les comptes ?',
    answer: 'À vous, dès le paiement complet. Le nom de domaine, les licences et les comptes sont ouverts à votre nom, et chaque livraison est accompagnée d’une documentation pour que vous puissiez en changer de prestataire si vous le souhaitez.'
  },
  {
    category: 'methode',
    question: 'Je ne suis pas à l’aise avec l’informatique. Vais-je m’en sortir ?',
    answer: 'C’est précisément le but. Nous partons de vos habitudes réelles, nous gardons les outils simples (Gmail, Google Drive, Google Agenda, Google Sheets) et chaque livraison comprend une prise en main et un mode d’emploi écrit.'
  },
  {
    category: 'methode',
    question: 'Remplacez-vous mon comptable ?',
    answer: 'Non. Nous préparons vos relevés de prestations, le suivi de vos honoraires et votre outil de gestion financière. La tenue de la comptabilité et les déclarations fiscales restent de son ressort.'
  },
  {
    category: 'methode',
    question: 'Avec quels outils travaillez-vous ?',
    answer: 'Le bureau numérique est installé dans Google Workspace, et les outils IA reposent sur un assistant IA professionnel. Les abonnements à ces outils sont payés directement par le cabinet, à son nom.'
  },
  {
    category: 'methode',
    question: 'Quel temps dois-je y consacrer ?',
    answer: 'Environ 1 à 2 heures par semaine pendant la mise en place, surtout pour valider les choix et relire les textes. Ensuite, vous êtes autonome.'
  },
  {
    category: 'tarifs',
    question: 'Y a-t-il un abonnement à payer ?',
    answer: 'Pas chez nous. Chaque axe a un prix fixe. Pour les modules IA et les routines à la carte, l’installation et un an de mises à jour sont compris. Ensuite, vous êtes autonome ; toute autre demande est facturée 100 € de l’heure. Seuls les abonnements aux outils (Google Workspace, assistant IA, etc.) restent à payer, directement à leurs éditeurs.'
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'Client Professionnel',
    role: 'Direction & Collaboration Entreprise',
    quote: "L'équipe de Cognitive Studio fait preuve d'une excellente gestion et d'un suivi irréprochable. La communication est fluide, efficace et transparente, ce qui rend la collaboration particulièrement fluide et agréable.\n\nJe recommande vivement leurs services à tout professionnel recherchant un accompagnement rigoureux et de qualité !",
    metric: 'Gestion & suivi irréprochable pour professionnels',
    rating: 5,
    source: 'Avis Google',
    verified: true,
    date: 'Avis publié sur Google'
  }
];

export const REFERENCES: ReferenceItem[] = [
  {
    client: 'Cabinet d’avocate',
    sector: 'Barreau de Bruxelles',
    work: 'Site du cabinet : 5 pages, prise de rendez-vous en ligne, référencement et fiche Google'
  },
  {
    client: 'Cabinet d’avocat',
    sector: 'Bruxelles',
    work: 'Circuit de facturation interconnecté : feuille de temps, relevé des prestations et facture générés automatiquement'
  },
  {
    client: 'Cabinets d’avocats',
    sector: 'Bruxelles',
    work: 'Organisation numérique : outils de gestion, fichiers et sécurité des données'
  }
];
