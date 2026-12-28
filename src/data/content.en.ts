import { ServiceTier, ServiceOption, CorePillar, FaqItem, ComparisonRow, TestimonialItem, ReferenceItem } from '../types';

export const CORE_PILLARS_EN: CorePillar[] = [
  {
    letter: 'C',
    word: 'Comprehend',
    subtitle: 'Diagnose before touching anything',
    description: 'We look at how your practice actually works: tools, files, billing, client communication. Nothing is reorganised until we understand where time is lost and where the risks are.',
    businessApplication: '2-hour diagnostic (free if you go ahead): a map of your workflows, unnecessary re-typing and access gaps, with a costed proposal.',
    iconName: 'Brain'
  },
  {
    letter: 'O',
    word: 'Organize',
    subtitle: 'One place for every piece of information',
    description: 'A clear structure reduces mental load. Each piece of data — a client, a matter, a billable task — is entered once, in the right place, following simple rules the whole team understands.',
    businessApplication: 'Folder structure, a master client and matter file, naming rules, professional Drive and calendar.',
    iconName: 'FolderTree'
  },
  {
    letter: 'R',
    word: 'Restructure',
    subtitle: 'Connect, automate, secure',
    description: 'Tools must never come before thinking. Once the structure is in place, we connect your files, automate repetitive tasks and secure access — with no black box.',
    businessApplication: 'Timesheet linked to the statement of services, two-factor authentication, backups and GDPR compliance.',
    iconName: 'Cpu'
  },
  {
    letter: 'E',
    word: 'Execute',
    subtitle: 'Deliver, train, make you independent',
    description: 'Every engagement ends with working tools, clear documentation and a team that knows how to use them. Everything delivered belongs to you.',
    businessApplication: 'Go-live, hands-on training and written documentation. After that you are independent, with no subscription.',
    iconName: 'Zap'
  }
];

export const SERVICE_TIERS_EN: ServiceTier[] = [
  {
    id: 'site',
    name: 'Website and client relations',
    price: '€1,000',
    tagline: 'A clean website that says what you do and makes you easy to reach.',
    features: [
      'Five pages: home, expertise, fees, FAQ, contact',
      'Online booking linked to your calendar',
      'Basic SEO and Google Search Console'
    ],
    result: 'Clients who find you and book on their own.'
  },
  {
    id: 'bureau',
    name: 'Digital office and billing',
    price: '€1,750',
    tagline: 'Your emails, your files and your billing in one place, in Google Workspace.',
    features: [
      'Email in your firm’s name, calendar and Drive organised by client matter',
      'One naming rule and one Gmail label per matter',
      'Timesheet, statement of services in PDF and fee tracking table'
    ],
    result: 'From time recorded to a statement ready to bill, without re-typing.'
  },
  {
    id: 'finances',
    name: 'Finances',
    price: '€750',
    tagline: 'The day-to-day financial management of your practice, with one year of support.',
    features: [
      'Installation and set-up of your financial management tool',
      'Hands-on training: invoices, expenses and due dates',
      'Follow-up of its use for one year'
    ],
    result: 'A clear view of your finances. This service does not replace your accountant.'
  },
  {
    id: 'securite',
    name: 'Security and GDPR',
    price: '€500',
    tagline: 'The essential measures to protect your clients’ data.',
    features: [
      'Two-factor authentication and password manager',
      'Backups and access review',
      'Record of processing activities'
    ],
    result: 'Controlled access and protected data.'
  },
  {
    id: 'ia',
    name: 'AI tools',
    price: '€990',
    tagline: 'An AI assistant set up for a law firm, with respect for professional secrecy.',
    features: [
      'Professional account and privacy settings',
      'Nine AI modules included: anonymisation, correspondence, matter status, research note, Drive organisation, and the Belgian Civil Code, Judicial Code, Criminal Code and Constitution',
      'Training in using it and reviewing its work'
    ],
    result: 'The AI assistant prepares, the lawyer reviews and decides.'
  }
];

export const FULL_PACKAGE_EN: ServiceTier = {
    id: 'complet',
    name: 'Complete practice',
    price: '€4,500',
    tagline: 'All five areas together, instead of €4,990: you save €490. For a practice that is starting out or wants to reset everything in one go.',
    features: [

    ],
    result: ''
  };

export const SERVICE_OPTIONS_EN: ServiceOption[] = [
  { name: 'Existing AI module', detail: 'Litigation, debt recovery, child support, liquidation and division of property, cross-referenced research, or one Belgian code: criminal procedure, economic law, private international law, registration duties, social criminal law, Brussels housing, Walloon sustainable housing', price: '€30' },
  { name: 'Routine', detail: 'Email check, processing of Plaud dictations or updating the codes', price: '€75' },
  { name: 'Custom AI module, simple', detail: 'One task, based on your instructions and templates', price: '€125' },
  { name: 'Custom AI module, complex', detail: 'With a spreadsheet or a connection to other tools', price: '€200' },
  { name: 'Integration script, simple', detail: 'Links two of the firm’s tools or files', price: '€200' },
  { name: 'Integration script, complex', detail: 'Links several tools or chains several steps', price: '€300' },
  { name: 'Additional work', detail: 'Any other request, no subscription', price: '€100 / h' }
];

