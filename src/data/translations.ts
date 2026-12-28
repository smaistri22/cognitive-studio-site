import { CorePillar, ServiceTier, ServiceOption, ComparisonRow, TestimonialItem, FaqItem, ReferenceItem } from '../types';
import {
  CORE_PILLARS,
  SERVICE_TIERS,
  FULL_PACKAGE,
  SERVICE_OPTIONS,
  PRO_COMPARISON,
  FAQ_DATA,
  TESTIMONIALS,
  REFERENCES
} from './content';
import {
  CORE_PILLARS_EN,
  SERVICE_TIERS_EN,
  FULL_PACKAGE_EN,
  SERVICE_OPTIONS_EN,
  PRO_COMPARISON_EN,
  FAQ_DATA_EN,
  TESTIMONIALS_EN,
  REFERENCES_EN
} from './content.en';

export interface Translations {
  common: {
    language: string;
    bookAudit: string;
    whatsAppDirect: string;
    callNow: string;
    address: string;
    certifiedGoogle: string;
    viewOnMaps: string;
    readMore: string;
    close: string;
    vatNote: string;
  };
  header: {
    tagline: string;
    nav: {
      core: string;
      services: string;
      comparison: string;
      founder: string;
      faq: string;
      contact: string;
    };
  };
  hero: {
    tagline: string;
    subTagline: string;
    specialtyBadge: string;
    h1Main: string;
    h1Accent: string;
    description: string;
    scienceNote: string;
    polesTitle: string;
    ctaBooking: string;
    ctaPricing: string;
    metrics: { value: string; label: string }[];
  };
  methodCore: {
    badge: string;
    title: string;
    subtitle: string;
    pillarLabel: string;
    principleLabel: string;
    applicationLabel: string;
    compareTitle: string;
    compareSubtitle: string;
    withoutTitle: string;
    withTitle: string;
    without: { title: string; text: string }[];
    with: { title: string; text: string }[];
    pillars: CorePillar[];
  };
  services: {
    badge: string;
    title: string;
    subtitle: string;
    pathway: { step: string; desc: string }[];
    select: string;
    choose: string;
    optionsTitle: string;
    optionsSubtitle: string;
    toolsNote: string;
    booking: string;
    bannerWhatsapp: string;
    tiers: ServiceTier[];
    full: ServiceTier;
    options: ServiceOption[];
  };
  comparisons: {
    badge: string;
    title: string;
    subtitle: string;
    colAspect: string;
    colTraditional: string;
    colCognitive: string;
    rows: ComparisonRow[];
  };
  founder: {
    badge: string;
    title: string;
    subtitle: string;
    roleTitle: string;
    credentials: string[];
    bio1: string;
    bio2: string;
    bio3: string;
    quote: string;
    callToAction: string;
    consultantCreds: string;
  };
  testimonials: {
    badge: string;
    title: string;
    subtitle: string;
    referencesTitle: string;
    reviewsTitle: string;
    verifiedGoogle: string;
    visitSite: string;
    items: TestimonialItem[];
    references: ReferenceItem[];
  };
  faq: {
    badge: string;
    title: string;
    subtitle: string;
    filterAll: string;
    filterTarifs: string;
    filterMethode: string;
    items: FaqItem[];
  };
  contact: {
    badge: string;
    title: string;
    subtitle: string;
    form: {
      name: string;
      phone: string;
      email: string;
      role: string;
      roleOptions: {
        lawyer: string;
        liberal: string;
        business: string;
        other: string;
      };
      formula: string;
      formulaPlaceholder: string;
      message: string;
      messagePlaceholder: string;
      sendCopy: string;
      submitBtn: string;
      submitting: string;
      successTitle: string;
      successDesc: string;
      accelerateWhatsapp: string;
      sendAnother: string;
    };
    directCard: {
      title: string;
      phoneTitle: string;
      whatsappTitle: string;
      emailTitle: string;
    };
    hoursCard: {
      title: string;
      zonesTitle: string;
      zonesDesc: string;
      addressTitle: string;
    };
  };
  footer: {
    brandDesc: string;
    legalNote: string;
    address: string;
    founderLine: string;
    navTitle: string;
    collaborationsTitle: string;
    collaborations: {
      name: string;
      detail: string;
      url?: string;
    }[];
    hoursTitle: string;
    legalModalBtn: string;
    copyright: string;
  };
}

