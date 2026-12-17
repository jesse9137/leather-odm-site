import type { Locale } from './config';

export interface TranslationDict {
  meta: {
    homeTitle: string;
    homeDesc: string;
    collectionsTitle: string;
    collectionsDesc: string;
    odmTitle: string;
    odmDesc: string;
    aboutTitle: string;
    aboutDesc: string;
    contactTitle: string;
    contactDesc: string;
  };
  nav: {
    home: string;
    collections: string;
    odmProcess: string;
    about: string;
    contact: string;
    requestQuote: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    scrollHint: string;
  };
  metrics: {
    years: string;
    moq: string;
    sampling: string;
    capacity: string;
  };
  home: {
    featuredEyebrow: string;
    featuredTitle: string;
    featuredSubtitle: string;
    viewAll: string;
    craftEyebrow: string;
    craftTitle: string;
    craftBody: string;
    craftPoints: { title: string; desc: string }[];
    craftCta: string;
    processEyebrow: string;
    processTitle: string;
    processSteps: { step: string; title: string; desc: string }[];
    ctaEyebrow: string;
    ctaTitle: string;
    ctaBody: string;
    ctaButton: string;
  };
  collections: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filterAll: string;
    categories: {
      tote: string;
      crossbody: string;
      briefcase: string;
      backpack: string;
    };
    moqLabel: string;
    sampleLabel: string;
    viewSpecs: string;
    emptyState: string;
  };
  product: {
    backToCollections: string;
    skuLabel: string;
    moqLabel: string;
    sampleLeadLabel: string;
    bulkLeadLabel: string;
    materialLabel: string;
    dimensionsLabel: string;
    hardwareLabel: string;
    liningLabel: string;
    customizationTitle: string;
    customizationItems: string[];
    inquiryTitle: string;
    inquirySubtitle: string;
    relatedTitle: string;
  };
  odm: {
    eyebrow: string;
    title: string;
    subtitle: string;
    capabilitiesTitle: string;
    capabilities: { title: string; detail: string; spec: string }[];
    materialsEyebrow: string;
    materialsTitle: string;
    materials: { name: string; origin: string; desc: string }[];
    faqEyebrow: string;
    faqTitle: string;
    faqs: { q: string; a: string }[];
  };
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    storyTitle: string;
    storyP1: string;
    storyP2: string;
    standardsTitle: string;
    standards: { code: string; title: string; desc: string }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    directTitle: string;
    emailLabel: string;
    whatsappLabel: string;
    atelierLabel: string;
    responseNote: string;
    form: {
      name: string;
      namePlaceholder: string;
      company: string;
      companyPlaceholder: string;
      email: string;
      emailPlaceholder: string;
      quantity: string;
      quantityOptions: string[];
      styleRef: string;
      styleRefPlaceholder: string;
      message: string;
      messagePlaceholder: string;
      submit: string;
      submitting: string;
      successTitle: string;
      successBody: string;
      errorBody: string;
      privacyNote: string;
    };
  };
  footer: {
    desc: string;
    navTitle: string;
    capabilitiesTitle: string;
    capabilitiesList: string[];
    contactTitle: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Locale, TranslationDict> = {
  en: {
    meta: {
      homeTitle: 'ATELIER VÉRA | Luxury Leather Bag ODM & Private Label Manufacturer',
      homeDesc:
        'B2B minimalist luxury leather handbag ODM & OEM manufacturer for European and North American brands. Low MOQ from 50 pcs, LWG-certified calfskin, 7-day prototyping.',
      collectionsTitle: 'ODM Leather Bag Collections | ATELIER VÉRA',
      collectionsDesc:
        'Explore private-label ready silhouettes: architectural totes, structured crossbodies, executive briefcases, and minimalist leather backpacks.',
      odmTitle: 'ODM Customization & Leather Craftsmanship | ATELIER VÉRA',
      odmDesc:
        'End-to-end leather goods ODM service: Italian & LWG-certified hides, custom hardware molding, foil/debossed branding, 7–10 day sample turnaround.',
      aboutTitle: 'About Our Atelier | ATELIER VÉRA Leather Goods Manufacturer',
      aboutDesc:
        '15+ years crafting quiet-luxury leather handbags for independent labels and heritage houses across Europe and North America.',
      contactTitle: 'Request an ODM Quote | ATELIER VÉRA',
      contactDesc:
        'Start your custom leather bag collection. Receive leather swatch guidance, pricing tiers, and sample timelines within 24 hours.',
    },
    nav: {
      home: 'Home',
      collections: 'Collections',
      odmProcess: 'ODM Process',
      about: 'Atelier',
      contact: 'Contact',
      requestQuote: 'Request Quote',
    },
    hero: {
      eyebrow: 'Private Label & ODM Leather Atelier',
      titleLine1: 'Quiet Luxury,',
      titleLine2: 'Crafted for Your Label.',
      subtitle:
        'We partner with contemporary European and North American fashion houses to develop architectural full-grain leather handbags—from technical sketches to LWG-certified production.',
      ctaPrimary: 'Explore ODM Catalog',
      ctaSecondary: 'Start Custom Inquiry',
      scrollHint: 'Scroll to discover',
    },
    metrics: {
      years: 'Years of Craft',
      moq: 'Starting MOQ',
      sampling: 'Sample Lead Time',
      capacity: 'Monthly Capacity',
    },
    home: {
      featuredEyebrow: 'Private-Label Ready Silhouettes',
      featuredTitle: 'Signature ODM Collection',
      featuredSubtitle:
        'Each silhouette is engineered as a customizable foundation—adapt leather grain, dimensions, hardware finish, lining, and debossed branding to match your brand DNA.',
      viewAll: 'View Full Catalog',
      craftEyebrow: 'Materiality & Precision',
      craftTitle: 'Built to European Luxury Standards',
      craftBody:
        'Every hide is hand-selected from LWG Gold-rated tanneries. Our master patternmakers combine traditional saddle-stitching discipline with modern edge-painting durability.',
      craftPoints: [
        {
          title: 'Traceable Full-Grain & Veg-Tan Hides',
          desc: 'Italian pebble calfskin, French box leather, and bio-based alternatives with full REACH compliance.',
        },
        {
          title: 'Bespoke Hardware & Mold Development',
          desc: 'Solid brass and zinc-alloy clasps plated in brushed gold, palladium, or gunmetal with custom logo engraving.',
        },
        {
          title: 'Low-MOQ Launch Flexibility',
          desc: 'Start from 50 pieces per style/colorway so emerging and established labels can scale without overstock.',
        },
      ],
      craftCta: 'Explore ODM Capabilities',
      processEyebrow: 'From Concept to Shipment',
      processTitle: 'Four-Stage ODM Workflow',
      processSteps: [
        {
          step: '01',
          title: 'Brief & Silhouette Selection',
          desc: 'Choose from our ODM archive or share your tech pack, moodboard, and target retail price.',
        },
        {
          step: '02',
          title: 'Leather & Hardware Curation',
          desc: 'We ship physical leather swatch books and hardware finishes for tactile approval.',
        },
        {
          step: '03',
          title: 'Rapid Prototyping (7–10 Days)',
          desc: 'In-house patternmakers craft your first counter sample with bespoke logo embossing.',
        },
        {
          step: '04',
          title: 'Bulk Production & 4-Point QC',
          desc: '25–35 day bulk turnaround with AQL 2.5 inspection, dust bags, and DDP/FOB global logistics.',
        },
      ],
      ctaEyebrow: 'Develop Your Next Collection',
      ctaTitle: 'Ready to Build Your Signature Leather Line?',
      ctaBody:
        'Share your target styles, quantity, or tech pack. Our merchandising directors respond with costing estimates and swatch options within 24 business hours.',
      ctaButton: 'Request ODM Dossier & Quote',
    },
    collections: {
      eyebrow: 'ODM Archive',
      title: 'Private-Label Silhouettes',
      subtitle:
        'Minimalist architectural shapes engineered for effortless customization. Filter by category to inspect specifications, MOQ, and customization options.',
      filterAll: 'All Styles',
      categories: {
        tote: 'Totes',
        crossbody: 'Crossbody',
        briefcase: 'Briefcases',
        backpack: 'Backpacks',
      },
      moqLabel: 'MOQ',
      sampleLabel: 'Sample',
      viewSpecs: 'View Specifications',
      emptyState: 'No silhouettes match this filter.',
    },
    product: {
      backToCollections: 'Back to Collections',
      skuLabel: 'Style Code',
      moqLabel: 'Minimum Order',
      sampleLeadLabel: 'Sample Lead Time',
      bulkLeadLabel: 'Bulk Production',
      materialLabel: 'Primary Leather',
      dimensionsLabel: 'Dimensions (W × H × D)',
      hardwareLabel: 'Hardware Finish',
      liningLabel: 'Interior Lining',
      customizationTitle: 'ODM Customization Options',
      customizationItems: [
        'Blind debossing, gold/silver foil stamping, or custom metal logo plaque',
        'Over 60+ stocked full-grain, pebble, suede, and recycled vegan leather swatches',
        'Adjustable strap lengths, laptop sleeve sizing, and interior pocket architecture',
        'Custom organic cotton dust bags, rigid magnetic gift boxes, and hangtags',
      ],
      inquiryTitle: 'Request Quote & Swatches for This Style',
      inquirySubtitle: 'Reference code is pre-filled. Tell us your preferred leather, colors, and target quantity.',
      relatedTitle: 'Other ODM Silhouettes',
    },
    odm: {
      eyebrow: 'Bespoke Manufacturing',
      title: 'ODM & Private Label Process',
      subtitle:
        'Seamless technical development for independent luxury brands, concept stores, and established fashion houses.',
      capabilitiesTitle: 'Customization Matrix',
      capabilities: [
        {
          title: 'Branding & Logo Execution',
          detail: 'Blind debossing, hot-foil stamping (gold, silver, tonal), custom metal plaques, and woven interior labels.',
          spec: 'Mold fee credited on bulk orders > 300 pcs',
        },
        {
          title: 'Custom Hardware & Plating',
          detail: 'Bespoke turn-locks, clasps, zipper pulls, and D-rings with anti-tarnish vacuum PVD plating.',
          spec: 'Brushed Brass / Champagne Gold / Palladium / Gunmetal',
        },
        {
          title: 'Packaging & Unboxing',
          detail: 'Heavyweight organic cotton dust bags, FSC-certified rigid boxes, branded tissue, and care cards.',
          spec: '100% Plastic-free European retail standards',
        },
        {
          title: 'Quality Assurance',
          detail: 'Four-stage inspection covering hide grading, edge paint adhesion, stitch tension (7–9 SPI), and pull-tests.',
          spec: 'AQL 2.5 Standard · Third-party SGS/Intertek welcome',
        },
      ],
      materialsEyebrow: 'Curated Tannery Partners',
      materialsTitle: 'Signature Leather Library',
      materials: [
        {
          name: 'Italian Full-Grain Calfskin',
          origin: 'LWG Gold Rated',
          desc: 'Supple hand-feel with natural micro-grain, ideal for structured totes and timeless flap crossbodies.',
        },
        {
          name: 'Vegetable-Tanned Saddle Leather',
          origin: 'Chrome-Free',
          desc: 'Rich, firm architectural body that develops a warm patina over years of daily wear.',
        },
        {
          name: 'Bio-Based & Recycled Microfiber',
          origin: 'GRS / REACH Certified',
          desc: 'Next-generation animal-free luxury alternative engineered for abrasion resistance and refined matte texture.',
        },
      ],
      faqEyebrow: 'Procurement Clarity',
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        {
          q: 'What is your Minimum Order Quantity (MOQ) for ODM styles?',
          a: 'Our standard MOQ is 50 pieces per style per color for existing ODM silhouettes, and 100 pieces per style for fully bespoke OEM patterns with custom hardware molds.',
        },
        {
          q: 'How long does sampling take and is the sample fee refundable?',
          a: 'Counter samples from our ODM archive take 7–10 business days. Custom tech-pack prototypes take 12–15 days. Sample fees are 100% credited toward your first bulk production order.',
        },
        {
          q: 'Do you ship DDP to the EU, UK, and United States?',
          a: 'Yes. We offer FOB, CIF, and door-to-door DDP air or sea freight directly to your warehouse or 3PL fulfillment center across Europe, the UK, North America, and Australia.',
        },
        {
          q: 'Can you sign an NDA to protect our exclusive designs?',
          a: 'Absolutely. We sign mutual NDAs before reviewing any sketches or tech packs, and exclusive client molds are locked in segregated storage.',
        },
      ],
    },
    about: {
      eyebrow: 'The Atelier',
      title: 'Precision Craftsmanship Behind Quiet Luxury Labels',
      lead: 'Founded in 2011, Atelier Véra bridges European minimalist design sensibilities with disciplined, transparent leathercraft production.',
      storyTitle: 'Why Independent Luxury Brands Stay With Us',
      storyP1:
        'Launching a leather goods line often forces founders to choose between inflexible mega-factories with high MOQs or small workshops lacking consistent quality control. We built Atelier Véra specifically to bridge that gap.',
      storyP2:
        'Our 45-artisan workshop integrates in-house CAD patternmaking, edge-finishing specialists, and English/German/French-speaking merchandisers—ensuring every stitch, proportion, and delivery date meets European boutique expectations.',
      standardsTitle: 'Certifications & Compliance',
      standards: [
        { code: 'LWG', title: 'Leather Working Group', desc: 'Direct sourcing from LWG Gold & Silver audited tanneries.' },
        { code: 'BSCI', title: 'Ethical Manufacturing', desc: 'Verified fair wages, safe working environments, and transparent audits.' },
        { code: 'REACH', title: 'EU Chemical Compliance', desc: 'Lead-free hardware and azo-free dyes certified for EU & US markets.' },
        { code: 'ISO', title: 'ISO 9001:2015', desc: 'Documented quality management from raw hide intake to final packing.' },
      ],
    },
    contact: {
      eyebrow: 'Start a Conversation',
      title: 'Request Your ODM Quote',
      subtitle:
        'Whether you are launching an inaugural capsule or scaling an established brand, share your project scope below for a tailored quotation and swatch book dispatch.',
      directTitle: 'Direct Atelier Desk',
      emailLabel: 'Merchandising Email',
      whatsappLabel: 'WhatsApp Direct',
      atelierLabel: 'Atelier & Sample Room',
      responseNote: 'Average response time: under 24 business hours (Mon–Sat, GMT+8).',
      form: {
        name: 'Full Name *',
        namePlaceholder: 'Claire Laurent',
        company: 'Brand / Company *',
        companyPlaceholder: 'Maison Solène Paris',
        email: 'Work Email *',
        emailPlaceholder: 'claire@maisonsolene.com',
        quantity: 'Estimated Order Quantity',
        quantityOptions: ['50 – 100 pcs (Capsule Launch)', '100 – 300 pcs', '300 – 1,000 pcs', '1,000+ pcs (Wholesale / Chain)'],
        styleRef: 'Style Reference (Optional)',
        styleRefPlaceholder: 'e.g. AV-T01 or Custom Tech Pack',
        message: 'Project Details *',
        messagePlaceholder:
          'Tell us about your preferred silhouettes, leather type, target retail price, or desired delivery timeline...',
        submit: 'Send ODM Inquiry',
        submitting: 'Sending Inquiry...',
        successTitle: 'Inquiry Received',
        successBody:
          'Thank you. Our merchandising team has received your brief and will reply with costing & swatch options within 24 hours.',
        errorBody:
          'Direct submission is not configured yet—opening your email client with your inquiry details pre-filled.',
        privacyNote: 'Protected under strict NDA upon request. We never share client briefs.',
      },
    },
    footer: {
      desc: 'Minimalist luxury leather handbag ODM & private label manufacturer serving European and North American contemporary brands.',
      navTitle: 'Navigation',
      capabilitiesTitle: 'ODM Capabilities',
      capabilitiesList: [
        'Low-MOQ Private Label (50+ pcs)',
        'Italian & LWG Full-Grain Leather',
        'Custom Hardware & Logo Molding',
        'EU / US DDP Door-to-Door Logistics',
      ],
      contactTitle: 'Atelier Desk',
      copyright: 'All rights reserved. Crafted for contemporary leather brands.',
    },
  },

  de: {
    meta: {
      homeTitle: 'ATELIER VÉRA | Luxus-Ledertaschen ODM & Private-Label-Hersteller',
      homeDesc:
        'B2B-Hersteller für minimalistische Luxus-Ledertaschen (ODM/OEM) für europäische Marken. MOQ ab 50 Stück, LWG-zertifiziertes Kalbsleder, 7–10 Tage Musterbau.',
      collectionsTitle: 'ODM-Ledertaschen Kollektion | ATELIER VÉRA',
      collectionsDesc:
        'Entdecken Sie Private-Label-Silhouetten: architektonische Shopper, strukturierte Umhängetaschen, Business-Aktentaschen und Lederrucksäcke.',
      odmTitle: 'ODM-Fertigung & Lederhandwerk | ATELIER VÉRA',
      odmDesc:
        'Kompletter ODM-Service für Lederwaren: LWG-zertifizierte Häute, individuelle Metallbeschläge, Blind- & Folienprägung, schnelle Prototypen.',
      aboutTitle: 'Über Unser Atelier | ATELIER VÉRA Ledermanufaktur',
      aboutDesc:
        'Über 15 Jahre Erfahrung in der Fertigung von Quiet-Luxury-Ledertaschen für unabhängige Labels und Modehäuser in Europa.',
      contactTitle: 'ODM-Angebot Anfordern | ATELIER VÉRA',
      contactDesc:
        'Starten Sie Ihre eigene Ledertaschen-Kollektion. Erhalten Sie innerhalb von 24 Stunden Lederproben, Preisstaffeln und Zeitpläne.',
    },
    nav: {
      home: 'Startseite',
      collections: 'Kollektionen',
      odmProcess: 'ODM-Prozess',
      about: 'Atelier',
      contact: 'Kontakt',
      requestQuote: 'Angebot anfordern',
    },
    hero: {
      eyebrow: 'Private Label & ODM Lederatelier',
      titleLine1: 'Quiet Luxury,',
      titleLine2: 'Gefertigt für Ihr Label.',
      subtitle:
        'Wir entwickeln für zeitgenössische europäische und nordamerikanische Modemarken architektonische Handtaschen aus Vollleder—vom technischen Entwurf bis zur LWG-zertifizierten Serienfertigung.',
      ctaPrimary: 'ODM-Katalog entdecken',
      ctaSecondary: 'Anfrage starten',
      scrollHint: 'Scrollen zum Entdecken',
    },
    metrics: {
      years: 'Jahre Handwerk',
      moq: 'Mindestmenge (MOQ)',
      sampling: 'Musterlieferzeit',
      capacity: 'Monatskapazität',
    },
    home: {
      featuredEyebrow: 'Private-Label-Modelle',
      featuredTitle: 'Signatur-ODM-Kollektion',
      featuredSubtitle:
        'Jede Silhouette dient als flexible Basis—passen Sie Ledernarbung, Maße, Beschläge, Innenfutter und Logoprägung exakt an Ihre Markenidentität an.',
      viewAll: 'Gesamten Katalog ansehen',
      craftEyebrow: 'Materialität & Präzision',
      craftTitle: 'Nach Europäischen Luxusstandards Gefertigt',
      craftBody:
        'Jede Lederhaut stammt aus LWG-Gold-zertifizierten Gerbereien. Unsere Schnittmeister verbinden klassische Sattlerpräzision mit langlebiger Kantenversiegelung.',
      craftPoints: [
        {
          title: 'Rückverfolgbare Voll- & Pflanzlich Gegerbte Leder',
          desc: 'Italienisches genarbtes Kalbsleder, glattes Boxcalf und biobasierte Alternativen nach EU-REACH-Standard.',
        },
        {
          title: 'Individuelle Beschläge & Formenbau',
          desc: 'Massives Messing und Zinklegierungen in gebürstetem Gold, Palladium oder Gunmetal mit individueller Gravur.',
        },
        {
          title: 'Flexible Mindestmengen ab 50 Stück',
          desc: 'Ideal für junge Luxuslabels und Kapselkollektionen—skalierbar ohne Überbestände.',
        },
      ],
      craftCta: 'ODM-Leistungen entdecken',
      processEyebrow: 'Vom Konzept bis zur Lieferung',
      processTitle: 'Vierstufiger ODM-Ablauf',
      processSteps: [
        {
          step: '01',
          title: 'Briefing & Modellauswahl',
          desc: 'Wählen Sie aus unserem ODM-Archiv oder senden Sie uns Ihr Tech Pack und Zielpreisniveau.',
        },
        {
          step: '02',
          title: 'Leder- & Beschlagauswahl',
          desc: 'Wir versenden physische Ledermusterbücher und Metallproben zur haptischen Freigabe.',
        },
        {
          step: '03',
          title: 'Schneller Musterbau (7–10 Tage)',
          desc: 'Unsere Musterabteilung fertigt Ihren ersten Prototyp inklusive individueller Logoprägung.',
        },
        {
          step: '04',
          title: 'Serienproduktion & 4-Stufen-QS',
          desc: '25–35 Tage Lieferzeit mit AQL-2.5-Kontrolle, Staubbeuteln und DDP/FOB-Versand nach Europa.',
        },
      ],
      ctaEyebrow: 'Ihre Nächste Kollektion',
      ctaTitle: 'Bereit für Ihre Eigene Lederkollektion?',
      ctaBody:
        'Teilen Sie uns gewünschte Modelle, Mengen oder Tech Packs mit. Unser Team antwortet innerhalb von 24 Werkstunden mit Kalkulation und Musteroptionen.',
      ctaButton: 'ODM-Dossier & Angebot anfordern',
    },
    collections: {
      eyebrow: 'ODM-Archiv',
      title: 'Private-Label-Silhouetten',
      subtitle:
        'Minimalistische, architektonische Formen für nahtlose Individualisierung. Filtern Sie nach Kategorie für technische Daten und MOQ.',
      filterAll: 'Alle Modelle',
      categories: {
        tote: 'Shopper / Totes',
        crossbody: 'Umhängetaschen',
        briefcase: 'Aktentaschen',
        backpack: 'Rucksäcke',
      },
      moqLabel: 'MOQ',
      sampleLabel: 'Muster',
      viewSpecs: 'Spezifikationen ansehen',
      emptyState: 'Keine Modelle für diesen Filter gefunden.',
    },
    product: {
      backToCollections: 'Zurück zu den Kollektionen',
      skuLabel: 'Modellnummer',
      moqLabel: 'Mindestbestellmenge',
      sampleLeadLabel: 'Musterbauzeit',
      bulkLeadLabel: 'Serienproduktion',
      materialLabel: 'Hauptmaterial',
      dimensionsLabel: 'Maße (B × H × T)',
      hardwareLabel: 'Beschläge',
      liningLabel: 'Innenfutter',
      customizationTitle: 'ODM-Anpassungsmöglichkeiten',
      customizationItems: [
        'Blindprägung, Gold-/Silberfolienprägung oder individuelle Metallplakette',
        'Über 60 lagernde Vollleder-, Velours- und recycelte vegane Ledermuster',
        'Anpassbare Riemenlängen, Laptopfächer und Innenaufteilung',
        'Staubbeutel aus Bio-Baumwolle, FSC-Geschenkboxen und Hangtags mit Logo',
      ],
      inquiryTitle: 'Angebot & Lederproben für Dieses Modell',
      inquirySubtitle: 'Die Modellnummer ist bereits vorausgefüllt. Nennen Sie uns gewünschtes Leder, Farben und Stückzahl.',
      relatedTitle: 'Weitere ODM-Silhouetten',
    },
    odm: {
      eyebrow: 'Maßgeschneiderte Fertigung',
      title: 'ODM- & Private-Label-Prozess',
      subtitle:
        'Nahtlose Produktentwicklung für unabhängige Luxusmarken, Concept Stores und etablierte Modehäuser.',
      capabilitiesTitle: 'Anpassungsmatrix',
      capabilities: [
        {
          title: 'Branding & Logoverarbeitung',
          detail: 'Blindprägung, Heißfolienprägung (Gold, Silber, Ton-in-Ton), Metalllogos und gewebte Innenetiketten.',
          spec: 'Werkzeugkosten werden ab 300 Stk. angerechnet',
        },
        {
          title: 'Individuelle Beschläge',
          detail: 'Drehverschlüsse, Schnallen und Reißverschlusszieher mit anlaufgeschützter PVD-Beschichtung.',
          spec: 'Messing gebürstet / Champagnergold / Palladium / Gunmetal',
        },
        {
          title: 'Verpackung & Unboxing',
          detail: 'Schwere Bio-Baumwoll-Staubbeutel, FSC-zertifizierte Magnetboxen, Seidenpapier und Pflegekarten.',
          spec: '100 % plastikfreie europäische Retail-Standards',
        },
        {
          title: 'Qualitätssicherung',
          detail: 'Vierstufige Prüfung: Lederklassifizierung, Kantenhaftung, Stichdichte (7–9 SPI) und Zugtests.',
          spec: 'AQL 2.5 Standard · SGS/Intertek Abnahme möglich',
        },
      ],
      materialsEyebrow: 'Kuratierte Gerbereien',
      materialsTitle: 'Unsere Lederbibliothek',
      materials: [
        {
          name: 'Italienisches Vollkalbsleder',
          origin: 'LWG Gold zertifiziert',
          desc: 'Geschmeidiger Griff mit feiner Naturnarbung—ideal für strukturierte Shopper und Umhängetaschen.',
        },
        {
          name: 'Pflanzlich Gegerbtes Sattelleder',
          origin: 'Chromfrei',
          desc: 'Formstabiler Körper, der über Jahre hinweg eine warme, authentische Patina entwickelt.',
        },
        {
          name: 'Biobasierte & Recycelte Mikrofaser',
          origin: 'GRS / REACH konform',
          desc: 'Hochwertige tierfreie Alternative mit hoher Abriebfestigkeit und edler matter Haptik.',
        },
      ],
      faqEyebrow: 'Transparenz im Einkauf',
      faqTitle: 'Häufig Gestellte Fragen',
      faqs: [
        {
          q: 'Wie hoch ist die Mindestbestellmenge (MOQ) für ODM-Modelle?',
          a: 'Unsere Standard-MOQ liegt bei 50 Stück pro Modell und Farbe für bestehende ODM-Silhouetten sowie 100 Stück für komplett neue OEM-Schnitte mit Sonderformen.',
        },
        {
          q: 'Wie lange dauert der Musterbau und werden Musterkosten erstattet?',
          a: 'Muster aus unserem ODM-Archiv benötigen 7–10 Werktage; eigene Tech-Pack-Prototypen 12–15 Tage. Musterkosten werden bei der ersten Serienbestellung zu 100 % gutgeschrieben.',
        },
        {
          q: 'Liefern Sie DDP in die EU, Schweiz und USA?',
          a: 'Ja. Wir bieten FOB, CIF sowie verzollte DDP-Lieferung per Luft- oder Seefracht direkt an Ihr Lager oder 3PL-Fulfillment-Center.',
        },
        {
          q: 'Unterzeichnen Sie eine Geheimhaltungsvereinbarung (NDA)?',
          a: 'Selbstverständlich. Wir unterzeichnen vor Einsicht in Ihre Entwürfe eine beidseitige NDA und lagern exklusive Werkzeuge streng getrennt.',
        },
      ],
    },
    about: {
      eyebrow: 'Das Atelier',
      title: 'Präzises Handwerk hinter Modernen Luxuslabels',
      lead: 'Seit 2011 verbindet Atelier Véra europäische Minimalismus-Ästhetik mit transparenter, präziser Lederverarbeitung.',
      storyTitle: 'Warum Europäische Marken Langfristig mit uns Arbeiten',
      storyP1:
        'Viele junge und mittelständische Marken stehen vor der Wahl zwischen unflexiblen Großfabriken mit hohen Mindestmengen und kleinen Werkstätten ohne konstante Qualität. Atelier Véra schließt genau diese Lücke.',
      storyP2:
        'Unser Team aus 45 Fachkräften vereint internen CAD-Schnittbau, Spezialisten für Kantenveredelung und mehrsprachige Projektmanager—für verlässliche Boutique-Qualität.',
      standardsTitle: 'Zertifizierungen & Standards',
      standards: [
        { code: 'LWG', title: 'Leather Working Group', desc: 'Direktbezug aus LWG-Gold- & Silber-auditierten Gerbereien.' },
        { code: 'BSCI', title: 'Ethische Produktion', desc: 'Geprüfte Arbeitsbedingungen, faire Löhne und volle Transparenz.' },
        { code: 'REACH', title: 'EU-Chemikalienkonformität', desc: 'Bleifreie Beschläge und schadstoffgeprüfte Farben für den EU-Markt.' },
        { code: 'ISO', title: 'ISO 9001:2015', desc: 'Dokumentiertes Qualitätsmanagement vom Wareneingang bis zum Versand.' },
      ],
    },
    contact: {
      eyebrow: 'Kontakt Aufnehmen',
      title: 'Ihr ODM-Angebot Anfordern',
      subtitle:
        'Ob erste Kapselkollektion oder Skalierung einer etablierten Marke—senden Sie uns Ihre Eckdaten für eine maßgeschneiderte Kalkulation.',
      directTitle: 'Direkter Kontakt',
      emailLabel: 'E-Mail für Anfragen',
      whatsappLabel: 'WhatsApp Direkt',
      atelierLabel: 'Atelier & Musterraum',
      responseNote: 'Durchschnittliche Antwortzeit: unter 24 Werkstunden (Mo–Sa, GMT+8).',
      form: {
        name: 'Ihr Name *',
        namePlaceholder: 'Lukas Weber',
        company: 'Marke / Unternehmen *',
        companyPlaceholder: 'Studio Nord Berlin',
        email: 'Geschäftliche E-Mail *',
        emailPlaceholder: 'lukas@studionord.de',
        quantity: 'Geschätzte Bestellmenge',
        quantityOptions: ['50 – 100 Stk. (Kapselkollektion)', '100 – 300 Stk.', '300 – 1.000 Stk.', '1.000+ Stk. (Großhandel)'],
        styleRef: 'Modellnummer (Optional)',
        styleRefPlaceholder: 'z. B. AV-T01 oder eigenes Tech Pack',
        message: 'Projektdetails *',
        messagePlaceholder:
          'Beschreiben Sie gewünschte Silhouetten, Lederarten, Zielverkaufspreis oder gewünschten Liefertermin...',
        submit: 'ODM-Anfrage senden',
        submitting: 'Wird gesendet...',
        successTitle: 'Anfrage erhalten',
        successBody:
          'Vielen Dank. Unser Team hat Ihre Anfrage erhalten und meldet sich innerhalb von 24 Stunden mit Kalkulation und Musteroptionen.',
        errorBody:
          'Direktversand ist noch nicht konfiguriert—Ihr E-Mail-Programm wird mit Ihren vorausgefüllten Angaben geöffnet.',
        privacyNote: 'Auf Wunsch durch NDA geschützt. Wir geben keine Kundenunterlagen weiter.',
      },
    },
    footer: {
      desc: 'ODM- & Private-Label-Hersteller für minimalistische Luxus-Ledertaschen für europäische und nordamerikanische Marken.',
      navTitle: 'Navigation',
      capabilitiesTitle: 'ODM-Leistungen',
      capabilitiesList: [
        'Private Label ab 50 Stück MOQ',
        'Italienisches & LWG-Vollleder',
        'Individuelle Beschläge & Prägungen',
        'DDP-Versand in die EU & USA',
      ],
      contactTitle: 'Atelier-Kontakt',
      copyright: 'Alle Rechte vorbehalten. Gefertigt für zeitgenössische Ledermarken.',
    },
  },

  fr: {
    meta: {
      homeTitle: 'ATELIER VÉRA | Fabricant ODM & Marque Blanche de Sacs en Cuir de Luxe',
      homeDesc:
        'Atelier B2B de maroquinerie minimaliste ODM/OEM pour maisons européennes et nord-américaines. MOQ dès 50 pièces, cuir pleine fleur LWG, prototypage en 7–10 jours.',
      collectionsTitle: 'Collections ODM Maroquinerie | ATELIER VÉRA',
      collectionsDesc:
        'Découvrez nos silhouettes prêtes pour la marque blanche : cabas architecturaux, sacs bandoulière structurés, porte-documents et sacs à dos en cuir.',
      odmTitle: 'Fabrication ODM & Savoir-Faire Cuir | ATELIER VÉRA',
      odmDesc:
        'Développement complet de sacs en cuir : peaux certifiées LWG, bouclerie sur mesure, marquage à chaud, prototypage rapide et contrôle qualité AQL 2.5.',
      aboutTitle: 'À Propos de Notre Atelier | ATELIER VÉRA Maroquinerie',
      aboutDesc:
        'Plus de 15 ans de savoir-faire au service des marques indépendantes de luxe discret en Europe et en Amérique du Nord.',
      contactTitle: 'Demander un Devis ODM | ATELIER VÉRA',
      contactDesc:
        'Lancez votre collection de maroquinerie sur mesure. Recevez devis, gammes de cuirs et délais sous 24 heures.',
    },
    nav: {
      home: 'Accueil',
      collections: 'Collections',
      odmProcess: 'Processus ODM',
      about: 'Atelier',
      contact: 'Contact',
      requestQuote: 'Demander un devis',
    },
    hero: {
      eyebrow: 'Atelier Maroquinerie ODM & Marque Blanche',
      titleLine1: 'Luxe Discret,',
      titleLine2: 'Façonné pour Votre Maison.',
      subtitle:
        'Nous accompagnons les maisons contemporaines européennes et nord-américaines dans la création de sacs en cuir pleine fleur—du dessin technique à la production certifiée LWG.',
      ctaPrimary: 'Explorer le catalogue ODM',
      ctaSecondary: 'Démarrer un projet',
      scrollHint: 'Faire défiler',
    },
    metrics: {
      years: 'Ans de Savoir-Faire',
      moq: 'MOQ dès',
      sampling: 'Délai Prototype',
      capacity: 'Capacité Mensuelle',
    },
    home: {
      featuredEyebrow: 'Silhouettes Marque Blanche',
      featuredTitle: 'Collection ODM Signature',
      featuredSubtitle:
        'Chaque modèle est conçu comme une base personnalisable : adaptez grain de cuir, proportions, finitions métalliques, doublure et marquage à l’ADN de votre marque.',
      viewAll: 'Voir tout le catalogue',
      craftEyebrow: 'Matières & Précision',
      craftTitle: 'Exigence des Standards Européens',
      craftBody:
        'Chaque peau est sélectionnée auprès de tanneries certifiées LWG Gold. Nos modélistes allient rigueur sellière traditionnelle et finitions de tranches durables.',
      craftPoints: [
        {
          title: 'Cuirs Pleine Fleur & Tannage Végétal Traçables',
          desc: 'Veau grainé italien, cuir box lisse et alternatives biosourcées conformes à la réglementation REACH.',
        },
        {
          title: 'Bouclerie & Moules Sur Mesure',
          desc: 'Fermoirs en laiton massif ou alliage de zinc, plaqués or brossé, palladium ou canon de fusil avec gravure logo.',
        },
        {
          title: 'Flexibilité de Lancement dès 50 Pièces',
          desc: 'Démarrez dès 50 unités par modèle et coloris pour tester et développer vos collections sans surstock.',
        },
      ],
      craftCta: 'Découvrir nos capacités ODM',
      processEyebrow: 'Du Concept à la Livraison',
      processTitle: 'Processus ODM en Quatre Étapes',
      processSteps: [
        {
          step: '01',
          title: 'Brief & Choix des Silhouettes',
          desc: 'Sélectionnez dans nos archives ODM ou partagez votre dossier technique et prix de vente cible.',
        },
        {
          step: '02',
          title: 'Sélection Cuirs & Bouclerie',
          desc: 'Nous expédions nos nuanciers physiques de cuirs et finitions métalliques pour validation tactile.',
        },
        {
          step: '03',
          title: 'Prototypage Rapide (7–10 Jours)',
          desc: 'Nos modélistes réalisent votre premier prototype avec marquage de votre logo.',
        },
        {
          step: '04',
          title: 'Production & Contrôle 4 Points',
          desc: 'Fabrication en 25–35 jours avec inspection AQL 2.5, pochons en coton et expédition DDP/FOB.',
        },
      ],
      ctaEyebrow: 'Développez Votre Collection',
      ctaTitle: 'Prêt à Créer Votre Ligne de Maroquinerie ?',
      ctaBody:
        'Partagez vos modèles cibles, quantités ou dossiers techniques. Notre équipe répond sous 24 heures ouvrées avec chiffrage et options de matières.',
      ctaButton: 'Recevoir le dossier ODM & devis',
    },
    collections: {
      eyebrow: 'Archives ODM',
      title: 'Silhouettes Marque Blanche',
      subtitle:
        'Lignes architecturales minimalistes pensées pour une personnalisation fluide. Filtrez par catégorie pour consulter les fiches techniques.',
      filterAll: 'Tous les modèles',
      categories: {
        tote: 'Cabas / Totes',
        crossbody: 'Bandoulière',
        briefcase: 'Porte-documents',
        backpack: 'Sacs à dos',
      },
      moqLabel: 'MOQ',
      sampleLabel: 'Prototype',
      viewSpecs: 'Voir la fiche technique',
      emptyState: 'Aucun modèle ne correspond à ce filtre.',
    },
    product: {
      backToCollections: 'Retour aux collections',
      skuLabel: 'Référence',
      moqLabel: 'Quantité Minimale',
      sampleLeadLabel: 'Délai Prototype',
      bulkLeadLabel: 'Délai Production',
      materialLabel: 'Cuir Principal',
      dimensionsLabel: 'Dimensions (L × H × P)',
      hardwareLabel: 'Bouclerie',
      liningLabel: 'Doublure Intérieure',
      customizationTitle: 'Options de Personnalisation ODM',
      customizationItems: [
        'Embossage à sec, marquage à chaud (or/argent) ou plaque métallique gravée',
        'Plus de 60 références en stock : pleine fleur, grainé, suède et cuir végan recyclé',
        'Ajustement des anses, compartiment ordinateur et agencement des poches intérieures',
        'Pochons en coton bio, coffrets rigides aimantés FSC et étiquettes personnalisées',
      ],
      inquiryTitle: 'Demander un Devis & Échantillons pour ce Modèle',
      inquirySubtitle: 'La référence est pré-remplie. Indiquez vos préférences de cuir, coloris et quantités.',
      relatedTitle: 'Autres Silhouettes ODM',
    },
    odm: {
      eyebrow: 'Fabrication Sur Mesure',
      title: 'Processus ODM & Marque Blanche',
      subtitle:
        'Développement technique complet pour maisons indépendantes, concept-stores et marques internationales.',
      capabilitiesTitle: 'Matrice de Personnalisation',
      capabilities: [
        {
          title: 'Marquage & Identité de Marque',
          detail: 'Embossage à sec, dorure à chaud (or, argent, ton sur ton), plaques métal et étiquettes tissées.',
          spec: 'Frais de moule offerts dès 300 pièces',
        },
        {
          title: 'Bouclerie & Galvanoplastie',
          detail: 'Fermoirs tourniquets, boucles et tirettes sur mesure avec traitement PVD anti-ternissement.',
          spec: 'Laiton brossé / Or champagne / Palladium / Gunmetal',
        },
        {
          title: 'Packaging & Expérience Boutique',
          detail: 'Pochons épais en coton biologique, boîtes rigides FSC, papier de soie et cartes d’entretien.',
          spec: 'Standards retail européens 100 % sans plastique',
        },
        {
          title: 'Assurance Qualité',
          detail: 'Contrôle en 4 étapes : tri des peaux, tenue des teintures de tranches, densité de couture et tests de traction.',
          spec: 'Norme AQL 2.5 · Inspections SGS/Intertek acceptées',
        },
      ],
      materialsEyebrow: 'Tanneries Partenaires',
      materialsTitle: 'Bibliothèque de Cuirs',
      materials: [
        {
          name: 'Veau Pleine Fleur Italien',
          origin: 'Certifié LWG Gold',
          desc: 'Toucher souple et grain naturel fin, parfait pour les cabas structurés et sacs à rabat intemporels.',
        },
        {
          name: 'Cuir Sellier Tannage Végétal',
          origin: 'Sans Chrome',
          desc: 'Tenue architecturale remarquable qui développe une patine chaleureuse au fil du temps.',
        },
        {
          name: 'Microfibre Biosourcée & Recyclée',
          origin: 'Certifié GRS / REACH',
          desc: 'Alternative sans matière animale haute résistance au rendu mat raffiné.',
        },
      ],
      faqEyebrow: 'Transparence & Achats',
      faqTitle: 'Questions Fréquentes',
      faqs: [
        {
          q: 'Quelle est votre quantité minimale de commande (MOQ) en ODM ?',
          a: 'Notre MOQ standard est de 50 pièces par modèle et par coloris sur nos silhouettes ODM, et de 100 pièces pour un développement OEM intégral avec moules spécifiques.',
        },
        {
          q: 'Quel est le délai de prototypage et les frais sont-ils déduits ?',
          a: 'Les prototypes issus de nos archives ODM demandent 7 à 10 jours ouvrés (12 à 15 jours sur dossier technique inédit). Les frais de prototype sont intégralement crédités sur votre première commande.',
        },
        {
          q: 'Proposez-vous la livraison DDP vers l’UE, le Royaume-Uni et les États-Unis ?',
          a: 'Oui. Nous expédions en FOB, CIF ou DDP porte-à-porte (aérien ou maritime), droits de douane inclus, directement vers votre entrepôt ou prestataire logistique.',
        },
        {
          q: 'Signez-vous un accord de confidentialité (NDA) ?',
          a: 'Bien entendu. Nous signons un NDA mutuel avant toute réception de croquis ou dossiers techniques, et vos moules exclusifs sont stockés en zone dédiée.',
        },
      ],
    },
    about: {
      eyebrow: 'L’Atelier',
      title: 'La Précision Artisanale au Service des Maisons Contemporaines',
      lead: 'Fondé en 2011, Atelier Véra unit la sensibilité du design minimaliste européen à une production maroquinière rigoureuse et transparente.',
      storyTitle: 'Pourquoi les Maisons Indépendantes Nous Font Confiance',
      storyP1:
        'Lancer une collection de sacs en cuir impose souvent de choisir entre de grandes usines inflexibles aux MOQ élevés ou de petits ateliers sans contrôle qualité constant. Atelier Véra a été fondé pour combler cet écart.',
      storyP2:
        'Notre atelier de 45 artisans réunit bureau d’études CAO, spécialistes des finitions de tranches et chefs de projet multilingues pour répondre aux exigences des boutiques européennes.',
      standardsTitle: 'Certifications & Conformité',
      standards: [
        { code: 'LWG', title: 'Leather Working Group', desc: 'Approvisionnement direct auprès de tanneries auditées LWG Gold & Silver.' },
        { code: 'BSCI', title: 'Production Éthique', desc: 'Conditions de travail auditées, rémunération équitable et transparence totale.' },
        { code: 'REACH', title: 'Conformité Chimique UE', desc: 'Métaux sans plomb et teintures sans colorants azoïques conformes aux normes UE/US.' },
        { code: 'ISO', title: 'ISO 9001:2015', desc: 'Management de la qualité documenté de la réception des peaux à l’expédition.' },
      ],
    },
    contact: {
      eyebrow: 'Échanger avec Nous',
      title: 'Demander Votre Devis ODM',
      subtitle:
        'Que vous lanciez une première capsule ou développiez une maison établie, partagez votre cahier des charges pour recevoir devis et nuanciers.',
      directTitle: 'Bureau Commercial',
      emailLabel: 'Email Commercial',
      whatsappLabel: 'WhatsApp Direct',
      atelierLabel: 'Atelier & Salle d’Échantillons',
      responseNote: 'Délai moyen de réponse : moins de 24 heures ouvrées (Lun–Sam, GMT+8).',
      form: {
        name: 'Nom Complet *',
        namePlaceholder: 'Camille Moreau',
        company: 'Marque / Société *',
        companyPlaceholder: 'Maison Solène Paris',
        email: 'Email Professionnel *',
        emailPlaceholder: 'camille@maisonsolene.fr',
        quantity: 'Quantité Estimée',
        quantityOptions: ['50 – 100 pcs (Lancement Capsule)', '100 – 300 pcs', '300 – 1 000 pcs', '1 000+ pcs (Distribution)'],
        styleRef: 'Référence Modèle (Optionnel)',
        styleRefPlaceholder: 'ex. AV-T01 ou dossier technique',
        message: 'Détails du Projet *',
        messagePlaceholder:
          'Indiquez vos silhouettes souhaitées, type de cuir, prix public visé ou calendrier de livraison...',
        submit: 'Envoyer la demande ODM',
        submitting: 'Envoi en cours...',
        successTitle: 'Demande reçue',
        successBody:
          'Merci. Notre équipe a bien reçu votre brief et vous répondra sous 24 heures avec chiffrage et options de cuirs.',
        errorBody:
          'L’envoi direct n’est pas encore configuré—ouverture de votre messagerie avec votre demande pré-remplie.',
        privacyNote: 'Protégé par NDA sur simple demande. Vos dossiers restent strictement confidentiels.',
      },
    },
    footer: {
      desc: 'Fabricant ODM & marque blanche de maroquinerie minimaliste haut de gamme pour les marques européennes et nord-américaines.',
      navTitle: 'Navigation',
      capabilitiesTitle: 'Capacités ODM',
      capabilitiesList: [
        'Marque blanche dès 50 pièces',
        'Cuirs pleine fleur italiens & LWG',
        'Bouclerie & marquage sur mesure',
        'Logistique DDP Europe & Amérique du Nord',
      ],
      contactTitle: 'Contact Atelier',
      copyright: 'Tous droits réservés. Façonné pour les marques contemporaines.',
    },
  },
};

export function getTranslations(locale: Locale): TranslationDict {
  return TRANSLATIONS[locale];
}
