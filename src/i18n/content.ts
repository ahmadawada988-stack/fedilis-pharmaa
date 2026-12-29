export type Language = 'en' | 'fr';
export type PageId = 'home' | 'about' | 'contact';
export type ProductFilter = 'all' | 'medicines' | 'specialty' | 'supplies';

export interface ProductCategory {
  id: string;
  filter: Exclude<ProductFilter, 'all'>;
  icon: 'pill' | 'heart' | 'shield' | 'flask' | 'baby' | 'medical';
  title: string;
  description: string;
  examples: string;
}

export interface SiteContent {
  meta: {
    htmlLang: Language;
    titles: Record<PageId, string>;
  };
  nav: {
    homeAria: string;
    about: string;
    products: string;
    commitments: string;
    howToOrder: string;
    contact: string;
    quote: string;
    switchLangAria: string;
    switchLangLabel: string;
    menuOpenAria: string;
    menuCloseAria: string;
  };
  footer: {
    tagline: string;
    infoLine: string;
    copyright: string;
  };
  home: {
    hero: {
      eyebrow: string;
      title: string;
      description: string;
      primaryCta: string;
      secondaryCta: string;
      imageAlt: string;
    };
    metrics: Array<{
      value: string;
      title: string;
      subtitle: string;
      accent?: 'navy' | 'teal';
    }>;
    products: {
      eyebrow: string;
      title: string;
      subtitle: string;
      filters: Array<{ id: ProductFilter; label: string }>;
      cta: string;
      items: ProductCategory[];
    };
    story: {
      eyebrow: string;
      title: string;
      description: string;
      photo1Alt: string;
      photo2Alt: string;
      commitments: Array<{
        icon: 'check' | 'snowflake' | 'clock' | 'headset';
        label: string;
      }>;
    };
    ordering: {
      eyebrow: string;
      title: string;
      cta: string;
      steps: Array<{
        number: string;
        title: string;
        description: string;
      }>;
    };
  };
  about: {
    hero: {
      eyebrow: string;
      title: string;
      description: string;
      imageAlt: string;
    };
    heritage: {
      eyebrow: string;
      title: string;
      paragraph1Before: string;
      paragraph1Italic: string;
      paragraph1After: string;
      paragraph2: string;
      facts: {
        hqLabel: string;
        hqValue: string;
        foundedLabel: string;
        foundedValue: string;
      };
      missionTitle: string;
      missionText: string;
      visionTitle: string;
      visionText: string;
      reachLabel: string;
      reachCities: string;
    };
    values: {
      eyebrow: string;
      title: string;
      items: Array<{
        icon: 'scale' | 'award' | 'handshake' | 'care';
        title: string;
        description: string;
      }>;
    };
    banner: {
      title: string;
      description: string;
      cta: string;
    };
  };
  contact: {
    hero: {
      eyebrow: string;
      title: string;
      description: string;
      cardText: string;
    };
    channels: {
      eyebrow: string;
      title: string;
      items: Array<{
        icon: 'phone' | 'mail' | 'truck';
        title: string;
        description: string;
        primaryText: string;
        primaryHref?: string;
        primaryMono?: boolean;
        secondaryText: string;
      }>;
    };
    coverage: {
      eyebrow: string;
      title: string;
      description: string;
      listLabel: string;
      hint: string;
      areas: Array<{ label: string; districtValue: string }>;
    };
    form: {
      title: string;
      subtitle: string;
      subjectLabel: string;
      subjects: Array<{ value: string; label: string }>;
      facilityLabel: string;
      facilityPlaceholder: string;
      managerLabel: string;
      managerPlaceholder: string;
      districtLabel: string;
      districts: Array<{ value: string; label: string }>;
      channelLabel: string;
      channels: Array<{ value: string; label: string }>;
      phoneLabel: string;
      phonePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submit: string;
      validationError: string;
      invalidEmail: string;
      invalidPhone: string;
      successMessage: string;
      refPrefix: string;
      refLabel: string;
      savedNote: string;
      openEmailBtn: string;
      newRequestBtn: string;
      recentTitle: string;
      clearHistoryBtn: string;
    };
  };
}