export const TRANSLATIONS_FR: Translations = {
  common: {
    language: 'Français',
    bookAudit: 'Diagnostic offert',
    whatsAppDirect: 'WhatsApp direct',
    callNow: 'Appeler',
    address: 'Avenue Heydenberg n°39, 1200 Woluwe-Saint-Lambert',
    certifiedGoogle: 'Avis publiés sur Google • Bruxelles & Woluwe-Saint-Lambert',
    viewOnMaps: 'Voir sur Maps',
    readMore: 'En savoir plus',
    close: 'Fermer',
    vatNote: 'Prix nets • TVA non applicable (régime de franchise)',
  },
  header: {
    tagline: 'Bruxelles • Cabinets libéraux',
    nav: {
      core: 'Méthode',
      services: 'Tarifs',
      comparison: 'Comparatif',
      founder: 'Fondateur',
      faq: 'FAQ',
      contact: 'Contact',
    },
  },
  hero: {
    tagline: 'Studio numérique',
    subTagline: 'Rigueur universitaire & efficacité concrète',
    specialtyBadge: 'Spécialisé dans les cabinets d’avocats & professions libérales',
    h1Main: 'Le studio numérique',
    h1Accent: 'des cabinets d’avocats & professions libérales.',
    description: 'Site internet, bureau numérique et facturation, finances, sécurité des données et outils IA : nous organisons votre cabinet pour que vous vous consacriez à vos dossiers.',
    scienceNote: 'Un interlocuteur unique, qui étudie le droit et connaît les contraintes d’un cabinet : secret professionnel, déontologie, RGPD.',
    polesTitle: 'Ce que nous mettons en place',
    ctaBooking: 'Réserver mon diagnostic offert',
    ctaPricing: 'Voir les tarifs',
    metrics: [
      { value: 'Offert', label: 'Diagnostic de 2 h si vous poursuivez' },
      { value: '1:1', label: 'Un seul interlocuteur : le fondateur' },
      { value: '< 24 h', label: 'Réponse par téléphone, e-mail ou WhatsApp' },
      { value: '100 %', label: 'Site, fichiers et comptes à votre nom' },
    ],
  },
  methodCore: {
    badge: 'NOTRE MÉTHODE',
    title: 'La Méthode C.O.R.E.',
    subtitle: 'Quatre étapes, issues des sciences cognitives, pour remplacer l’improvisation par une organisation qui tient dans la durée.',
    pillarLabel: 'Étape',
    principleLabel: 'Principe',
    applicationLabel: 'Dans votre cabinet',
    compareTitle: 'Votre cabinet, avant et après',
    compareSubtitle: 'Ce qui change concrètement au quotidien.',
    withoutTitle: 'Sans organisation numérique',
    withTitle: 'Avec Cognitive Studio',
    without: [
      { title: 'Ressaisies :', text: 'les mêmes informations encodées dans trois fichiers différents.' },
      { title: 'Facturation :', text: 'des heures chaque mois à reconstituer le temps presté et rédiger les factures.' },
      { title: 'Comptes privés :', text: 'données de clients mêlées à votre messagerie personnelle, sans double authentification.' },
      { title: 'Site absent ou daté :', text: 'des clients qui ne vous trouvent pas ou ne peuvent pas prendre rendez-vous.' },
    ],
    with: [
      { title: 'Une seule saisie :', text: 'chaque information alimente automatiquement les autres fichiers.' },
      { title: 'Facturation automatisée :', text: 'du temps presté au relevé à facturer en quelques minutes.' },
      { title: 'Bureau sécurisé :', text: 'e-mail pro, accès protégés, sauvegardes et registre RGPD.' },
      { title: 'Cabinet visible :', text: 'un site clair, conforme à votre déontologie, avec prise de rendez-vous en ligne.' },
    ],
    pillars: CORE_PILLARS
  },
  services: {
    badge: 'PRESTATIONS & TARIFS',
    title: 'Cinq axes, cinq prix fixes',
    subtitle: 'Vous choisissez ce dont votre cabinet a besoin. Les prix s’entendent par cabinet. Ils sont nets : TVA non applicable (régime de franchise).',
    pathway: [
      { step: '1. Diagnostic', desc: 'Deux heures pour faire le point sur vos outils. Offert si vous poursuivez dans les 30 jours, sinon 200 €.' },
      { step: '2. Installation', desc: 'Mise en place à prix fixe, avec un point d’étape et deux séries de corrections.' },
      { step: '3. Autonomie', desc: 'Vous êtes formé, et tout est à votre nom : site, fichiers et comptes.' },
    ],
    select: 'Choisir cet axe',
    choose: 'Choisir le cabinet complet',
    optionsTitle: 'À la carte',
    optionsSubtitle: 'Un module IA apprend à votre assistant IA une tâche précise de votre métier. Une routine la lance à intervalles réguliers. Leur installation et un an de mises à jour sont compris. Ensuite, vous êtes autonome, sans abonnement.',
    toolsNote: 'Les abonnements aux outils (Google Workspace, assistant IA, outil de gestion financière, Plaud, etc.) sont payés directement par le cabinet, à son nom.',
    booking: 'Réserver mon diagnostic',
    bannerWhatsapp: 'Poser une question sur WhatsApp',
    tiers: SERVICE_TIERS,
    full: FULL_PACKAGE,
    options: SERVICE_OPTIONS,
  },
  comparisons: {
    badge: 'COMPARATIF',
    title: 'Pourquoi Cognitive Studio',
    subtitle: 'Un seul interlocuteur qui connaît les cabinets, au lieu de plusieurs prestataires généralistes.',
    colAspect: 'Critère',
    colTraditional: 'Prestataires classiques',
    colCognitive: 'Cognitive Studio',
    rows: PRO_COMPARISON
  },
  founder: {
    badge: 'LE FONDATEUR',
    title: 'De la recherche universitaire à l’organisation des cabinets',
    subtitle: '« Mon approche : allier l’exigence universitaire à l’efficacité concrète sur le terrain. »',
    roleTitle: 'Fondateur & Consultant en organisation numérique',
    credentials: [
      'Master en Global Archaeology, Université de Leiden',
      'Année passerelle vers le Master en droit (ULB)',
      'Woluwe-Saint-Lambert, Bruxelles (Belgique)',
    ],
    bio1: "Diplômé d’un Master en Global Archaeology de l’Université de Leiden, orienté vers l’évolution de la cognition humaine, Simon Maistriau a fondé Cognitive Studio pour réduire l’écart entre la théorie et l’efficacité réelle sur le terrain. Il poursuit aujourd’hui des études de droit à l’ULB, en année passerelle vers le Master en droit.",
    bio2: "Auprès des cabinets d’avocats et des indépendants qu’il accompagne, son constat est constant : l’empilement d’outils mal reliés crée des ressaisies, des oublis de facturation et des risques pour la confidentialité des dossiers.",
    bio3: "À travers la Méthode C.O.R.E., il conçoit des systèmes simples — site, fichiers interconnectés, bureau numérique sécurisé — que le cabinet comprend, possède et sait faire évoluer.",
    quote: "Mon master à Leiden portait sur l'évolution de la cognition humaine, à la croisée de l'archéologie, des sciences cognitives et de la théorie de l'évolution. J'en ai gardé une méthode : comprendre comment l'on travaille et comment l'on résout des problèmes complexes, pour en tirer des outils concrets. Mes études de droit me permettent de parler le même langage que les cabinets que j'accompagne.",
    callToAction: 'Échanger directement avec Simon Maistriau',
    consultantCreds: 'Master en Global Archaeology (Université de Leiden) • Année passerelle Master en droit (ULB)',
  },
  testimonials: {
    badge: 'RÉFÉRENCES',
    title: 'Ils nous ont confié leur cabinet',
    subtitle: 'Quelques réalisations récentes et l’avis publié sur notre fiche Google.',
    referencesTitle: 'Réalisations',
    reviewsTitle: 'Avis client',
    verifiedGoogle: 'Avis publié sur Google',
    visitSite: 'Voir le site',
    items: TESTIMONIALS,
    references: REFERENCES
  },
  faq: {
    badge: 'QUESTIONS FRÉQUENTES',
    title: 'Vos questions, nos réponses',
    subtitle: 'Tarifs, confidentialité, propriété des outils et méthode de travail.',
    filterAll: 'Toutes les questions',
    filterTarifs: 'Tarifs & conditions',
    filterMethode: 'Méthode & confidentialité',
    items: FAQ_DATA
  },
  contact: {
    badge: 'CONTACT',
    title: 'Parlons de votre cabinet',
    subtitle: 'Une question sur une prestation, un diagnostic à planifier ? Réponse du fondateur sous 24 h ouvrables.',
    form: {
      name: 'Nom et prénom *',
      phone: 'Téléphone *',
      email: 'Adresse e-mail *',
      role: 'Vous êtes :',
      roleOptions: {
        lawyer: 'Avocat / Cabinet d’avocats',
        liberal: 'Autre profession libérale',
        business: 'Indépendant / PME',
        other: 'Autre',
      },
      formula: 'Prestation ou besoin',
      formulaPlaceholder: 'Diagnostic, Site et relation client, Outils IA…',
      message: 'Décrivez votre cabinet et votre besoin *',
      messagePlaceholder: 'Taille du cabinet, outils utilisés, ce qui vous fait perdre du temps, échéances…',
      sendCopy: '',
      submitBtn: 'Envoyer ma demande par e-mail',
      submitting: 'Ouverture de votre messagerie...',
      successTitle: 'Votre message est prêt',
      successDesc: 'Votre messagerie s’est ouverte avec votre demande pré-remplie : il ne reste qu’à cliquer sur Envoyer. Si rien ne s’est ouvert, écrivez à info@cognitive-studio.be ou passez par WhatsApp.',
      accelerateWhatsapp: 'Accélérer sur WhatsApp',
      sendAnother: 'Envoyer un autre message',
    },
    directCard: {
      title: 'Ligne directe du fondateur',
      phoneTitle: 'Téléphone Belgique',
      whatsappTitle: 'WhatsApp',
      emailTitle: 'Courriel officiel',
    },
    hoursCard: {
      title: 'Heures d’ouverture & bureau',
      zonesTitle: 'Déplacements inclus (Bruxelles) :',
      zonesDesc: 'Woluwe-Saint-Lambert, Woluwe-Saint-Pierre, Etterbeek, Ixelles, Uccle, Auderghem. Ailleurs en Belgique sur devis ; toutes les prestations sont aussi possibles à distance.',
      addressTitle: 'Adresse du bureau :',
    },
  },
  footer: {
    brandDesc: 'Studio numérique des cabinets d’avocats et professions libérales à Bruxelles : sites internet, bureau numérique et facturation, finances, sécurité des données et outils IA.',
    legalNote: 'Entreprise individuelle • TVA non applicable (régime de franchise) • Conforme au Code de droit économique belge.',
    address: 'Avenue Heydenberg n°39, 1200 Woluwe-Saint-Lambert, Bruxelles',
    founderLine: 'Fondateur & Responsable : Simon Maistriau',
    navTitle: 'Navigation',
    collaborationsTitle: 'Collaborations',
    collaborations: [
      { name: 'Me Philippe Maistriau', detail: 'Avocat au Barreau', url: 'https://www.avocat-maistriau.com/' },
      { name: 'Me Ana Ferreira', detail: 'Avocate au Barreau de Bruxelles', url: 'https://avocate-anaferreira.com/' }
    ],
    hoursTitle: 'Disponibilités',
    legalModalBtn: 'Consulter les Mentions Légales Belges',
    copyright: 'Cognitive-Studio. Tous droits réservés. L’outil ne doit jamais précéder la pensée.',
  }
};