export const PRO_COMPARISON_EN: ComparisonRow[] = [
  { aspect: 'Sector knowledge', traditional: 'General provider who discovers your constraints', cognitiveStudio: 'Specialised in professional practices: professional secrecy, ethics, GDPR', advantage: 'Fewer explanations, fewer risks' },
  { aspect: 'Contacts', traditional: 'One agency for the website, one IT technician, one consultant', cognitiveStudio: 'One contact for website, digital office, finances, security and AI', advantage: 'A consistent overall view' },
  { aspect: 'Pricing transparency', traditional: 'Case-by-case quotes, VAT on top', cognitiveStudio: 'Published fixed prices, net (VAT not applicable)', advantage: 'No surprises on the invoice' },
  { aspect: 'Diagnostic', traditional: 'Paid audit before any project', cognitiveStudio: 'Free diagnostic if you go ahead', advantage: 'No risk to get started' },
  { aspect: 'Ownership', traditional: 'Proprietary solutions, dependence on the provider', cognitiveStudio: 'Website, files, accounts and access in your name, with documentation', advantage: 'You stay free' },
  { aspect: 'Commitment', traditional: '12-month maintenance contracts', cognitiveStudio: 'No subscription with us: a fixed price, then you are independent', advantage: 'Controlled budget' }
];

export const FAQ_DATA_EN: FaqItem[] = [
  { category: 'tarifs', question: 'Why are your prices shown without VAT?', answer: 'Cognitive Studio falls under the Belgian small-business VAT exemption scheme. VAT is therefore not applicable: the price shown is the price you pay.' },
  { category: 'tarifs', question: 'Is the diagnostic really free?', answer: 'Yes, if you go ahead within 30 days. If you decide not to go ahead, it is billed €200 (2 hours), and you keep the report and recommendations.' },
  { category: 'methode', question: 'Do you only work with lawyers?', answer: 'Our speciality is the digital organisation of law firms and independent professionals, whose constraints we know (professional secrecy, ethics, GDPR). We also support independents and small businesses with similar needs.' },
  { category: 'methode', question: 'How do you protect the confidentiality of my files?', answer: 'A confidentiality undertaking and a GDPR processor agreement are signed before any access to your data. We only access what is necessary, accounts stay in your name, and the access given to us is removed at the end of the engagement.' },
  { category: 'tarifs', question: 'Who owns the website, files and accounts?', answer: 'You do, once paid in full. Domain names, licences and accounts are opened in your name, and every delivery comes with documentation so you can change provider if you wish.' },
  { category: 'methode', question: 'I am not comfortable with technology. Will I manage?', answer: 'That is exactly the point. We start from your real habits, keep tools simple (Gmail, Google Drive, Google Calendar, Google Sheets), and every delivery includes hands-on training and a written guide.' },
  { category: 'methode', question: 'Do you replace my accountant?', answer: 'No. We set up your statements of services, your fee tracking and your financial management tool. Bookkeeping and tax returns remain their responsibility.' },
  { category: 'methode', question: 'Which tools do you work with?', answer: 'The digital office is set up in Google Workspace, and the AI tools rely on a professional AI assistant. Subscriptions to these tools are paid directly by the practice, in its own name.' },
  { category: 'methode', question: 'How much of my time will it take?', answer: 'About 1 to 2 hours a week during set-up, mainly to validate choices and review texts. After that, you are independent.' },
  { category: 'tarifs', question: 'Is there a subscription to pay?', answer: 'Not with us. Each area has a fixed price. For individual AI modules and routines, installation and one year of updates are included. After that you are independent; any other request is billed at €100 per hour. Only the subscriptions to the tools themselves (Google Workspace, AI assistant, etc.) remain, paid directly to their publishers.' }
];

export const TESTIMONIALS_EN: TestimonialItem[] = [
  {
    name: 'Professional client',
    role: 'Management & business collaboration',
    quote: "L'équipe de Cognitive Studio fait preuve d'une excellente gestion et d'un suivi irréprochable. La communication est fluide, efficace et transparente, ce qui rend la collaboration particulièrement fluide et agréable.\n\nJe recommande vivement leurs services à tout professionnel recherchant un accompagnement rigoureux et de qualité !",
    metric: 'Outstanding management & follow-up for professionals',
    rating: 5,
    source: 'Google review',
    verified: true,
    date: 'Published on Google (original in French)'
  }
];

export const REFERENCES_EN: ReferenceItem[] = [
  { client: 'Law practice', sector: 'Brussels Bar', work: 'Practice website: 5 pages, online booking, SEO and Google profile' },
  { client: 'Law practice', sector: 'Brussels', work: 'Interconnected billing workflow: timesheet, statement of services and invoice generated automatically' },
  { client: 'Law firms', sector: 'Brussels', work: 'Digital organisation: management tools, files and data security' }
];