export const SITE_CONTACT = {
  phoneDisplay: '+225 07 13 60 82 05',
  phoneHref: 'tel:+2250713608205',
  email: 'info@fidelispharma.net',
  emailHref: 'mailto:info@fidelispharma.net',
  directorName: 'Dr Mohammad Mahdi Shehab',
};

export const SITE_CONTENT: Record<Language, SiteContent> = {
  en: {
    meta: {
      htmlLang: 'en',
      titles: {
        home: 'Fidelis Pharma — Trusted Medicines for Every Ivorian Family',
        about: 'About Us — Fidelis Pharma | Abidjan, Côte d’Ivoire',
        contact: 'Contact Us — Fidelis Pharma | Abidjan, Côte d’Ivoire',
      },
    },
    nav: {
      homeAria: 'Fidelis Pharma — Home',
      about: 'About Us',
      products: 'Products',
      commitments: 'Commitments',
      howToOrder: 'How to Order',
      contact: 'Contact',
      quote: 'Quote',
      switchLangAria: 'Switch to French version',
      switchLangLabel: 'EN',
      menuOpenAria: 'Open navigation menu',
      menuCloseAria: 'Close navigation menu',
    },
    footer: {
      tagline: 'Supplying better health',
      infoLine: 'Abidjan, Côte d’Ivoire · +225 07 13 60 82 05 · info@fidelispharma.net',
      copyright: '© 2026 Fidelis Pharma. All rights reserved.',
    },
    home: {
      hero: {
        eyebrow: 'Abidjan, Côte d’Ivoire · Supplying Better Health',
        title: 'Trusted medicines for every Ivorian family.',
        description:
          'Fidelis Pharma connects pharmacies, clinics, and hospitals across Côte d’Ivoire with verified, traceable medicines—delivered on time from our Abidjan hub.',
        primaryCta: 'Request catalog',
        secondaryCta: 'Our story',
        imageAlt:
          'Ivorian pharmacist handing a sealed medicine box to a smiling West African family in an Abidjan pharmacy',
      },
      metrics: [
        {
          value: '3',
          title: 'Core Categories',
          subtitle: 'Medicines & consumables',
          accent: 'navy',
        },
        {
          value: '24h',
          title: 'Quote Turnaround',
          subtitle: 'Direct Abidjan support',
          accent: 'teal',
        },
        {
          value: '100%',
          title: 'Verified Sourcing',
          subtitle: 'Full batch documentation',
          accent: 'navy',
        },
      ],
      products: {
        eyebrow: 'Product range',
        title: 'Three core categories for everyday care.',
        subtitle:
          'Every product batch is sourced from approved channels with full documentation for pharmacies, clinics, and hospitals.',
        filters: [
          { id: 'all', label: 'All Categories' },
          { id: 'medicines', label: 'Medicines' },
          { id: 'supplies', label: 'Medical Consumables' },
        ],
        cta: 'Request availability',
        items: [
          {
            id: 'essential-generics',
            filter: 'medicines',
            icon: 'pill',
            title: 'Essential & Generic Medicines',
            description: 'Widely prescribed medicines for everyday treatment needs.',
            examples: 'Analgesics · Antipyretics · Gastro',
          },
          {
            id: 'cardiovascular',
            filter: 'medicines',
            icon: 'heart',
            title: 'Cardiovascular Medications',
            description: 'Trusted treatments for hypertension and heart health.',
            examples: 'Antihypertensives · Lipid care',
          },
          {
            id: 'consumables',
            filter: 'supplies',
            icon: 'medical',
            title: 'Medical Consumables',
            description: 'Everyday supplies for pharmacies, clinics, and hospitals.',
            examples: 'Dressings · Gloves · Diagnostics',
          },
        ],
      },
      story: {
        eyebrow: 'Why Fidelis Pharma',
        title: 'From our hands to every family in Abidjan.',
        description:
          'Every delivery is backed by four strict commitments: verifiable sourcing, climate-conscious storage, punctual Abidjan dispatch, and direct access to our leadership team.',
        photo1Alt: 'Mother and child speaking with a pharmacist at a partner pharmacy in Abidjan',
        photo2Alt: 'Joyful multi-generational West African family relaxing at home',
        commitments: [
          { icon: 'check', label: 'Verifiable quality' },
          { icon: 'snowflake', label: 'Careful storage' },
          { icon: 'clock', label: 'On-time delivery' },
          { icon: 'headset', label: 'Dedicated support' },
        ],
      },
      ordering: {
        eyebrow: 'How to order',
        title: 'Simple ordering in three steps.',
        cta: 'Start an order',
        steps: [
          {
            number: '1',
            title: 'Request',
            description: 'Reach out for our full catalog and tailored pricing.',
          },
          {
            number: '2',
            title: 'Confirm',
            description: 'Approve your quantities and Abidjan delivery window.',
          },
          {
            number: '3',
            title: 'Receive',
            description: 'Your order arrives safely at your pharmacy or clinic.',
          },
        ],
      },
    },
    about: {
      hero: {
        eyebrow: 'Our story · Abidjan, Côte d’Ivoire',
        title: 'Rooted in Côte d’Ivoire, faithful to every family.',
        description:
          'Across West Africa, health is a sacred bond uniting generations. Based in Abidjan, Fidelis Pharma pairs international pharmaceutical rigor with African community solidarity to protect every home.',
        imageAlt:
          'Ivorian pharmacist speaking warmly with a mother and her son outside a community pharmacy in Abidjan',
      },
      heritage: {
        eyebrow: 'Identity & Culture',
        title: 'The meaning of “fidelis” at the heart of African hospitality.',
        paragraph1Before: 'Our name comes from the Latin ',
        paragraph1Italic: 'fidelis',
        paragraph1After:
          ', meaning faithful. In Côte d’Ivoire, keeping one’s word and caring for elders and children alike builds lasting trust. We bring that standard to every box of medicine we deliver.',
        paragraph2:
          'From Cocody to Plateau, Yopougon to Treichville and across the country, we support pharmacists, physicians, and midwives who care for Ivorian families every day.',
        facts: {
          hqLabel: 'Headquarters',
          hqValue: 'Abidjan, Côte d’Ivoire',
          foundedLabel: 'Founded',
          foundedValue: '2026',
        },
        missionTitle: 'Our mission',
        missionText:
          'To supply authentic, traceable medicines so every family in Côte d’Ivoire can rely on their care.',
        visionTitle: 'Our vision',
        visionText:
          'To become a benchmark pharmaceutical partner in Côte d’Ivoire and West Africa, known for integrity.',
        reachLabel: 'Serving Greater Abidjan & Beyond',
        reachCities: 'Cocody · Plateau · Yopougon · Treichville · Marcory',
      },
      values: {
        eyebrow: 'Values & Impact',
        title: 'Four values inspired by community solidarity.',
        items: [
          {
            icon: 'scale',
            title: 'Integrity',
            description: 'Zero tolerance for non-compliant products: every batch comes from approved channels.',
          },
          {
            icon: 'award',
            title: 'Quality',
            description: 'Storage meeting tropical climate standards all the way to your pharmacy.',
          },
          {
            icon: 'handshake',
            title: 'Reliability',
            description: 'Promises kept on stock availability and agreed delivery timelines.',
          },
          {
            icon: 'care',
            title: 'Care',
            description: 'Attention to Ivorian families guides every decision we make.',
          },
        ],
      },
      banner: {
        title: 'Partnering for a pharmacy, clinic, or hospital?',
        description:
          'Connect directly with Dr Mohammad Mahdi Shehab to receive our full catalog.',
        cta: 'Contact our team',
      },
    },
    contact: {
      hero: {
        eyebrow: 'Contact & Support · Abidjan, Côte d’Ivoire',
        title: 'Working together, close to your community.',
        description:
          'A dedicated team in Abidjan supporting pharmacies, clinics, and hospitals across Côte d’Ivoire — from product selection to delivery at your facility.',
        cardText:
          'Direct assistance in English and French for catalog requests, pro forma quotes, and delivery tracking.',
      },
      channels: {
        eyebrow: 'Local support channels',
        title: 'Support tailored to Côte d’Ivoire healthcare operations.',
        items: [
          {
            icon: 'phone',
            title: 'Direct Line & WhatsApp Pro',
            description:
              'Connect quickly with our Abidjan team to check stock availability or confirm an urgent order.',
            primaryText: SITE_CONTACT.phoneDisplay,
            primaryHref: SITE_CONTACT.phoneHref,
            primaryMono: true,
            secondaryText: 'Mon – Sat · 08:00 – 18:00 GMT',
          },
          {
            icon: 'mail',
            title: 'Catalog & Pro Forma Quotes',
            description:
              'Receive our full product list, pharmacy pricing, and traceability documentation by email within 24 business hours.',
            primaryText: SITE_CONTACT.email,
            primaryHref: SITE_CONTACT.emailHref,
            primaryMono: false,
            secondaryText: 'English & French support',
          },
          {
            icon: 'truck',
            title: 'Abidjan & Regional Delivery',
            description:
              'Daily routes across Greater Abidjan and coordinated dispatches to interior cities.',
            primaryText: 'Abidjan, Côte d’Ivoire',
            secondaryText: 'Plateau, Cocody, Marcory, Yopougon',
          },
        ],
      },
      coverage: {
        eyebrow: 'Service coverage',
        title: 'Close to your pharmacy or clinic.',
        description:
          'Select your district or city below or in the form so our logistics team can prepare your quote and delivery window.',
        listLabel: 'Districts & Cities Covered',
        hint: 'Click any location to pre-select it in the request form.',
        areas: [
          { label: 'Plateau', districtValue: 'Abidjan — Plateau' },
          { label: 'Cocody', districtValue: 'Abidjan — Cocody' },
          { label: 'Marcory', districtValue: 'Abidjan — Marcory' },
          { label: 'Treichville', districtValue: 'Abidjan — Treichville' },
          { label: 'Yopougon', districtValue: 'Abidjan — Yopougon' },
          { label: 'Bouaké', districtValue: 'Upcountry' },
          { label: 'Yamoussoukro', districtValue: 'Upcountry' },
          { label: 'San-Pédro', districtValue: 'Upcountry' },
        ],
      },
      form: {
        title: 'Send a request to Fidelis Pharma',
        subtitle:
          'Share your requirements to receive our catalog, a quote, or delivery assistance.',
        subjectLabel: 'Inquiry type',
        subjects: [
          { value: 'Catalog & Pricing', label: 'Request full catalog and pricing' },
          { value: 'Order Quote', label: 'Request a quote for an order' },
          { value: 'Delivery Tracking', label: 'Track an active delivery' },
          { value: 'Partnership', label: 'Establish a pharmacy or hospital partnership' },
        ],
        facilityLabel: 'Facility / Pharmacy',
        facilityPlaceholder: 'Sainte-Marie Pharmacy',
        managerLabel: 'Contact name',
        managerPlaceholder: 'Dr Konan Brou',
        districtLabel: 'District / City',
        districts: [
          { value: 'Abidjan — Cocody', label: 'Abidjan — Cocody' },
          { value: 'Abidjan — Plateau', label: 'Abidjan — Plateau' },
          { value: 'Abidjan — Marcory', label: 'Abidjan — Marcory' },
          { value: 'Abidjan — Treichville', label: 'Abidjan — Treichville' },
          { value: 'Abidjan — Yopougon', label: 'Abidjan — Yopougon' },
          { value: 'Upcountry', label: 'Upcountry (Bouaké / Yamoussoukro / San-Pédro)' },
        ],
        channelLabel: 'Preferred reply channel',
        channels: [
          { value: 'WhatsApp (+225)', label: 'WhatsApp (+225)' },
          { value: 'Phone call', label: 'Phone call' },
          { value: 'Email', label: 'Email' },
        ],
        phoneLabel: 'Phone / WhatsApp',
        phonePlaceholder: '+225 07 00 00 00 00',
        emailLabel: 'Business email',
        emailPlaceholder: 'direction@pharmacy-ci.com',
        messageLabel: 'Order details',
        messagePlaceholder:
          'Specify categories (antimalarials, antibiotics, consumables...) and estimated quantities.',
        submit: 'Send request',
        validationError: 'Please complete all required fields.',
        invalidEmail: 'Please enter a valid business email address.',
        invalidPhone: 'Please enter a valid phone or WhatsApp number.',
        successMessage: 'Request sent.',
        refPrefix: 'FP',
        refLabel: 'Reference',
        savedNote: 'Saved in your browser history for quick reference.',
        openEmailBtn: 'Send via Email',
        newRequestBtn: 'Submit another request',
        recentTitle: 'Your recent inquiries',
        clearHistoryBtn: 'Clear',
      },
    },
  },
  fr: {
    meta: {
      htmlLang: 'fr',
      titles: {
        home: 'Fidelis Pharma — Des médicaments fiables pour chaque famille ivoirienne',
        about: 'À propos — Fidelis Pharma | Abidjan, Côte d’Ivoire',
        contact: 'Contact — Fidelis Pharma | Abidjan, Côte d’Ivoire',
      },
    },
    nav: {
      homeAria: 'Fidelis Pharma — Accueil',
      about: 'À propos',
      products: 'Nos produits',
      commitments: 'Engagements',
      howToOrder: 'Comment commander',
      contact: 'Contact',
      quote: 'Devis',
      switchLangAria: 'Passer à la version anglaise',
      switchLangLabel: 'FR',
      menuOpenAria: 'Ouvrir le menu de navigation',
      menuCloseAria: 'Fermer le menu de navigation',
    },
    footer: {
      tagline: 'Pour une meilleure santé',
      infoLine: 'Abidjan, Côte d’Ivoire · +225 07 13 60 82 05 · info@fidelispharma.net',
      copyright: '© 2026 Fidelis Pharma. Tous droits réservés.',
    },
    home: {
      hero: {
        eyebrow: 'Abidjan, Côte d’Ivoire · Pour une meilleure santé',
        title: 'Des médicaments fiables pour chaque famille ivoirienne.',
        description:
          'Fidelis Pharma relie les pharmacies, cliniques et hôpitaux de Côte d’Ivoire à des médicaments vérifiés et traçables, livrés à temps depuis notre plateforme d’Abidjan.',
        primaryCta: 'Demander le catalogue',
        secondaryCta: 'Notre histoire',
        imageAlt:
          'Pharmacien ivoirien remettant une boîte de médicament scellée à une famille souriante dans une pharmacie d’Abidjan',
      },
      metrics: [
        {
          value: '3',
          title: 'Catégories principales',
          subtitle: 'Médicaments et consommables',
          accent: 'navy',
        },
        {
          value: '24h',
          title: 'Délai de devis',
          subtitle: 'Accompagnement direct à Abidjan',
          accent: 'teal',
        },
        {
          value: '100%',
          title: 'Sources vérifiées',
          subtitle: 'Traçabilité complète des lots',
          accent: 'navy',
        },
      ],
      products: {
        eyebrow: 'Notre gamme',
        title: 'Trois catégories clés pour les soins quotidiens.',
        subtitle:
          'Chaque lot provient de circuits agréés avec une documentation complète pour les pharmacies, cliniques et hôpitaux.',
        filters: [
          { id: 'all', label: 'Toutes catégories' },
          { id: 'medicines', label: 'Médicaments' },
          { id: 'supplies', label: 'Consommables médicaux' },
        ],
        cta: 'Vérifier la disponibilité',
        items: [
          {
            id: 'essential-generics',
            filter: 'medicines',
            icon: 'pill',
            title: 'Médicaments essentiels et génériques',
            description: 'Médicaments couramment prescrits pour les soins de tous les jours.',
            examples: 'Antalgiques · Antipyrétiques · Gastro',
          },
          {
            id: 'cardiovascular',
            filter: 'medicines',
            icon: 'heart',
            title: 'Médicaments cardiovasculaires',
            description: 'Traitements fiables pour l’hypertension et la santé cardiaque.',
            examples: 'Antihypertenseurs · Suivi lipidique',
          },
          {
            id: 'consumables',
            filter: 'supplies',
            icon: 'medical',
            title: 'Consommables médicaux',
            description: 'Fournitures essentielles pour les pharmacies, cliniques et hôpitaux.',
            examples: 'Pansements · Gants · Diagnostic',
          },
        ],
      },
      story: {
        eyebrow: 'Pourquoi Fidelis Pharma',
        title: 'De nos mains à chaque famille d’Abidjan.',
        description:
          'Chaque livraison repose sur quatre engagements stricts : un approvisionnement vérifiable, une conservation adaptée au climat, une expédition ponctuelle à Abidjan et un accès direct à notre direction.',
        photo1Alt: 'Mère et enfant échangeant avec une pharmacienne dans une officine partenaire à Abidjan',
        photo2Alt: 'Famille ouest-africaine épanouie de plusieurs générations à la maison',
        commitments: [
          { icon: 'check', label: 'Qualité vérifiable' },
          { icon: 'snowflake', label: 'Stockage maîtrisé' },
          { icon: 'clock', label: 'Livraison ponctuelle' },
          { icon: 'headset', label: 'Suivi dédié' },
        ],
      },
      ordering: {
        eyebrow: 'Comment commander',
        title: 'Une commande simple en trois étapes.',
        cta: 'Lancer une commande',
        steps: [
          {
            number: '1',
            title: 'Demander',
            description: 'Contactez-nous pour recevoir notre catalogue complet et nos tarifs adaptés.',
          },
          {
            number: '2',
            title: 'Confirmer',
            description: 'Validez vos quantités et votre créneau de livraison à Abidjan.',
          },
          {
            number: '3',
            title: 'Recevoir',
            description: 'Votre commande arrive en toute sécurité dans votre pharmacie ou clinique.',
          },
        ],
      },
    },
    about: {
      hero: {
        eyebrow: 'Notre histoire · Abidjan, Côte d’Ivoire',
        title: 'Enracinés en Côte d’Ivoire, fidèles à chaque famille.',
        description:
          'En Afrique de l’Ouest, la santé est un lien sacré qui unit les générations. Basée à Abidjan, Fidelis Pharma allie rigueur pharmaceutique internationale et sens africain de la solidarité pour protéger chaque foyer.',
        imageAlt:
          'Pharmacien ivoirien échangeant chaleureusement avec une mère et son fils devant une officine à Abidjan',
      },
      heritage: {
        eyebrow: 'Identité & Culture',
        title: 'Le sens de « fidelis » au cœur de l’hospitalité africaine.',
        paragraph1Before: 'Notre nom vient du latin ',
        paragraph1Italic: 'fidelis',
        paragraph1After:
          ', qui signifie fidèle. En Côte d’Ivoire, la parole donnée et le respect des aînés comme des plus jeunes fondent la confiance durable. Nous appliquons cette exigence à chaque boîte de médicament livrée.',
        paragraph2:
          'De Cocody au Plateau, de Yopougon à Treichville et dans tout le pays, nous soutenons les pharmaciens, médecins et sages-femmes qui veillent quotidiennement sur les familles ivoiriennes.',
        facts: {
          hqLabel: 'Siège social',
          hqValue: 'Abidjan, Côte d’Ivoire',
          foundedLabel: 'Fondation',
          foundedValue: '2026',
        },
        missionTitle: 'Notre mission',
        missionText:
          'Fournir des médicaments authentiques et traçables afin que chaque famille en Côte d’Ivoire puisse compter sur ses soins.',
        visionTitle: 'Notre vision',
        visionText:
          'Devenir un pilier pharmaceutique de référence en Côte d’Ivoire et en Afrique de l’Ouest, reconnu pour son intégrité.',
        reachLabel: 'Grand Abidjan & Côte d’Ivoire',
        reachCities: 'Cocody · Plateau · Yopougon · Treichville · Marcory',
      },
      values: {
        eyebrow: 'Nos valeurs & Impact',
        title: 'Quatre valeurs inspirées par la solidarité communautaire.',
        items: [
          {
            icon: 'scale',
            title: 'Intégrité',
            description:
              'Tolérance zéro face aux produits non conformes : chaque lot provient de circuits agréés.',
          },
          {
            icon: 'award',
            title: 'Qualité',
            description:
              'Conservation respectant les normes climatiques tropicales jusqu’à votre officine.',
          },
          {
            icon: 'handshake',
            title: 'Fiabilité',
            description:
              'Une parole tenue sur les disponibilités et les délais de livraison convenus.',
          },
          {
            icon: 'care',
            title: 'Bienveillance',
            description:
              'L’attention portée aux familles ivoiriennes guide chacune de nos décisions.',
          },
        ],
      },
      banner: {
        title: 'Partenaire d’une pharmacie, clinique ou hôpital ?',
        description:
          'Échangez directement avec Dr Mohammad Mahdi Shehab pour recevoir notre catalogue complet.',
        cta: 'Contacter l’équipe',
      },
    },
    contact: {
      hero: {
        eyebrow: 'Contact & Support · Abidjan, Côte d’Ivoire',
        title: 'Travaillons ensemble, en toute proximité.',
        description:
          'Une équipe dédiée à Abidjan pour accompagner les pharmacies, cliniques et hôpitaux de Côte d’Ivoire — du choix des références jusqu’à la livraison dans votre établissement.',
        cardText:
          'Réponse directe en français et en anglais pour vos demandes de catalogue, devis pro forma et suivis de livraison.',
      },
      channels: {
        eyebrow: 'Canaux d’assistance locaux',
        title: 'Un support adapté aux réalités du terrain ivoirien.',
        items: [
          {
            icon: 'phone',
            title: 'Ligne directe & WhatsApp Pro',
            description:
              'Échangez rapidement avec notre équipe à Abidjan pour vérifier une disponibilité ou confirmer une commande urgente.',
            primaryText: SITE_CONTACT.phoneDisplay,
            primaryHref: SITE_CONTACT.phoneHref,
            primaryMono: true,
            secondaryText: 'Lun – Sam · 08h00 – 18h00 GMT',
          },
          {
            icon: 'mail',
            title: 'Catalogue & Devis Pro Forma',
            description:
              'Recevez notre liste de produits, nos tarifs officinaux et les documents de traçabilité par e-mail sous 24 heures ouvrées.',
            primaryText: SITE_CONTACT.email,
            primaryHref: SITE_CONTACT.emailHref,
            primaryMono: false,
            secondaryText: 'Service en français et en anglais',
          },
          {
            icon: 'truck',
            title: 'Livraison Abidjan & Régions',
            description:
              'Tournées quotidiennes sur le Grand Abidjan et expéditions sécurisées vers les villes de l’intérieur.',
            primaryText: 'Abidjan, Côte d’Ivoire',
            secondaryText: 'Plateau, Cocody, Marcory, Yopougon',
          },
        ],
      },
      coverage: {
        eyebrow: 'Zones desservies',
        title: 'Proches de votre officine ou clinique.',
        description:
          'Sélectionnez votre commune ou ville ci-dessous ou dans le formulaire afin que notre équipe logistique planifie votre devis et votre créneau de livraison.',
        listLabel: 'Communes & Villes couvertes',
        hint: 'Cliquez sur une zone pour la présélectionner dans le formulaire.',
        areas: [
          { label: 'Plateau', districtValue: 'Abidjan — Plateau' },
          { label: 'Cocody', districtValue: 'Abidjan — Cocody' },
          { label: 'Marcory', districtValue: 'Abidjan — Marcory' },
          { label: 'Treichville', districtValue: 'Abidjan — Treichville' },
          { label: 'Yopougon', districtValue: 'Abidjan — Yopougon' },
          { label: 'Bouaké', districtValue: 'Intérieur' },
          { label: 'Yamoussoukro', districtValue: 'Intérieur' },
          { label: 'San-Pédro', districtValue: 'Intérieur' },
        ],
      },
      form: {
        title: 'Envoyer une demande à Fidelis Pharma',
        subtitle:
          'Précisez votre besoin pour recevoir notre catalogue, un devis ou un suivi de livraison.',
        subjectLabel: 'Objet de votre demande',
        subjects: [
          { value: 'Catalogue & Tarifs', label: 'Demander le catalogue complet et les tarifs' },
          { value: 'Devis commande', label: 'Obtenir un devis pour une commande' },
          { value: 'Suivi de livraison', label: 'Suivi d’une livraison en cours' },
          { value: 'Partenariat', label: 'Établir un partenariat officinal ou hospitalier' },
        ],
        facilityLabel: 'Établissement / Pharmacie',
        facilityPlaceholder: 'Pharmacie Sainte-Marie',
        managerLabel: 'Nom du responsable',
        managerPlaceholder: 'Dr Konan Brou',
        districtLabel: 'Commune / Ville',
        districts: [
          { value: 'Abidjan — Cocody', label: 'Abidjan — Cocody' },
          { value: 'Abidjan — Plateau', label: 'Abidjan — Plateau' },
          { value: 'Abidjan — Marcory', label: 'Abidjan — Marcory' },
          { value: 'Abidjan — Treichville', label: 'Abidjan — Treichville' },
          { value: 'Abidjan — Yopougon', label: 'Abidjan — Yopougon' },
          { value: 'Intérieur', label: 'Intérieur (Bouaké / Yamoussoukro / San-Pédro)' },
        ],
        channelLabel: 'Canal de réponse préféré',
        channels: [
          { value: 'WhatsApp (+225)', label: 'WhatsApp (+225)' },
          { value: 'Appel téléphonique', label: 'Appel téléphonique' },
          { value: 'E-mail', label: 'E-mail' },
        ],
        phoneLabel: 'Téléphone / WhatsApp',
        phonePlaceholder: '+225 07 00 00 00 00',
        emailLabel: 'E-mail professionnel',
        emailPlaceholder: 'direction@pharmacie-ci.com',
        messageLabel: 'Détails de votre besoin',
        messagePlaceholder:
          'Indiquez vos catégories (antipaludiques, antibiotiques, consommables...) et quantités souhaitées.',
        submit: 'Envoyer la demande',
        validationError: 'Veuillez remplir tous les champs obligatoires.',
        invalidEmail: 'Veuillez saisir une adresse e-mail professionnelle valide.',
        invalidPhone: 'Veuillez saisir un numéro de téléphone ou WhatsApp valide.',
        successMessage: 'Demande envoyée.',
        refPrefix: 'FP',
        refLabel: 'Référence',
        savedNote: 'Enregistrée dans votre navigateur pour consultation rapide.',
        openEmailBtn: 'Envoyer par e-mail',
        newRequestBtn: 'Nouvelle demande',
        recentTitle: 'Vos demandes récentes',
        clearHistoryBtn: 'Effacer',
      },
    },
  },
};