export const TRANSLATIONS_EN: Translations = {
  common: {
    language: 'English',
    bookAudit: 'Free diagnostic',
    whatsAppDirect: 'Direct WhatsApp',
    callNow: 'Call Us',
    address: 'Avenue Heydenberg 39, 1200 Woluwe-Saint-Lambert',
    certifiedGoogle: 'Reviews published on Google • Brussels & Woluwe-Saint-Lambert',
    viewOnMaps: 'View on Maps',
    readMore: 'Learn More',
    close: 'Close',
    vatNote: 'Net prices • VAT not applicable (small-business exemption)',
  },
  header: {
    tagline: 'Brussels • Law firms',
    nav: {
      core: 'Method',
      services: 'Pricing',
      comparison: 'Comparison',
      founder: 'Founder',
      faq: 'FAQ',
      contact: 'Contact',
    },
  },
  hero: {
    tagline: 'Digital studio',
    subTagline: 'Academic rigor & practical efficiency',
    specialtyBadge: 'Specialised in law firms & independent professionals',
    h1Main: 'The digital studio',
    h1Accent: 'for law firms & independent professionals.',
    description: 'Website, digital office and billing, finances, data security and AI tools: we organise your practice so you can focus on your cases.',
    scienceNote: 'A single contact who studies law and knows the constraints of a practice: professional secrecy, ethics, GDPR.',
    polesTitle: 'What we set up',
    ctaBooking: 'Book my free diagnostic',
    ctaPricing: 'See pricing',
    metrics: [
      { value: 'Free', label: '2-hour diagnostic if you go ahead' },
      { value: '1:1', label: 'One contact: the founder' },
      { value: '< 24 h', label: 'Reply by phone, email or WhatsApp' },
      { value: '100%', label: 'Website, files and accounts in your name' },
    ],
  },
  methodCore: {
    badge: 'OUR METHOD',
    title: 'The C.O.R.E. Method',
    subtitle: 'Four steps, drawn from the cognitive sciences, to replace improvisation with an organisation that lasts.',
    pillarLabel: 'Step',
    principleLabel: 'Principle',
    applicationLabel: 'In your practice',
    compareTitle: 'Your practice, before and after',
    compareSubtitle: 'What concretely changes day to day.',
    withoutTitle: 'Without digital organisation',
    withTitle: 'With Cognitive Studio',
    without: [
      { title: 'Re-typing:', text: 'the same information entered in three different files.' },
      { title: 'Billing:', text: 'hours every month rebuilding time records and drafting invoices.' },
      { title: 'Personal accounts:', text: 'client data mixed with your personal mailbox, without two-factor authentication.' },
      { title: 'No or outdated website:', text: 'clients who cannot find you or book an appointment.' },
    ],
    with: [
      { title: 'Enter once:', text: 'each piece of information automatically feeds the other files.' },
      { title: 'Automated billing:', text: 'from time recorded to a statement ready to bill in minutes.' },
      { title: 'Secure office:', text: 'professional email, protected access, backups and GDPR records.' },
      { title: 'Visible practice:', text: 'a clear website, compliant with your professional rules, with online booking.' },
    ],
    pillars: CORE_PILLARS_EN
  },
  services: {
    badge: 'SERVICES & PRICING',
    title: 'Five areas, five fixed prices',
    subtitle: 'You choose what your practice needs. Prices are per practice. They are net: VAT not applicable (small-business exemption).',
    pathway: [
      { step: '1. Diagnostic', desc: 'Two hours to review your tools. Free if you go ahead within 30 days, otherwise €200.' },
      { step: '2. Installation', desc: 'Set-up at a fixed price, with a mid-point review and two rounds of corrections.' },
      { step: '3. Independence', desc: 'You are trained, and everything is in your name: website, files and accounts.' },
    ],
    select: 'Choose this area',
    choose: 'Choose the complete practice',
    optionsTitle: 'Individual items',
    optionsSubtitle: 'An AI module teaches your AI assistant one precise task of your profession. A routine runs it at regular intervals. Installation and one year of updates are included. After that you are independent, with no subscription.',
    toolsNote: 'Subscriptions to the tools (Google Workspace, AI assistant, financial management tool, Plaud, etc.) are paid directly by the practice, in its own name.',
    booking: 'Book my diagnostic',
    bannerWhatsapp: 'Ask on WhatsApp',
    tiers: SERVICE_TIERS_EN,
    full: FULL_PACKAGE_EN,
    options: SERVICE_OPTIONS_EN,
  },
  comparisons: {
    badge: 'COMPARISON',
    title: 'Why Cognitive Studio',
    subtitle: 'One contact who knows professional practices, instead of several general providers.',
    colAspect: 'Criterion',
    colTraditional: 'Typical providers',
    colCognitive: 'Cognitive Studio',
    rows: PRO_COMPARISON_EN
  },
  founder: {
    badge: 'THE FOUNDER',
    title: 'From academic research to organising professional practices',
    subtitle: '« My approach: combining academic rigor with practical, hands-on efficiency. »',
    roleTitle: 'Founder & Digital Organisation Consultant',
    credentials: [
      'MA in Global Archaeology, Leiden University',
      'Bridging year towards a Master of Laws (ULB)',
      'Woluwe-Saint-Lambert, Brussels (Belgium)',
    ],
    bio1: "A graduate of Leiden University (MA in Global Archaeology, with a focus on the evolution of human cognition), Simon Maistriau founded Cognitive Studio to close the gap between theory and real-world effectiveness. He is now studying law at ULB, in the bridging year towards a Master of Laws.",
    bio2: "With the law firms and independents he supports, his finding is always the same: a pile of poorly connected tools creates re-typing, forgotten billing and risks to client confidentiality.",
    bio3: "Through the C.O.R.E. Method, he designs simple systems — website, interconnected files, secure digital office — that the practice understands, owns and can evolve.",
    quote: "My Master's at Leiden focused on the evolution of human cognition, at the crossroads of archaeology, the cognitive sciences and evolutionary theory. It gave me a method: understanding how people work and solve complex problems, and turning that into concrete tools. My law studies let me speak the same language as the practices I support.",
    callToAction: 'Talk Directly with Simon Maistriau',
    consultantCreds: 'MA in Global Archaeology (Leiden University) • Bridging year, Master of Laws (ULB)',
  },
  testimonials: {
    badge: 'REFERENCES',
    title: 'They trusted us with their practice',
    subtitle: 'Some recent projects and the review published on our Google profile.',
    referencesTitle: 'Projects',
    reviewsTitle: 'Client review',
    verifiedGoogle: 'Review published on Google',
    visitSite: 'Visit website',
    items: TESTIMONIALS_EN,
    references: REFERENCES_EN
  },
  faq: {
    badge: 'FREQUENTLY ASKED QUESTIONS',
    title: 'Your questions, our answers',
    subtitle: 'Pricing, confidentiality, ownership of tools and working method.',
    filterAll: 'All questions',
    filterTarifs: 'Pricing & terms',
    filterMethode: 'Method & confidentiality',
    items: FAQ_DATA_EN
  },
  contact: {
    badge: 'CONTACT',
    title: 'Let’s talk about your practice',
    subtitle: 'A question about a service, a diagnostic to schedule? Reply from the founder within 24 working hours.',
    form: {
      name: 'Full name *',
      phone: 'Phone *',
      email: 'Email address *',
      role: 'You are:',
      roleOptions: {
        lawyer: 'Lawyer / Law firm',
        liberal: 'Other independent profession',
        business: 'Freelancer / SME',
        other: 'Other',
      },
      formula: 'Service or need',
      formulaPlaceholder: 'Diagnostic, Website and client relations, AI tools…',
      message: 'Describe your practice and your need *',
      messagePlaceholder: 'Size of the practice, tools used, what wastes your time, deadlines…',
      sendCopy: '',
      submitBtn: 'Send my request by email',
      submitting: 'Opening your email app...',
      successTitle: 'Your message is ready',
      successDesc: 'Your email app has opened with your request pre-filled: just click Send. If nothing opened, write to info@cognitive-studio.be or use WhatsApp.',
      accelerateWhatsapp: 'Fast-Track via WhatsApp',
      sendAnother: 'Send another message',
    },
    directCard: {
      title: 'Founder Direct Line',
      phoneTitle: 'Belgium Phone Line',
      whatsappTitle: 'WhatsApp',
      emailTitle: 'Official Email',
    },
    hoursCard: {
      title: 'Office Location & Availability',
      zonesTitle: 'Travel included (Brussels):',
      zonesDesc: 'Woluwe-Saint-Lambert, Woluwe-Saint-Pierre, Etterbeek, Ixelles, Uccle, Auderghem. Elsewhere in Belgium on quote; all services are also available remotely.',
      addressTitle: 'Office Address:',
    },
  },
  footer: {
    brandDesc: 'Digital studio for law firms and independent professionals in Brussels: websites, digital office and billing, finances, data security and AI tools.',
    legalNote: 'Sole proprietorship • VAT not applicable (small-business exemption) • Compliant with the Belgian Code of Economic Law.',
    address: 'Avenue Heydenberg 39, 1200 Woluwe-Saint-Lambert, Brussels',
    founderLine: 'Founder & Managing Director: Simon Maistriau',
    navTitle: 'Navigation',
    collaborationsTitle: 'Collaborations',
    collaborations: [
      { name: 'Me Philippe Maistriau', detail: 'Attorney at Law', url: 'https://www.avocat-maistriau.com/' },
      { name: 'Me Ana Ferreira', detail: 'Attorney at Law, Brussels Bar', url: 'https://avocate-anaferreira.com/' }
    ],
    hoursTitle: 'Hours & Response Time',
    legalModalBtn: 'Consult Belgian Legal Notices',
    copyright: 'Cognitive-Studio. All rights reserved. Tools must never precede thought.',
  }
};

export const getTranslations = (lang: 'fr' | 'en'): Translations => {
  return lang === 'en' ? TRANSLATIONS_EN : TRANSLATIONS_FR;
};
