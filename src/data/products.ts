import type { ImageMetadata } from 'astro';
import type { Locale } from '../i18n/config';

import productToteImg from '../assets/images/product-tote.jpg';
import productCrossbodyImg from '../assets/images/product-crossbody.jpg';
import heroAtelierImg from '../assets/images/hero-atelier.jpg';
import productBriefcaseImg from '../assets/images/product-briefcase.svg';
import productBackpackImg from '../assets/images/product-backpack.svg';

export type BagCategory = 'tote' | 'crossbody' | 'briefcase' | 'backpack';

export interface Product {
  slug: string;
  sku: string;
  category: BagCategory;
  featured: boolean;
  image: ImageMetadata;
  moq: string;
  sampleLead: string;
  bulkLead: string;
  dimensions: string;
  swatches: { name: string; hex: string }[];
  copy: Record<
    Locale,
    {
      name: string;
      shortDesc: string;
      description: string;
      material: string;
      hardware: string;
      lining: string;
      highlights: string[];
    }
  >;
}

export const PRODUCTS: Product[] = [
  {
    slug: 'solene-architectural-tote',
    sku: 'AV-T01',
    category: 'tote',
    featured: true,
    image: productToteImg,
    moq: '50 pcs / color',
    sampleLead: '7–10 days',
    bulkLead: '25–30 days',
    dimensions: '36 × 28 × 14 cm',
    swatches: [
      { name: 'Cognac', hex: '#7A4A2A' },
      { name: 'Espresso', hex: '#2F211B' },
      { name: 'Obsidian', hex: '#1B1A19' },
      { name: 'Oatmeal', hex: '#D8CFC2' },
    ],
    copy: {
      en: {
        name: 'Solène Architectural Tote',
        shortDesc: 'Structured Italian full-grain calfskin tote with minimalist brushed brass clasp.',
        description:
          'Engineered as a flagship daily carry for quiet-luxury labels. Features hand-painted raw edges, reinforced gusset architecture that stands upright effortlessly, and a detachable suede zip pouch for 14-inch laptops.',
        material: 'Italian Full-Grain Calfskin (LWG Gold)',
        hardware: 'Brushed Antique Brass (Solid Alloy, PVD)',
        lining: 'Bonded Microsuede · Optional Organic Cotton Twill',
        highlights: [
          'Fits 14-inch MacBook Pro cleanly inside structured gusset',
          'Hand-creased and 4-coat heat-sealed edge finishing',
          'Available with blind debossed or gold-foil interior/exterior logo',
        ],
      },
      de: {
        name: 'Solène Architektur-Shopper',
        shortDesc: 'Strukturierter Shopper aus italienischem Vollkalbsleder mit gebürstetem Messingverschluss.',
        description:
          'Entwickelt als Signatur-Modell für moderne Luxusmarken. Mit handversiegelten Kanten, formstabiler Seitenkonstruktion und herausnehmbarer Innentasche für 14-Zoll-Laptops.',
        material: 'Italienisches Vollkalbsleder (LWG Gold)',
        hardware: 'Gebürstetes Antikmessing (PVD-beschichtet)',
        lining: 'Velours-Mikrofaser · Optional Bio-Baumwolltwill',
        highlights: [
          'Passend für 14-Zoll-Laptops bei schlanker Silhouette',
          '4-fach handversiegelte und hitzepolierte Lederkanten',
          'Blindprägung oder Goldfolien-Logo innen & außen möglich',
        ],
      },
      fr: {
        name: 'Cabas Architectural Solène',
        shortDesc: 'Cabas structuré en veau pleine fleur italien avec fermoir en laiton brossé.',
        description:
          'Conçu comme pièce maîtresse pour les maisons de luxe discret. Finitions de tranches peintes à la main, soufflets structurés à tenue parfaite et pochette amovible pour ordinateur 14 pouces.',
        material: 'Veau Pleine Fleur Italien (LWG Gold)',
        hardware: 'Laiton Vieilli Brossé (Placage PVD)',
        lining: 'Microsuède doublé · Option sergé de coton bio',
        highlights: [
          'Accueille un ordinateur 14 pouces sans déformer la ligne',
          'Tranches teintées à la main en 4 couches scellées à chaud',
          'Personnalisation par embossage à sec ou dorure à chaud',
        ],
      },
    },
  },
  {
    slug: 'celine-pebble-crossbody',
    sku: 'AV-C02',
    category: 'crossbody',
    featured: true,
    image: productCrossbodyImg,
    moq: '50 pcs / color',
    sampleLead: '7–10 days',
    bulkLead: '25–30 days',
    dimensions: '23 × 16 × 7.5 cm',
    swatches: [
      { name: 'Warm Taupe', hex: '#B9AA98' },
      { name: 'Ivory', hex: '#EBE5DC' },
      { name: 'Espresso', hex: '#38271E' },
      { name: 'Noir', hex: '#1B1A19' },
    ],
    copy: {
      en: {
        name: 'Mila Structured Flap Crossbody',
        shortDesc: 'Supple pebble-grain calfskin flap bag with understated champagne-gold turn-lock.',
        description:
          'A timeless day-to-evening silhouette balanced for European and North American retail price points. Crafted with three accordion interior compartments and a convertible shoulder-to-crossbody strap.',
        material: 'Pebble-Grain Calfskin (LWG Gold Rated)',
        hardware: 'Pale Champagne Gold Turn-Lock (Lead-Free)',
        lining: 'Nappa Leather Flap · Tonal Microsuede Interior',
        highlights: [
          'Three-gusset accordion interior with concealed zip pocket',
          'Detachable adjustable strap converts to evening clutch',
          'Custom logo engraving supported directly on turn-lock bar',
        ],
      },
      de: {
        name: 'Mila Strukturierte Umhängetasche',
        shortDesc: 'Genarbtes Kalbsleder mit dezentem Drehverschluss in Champagnergold.',
        description:
          'Eine zeitlose Day-to-Evening-Silhouette für den gehobenen europäischen Einzelhandel. Mit dreigeteiltem Ziehharmonika-Innenraum und abnehmbarem Schulterriemen.',
        material: 'Genarbtes Kalbsleder (LWG Gold zertifiziert)',
        hardware: 'Helles Champagnergold (Bleifrei, PVD)',
        lining: 'Nappaleder-Überschlag · Ton-in-Ton Mikrovelours',
        highlights: [
          'Dreigeteilter Innenraum mit verdecktem Reißverschlussfach',
          'Abnehmbarer Riemen für Clutch- oder Crossbody-Trageweise',
          'Individuelle Lasergravur direkt auf dem Drehverschluss möglich',
        ],
      },
      fr: {
        name: 'Sac Bandoulière Structuré Mila',
        shortDesc: 'Cuir de veau grainé souple à rabat avec fermoir tourniquet or champagne.',
        description:
          'Une silhouette intemporelle jour et soir pensée pour les boutiques européennes et nord-américaines. Intérieur soufflet à trois compartiments et bandoulière amovible.',
        material: 'Veau Grainé Pleine Fleur (LWG Gold)',
        hardware: 'Fermoir Tourniquet Or Champagne Pâle',
        lining: 'Rabat en cuir Nappa · Intérieur microsuède ton sur ton',
        highlights: [
          'Trois compartiments accordéon avec poche zippée discrète',
          'Bandoulière amovible pour un porté épaule, croisé ou pochette',
          'Gravure de votre logo possible directement sur le fermoir',
        ],
      },
    },
  },
  {
    slug: 'maison-espresso-carryall',
    sku: 'AV-T04',
    category: 'tote',
    featured: true,
    image: heroAtelierImg,
    moq: '50 pcs / color',
    sampleLead: '7–10 days',
    bulkLead: '25–35 days',
    dimensions: '40 × 31 × 15 cm',
    swatches: [
      { name: 'Dark Espresso', hex: '#2D1E17' },
      { name: 'Saddle Tan', hex: '#8B5A36' },
      { name: 'Charcoal', hex: '#242322' },
    ],
    copy: {
      en: {
        name: 'Atelier East-West Carryall',
        shortDesc: 'Generous full-grain espresso leather carryall sculpted for modern travel & work.',
        description:
          'An iconic oversized quiet-luxury carryall with concealed magnetic bridge closure, elongated shoulder drops for winter coats, and protective brass base studs.',
        material: 'Smooth Full-Grain Box Calfskin (LWG Gold)',
        hardware: 'Hidden Magnetic Closure & Protective Base Studs',
        lining: 'Unlined Bonded Suede or Custom Jacquard Lining',
        highlights: [
          'Accommodates 16-inch laptop plus overnight essentials',
          '26 cm strap drop engineered for comfortable over-coat wear',
          'Minimal external hardware keeps focus on pure leather drape',
        ],
      },
      de: {
        name: 'Atelier East-West Carryall',
        shortDesc: 'Großzügiger Vollleder-Shopper in dunklem Espresso für Business & Reisen.',
        description:
          'Ein souveräner Oversized-Shopper mit verdecktem Magnetverschluss, verlängerten Schulterriemen für Wintermäntel und schützenden Bodennägeln aus Messing.',
        material: 'Glattes Voll-Boxcalf (LWG Gold)',
        hardware: 'Verdeckter Magnetverschluss & Bodennägel',
        lining: 'Kaschiertes Velours oder individuelles Jacquard-Futter',
        highlights: [
          'Bietet Platz für 16-Zoll-Laptop und Reiseutensilien',
          '26 cm Henkelfall für bequemes Tragen über Wollmänteln',
          'Puristisches Design ohne auffällige Beschläge',
        ],
      },
      fr: {
        name: 'Grand Cabas Atelier Espresso',
        shortDesc: 'Cabas généreux en cuir box pleine fleur pensé pour le travail et le voyage.',
        description:
          'Un cabas iconique aux lignes épurées doté d’une fermeture aimantée invisible, d’anses longues adaptées aux manteaux d’hiver et de picots de protection en laiton.',
        material: 'Cuir Box Pleine Fleur Lisse (LWG Gold)',
        hardware: 'Fermeture Aimantée Invisible & Picots Laiton',
        lining: 'Suède contrecollé ou doublure jacquard sur mesure',
        highlights: [
          'Contient aisément un ordinateur 16 pouces et vos essentiels',
          'Hauteur d’anses de 26 cm pensée pour le porté sur manteau',
          'Esthétique ultra-épurée mettant en valeur la qualité du cuir',
        ],
      },
    },
  },
  {
    slug: 'vienna-slim-briefcase',
    sku: 'AV-B03',
    category: 'briefcase',
    featured: true,
    image: productBriefcaseImg,
    moq: '60 pcs / color',
    sampleLead: '10 days',
    bulkLead: '30–35 days',
    dimensions: '39 × 29 × 7 cm',
    swatches: [
      { name: 'Obsidian Black', hex: '#1A1918' },
      { name: 'Espresso', hex: '#33231B' },
      { name: 'Deep Navy', hex: '#1F2837' },
    ],
    copy: {
      en: {
        name: 'Vienna Ultra-Slim Briefcase',
        shortDesc: 'Architectural executive laptop folio in full-grain charcoal leather with rolled handles.',
        description:
          'Tailored for menswear and unisex luxury brands. Combines a razor-slim 7 cm profile with padded 16-inch laptop protection, rear trolley sleeve, and YKK Excella polished metal zippers.',
        material: 'Full-Grain Smooth Calfskin (REACH Certified)',
        hardware: 'YKK Excella Zipper · Brushed Gunmetal or Brass',
        lining: 'Padded Shock-Absorbent Cotton Herringbone',
        highlights: [
          'Integrated rear luggage pass-through for executive travel',
          'Hand-rolled solid core leather handles for ergonomic grip',
          'Custom interior leather patch for debossed brand crest',
        ],
      },
      de: {
        name: 'Vienna Ultra-Slim Aktentasche',
        shortDesc: 'Architektonische Business-Laptoptasche aus schwarzem Vollleder mit runden Henkeln.',
        description:
          'Entwickelt für Menswear- und Unisex-Luxusmarken. Verbindet ein schlankes 7-cm-Profil mit gepolstertem 16-Zoll-Laptopfach, Trolley-Schlaufe und YKK-Excella-Metallreißverschlüssen.',
        material: 'Glattes Vollkalbsleder (REACH-konform)',
        hardware: 'YKK Excella Reißverschluss · Gunmetal oder Messing',
        lining: 'Gepolstertes Baumwoll-Fischgrätfutter',
        highlights: [
          'Integrierte Trolley-Aufsteckfunktion für Geschäftsreisen',
          'Handgerollte Ledergriffe mit formstabilem Kern',
          'Leder-Innenpatch für individuelle Markenprägung',
        ],
      },
      fr: {
        name: 'Porte-Documents Fin Vienna',
        shortDesc: 'Porte-documents architectural en cuir pleine fleur noir aux poignées roulées.',
        description:
          'Pensé pour les maisons masculines et unisexes. Allie un profil fin de 7 cm, un compartiment matelassé 16 pouces, un passant valise arrière et des fermetures YKK Excella.',
        material: 'Veau Lisse Pleine Fleur (Certifié REACH)',
        hardware: 'Zip YKK Excella · Gunmetal ou Laiton Brossé',
        lining: 'Coton chevrons matelassé anti-chocs',
        highlights: [
          'Passant trolley intégré au dos pour les déplacements',
          'Poignées roulées main à âme renforcée pour un confort durable',
          'Écusson intérieur en cuir prêt pour votre logo embossé',
        ],
      },
    },
  },
  {
    slug: 'nordic-minimal-backpack',
    sku: 'AV-P05',
    category: 'backpack',
    featured: false,
    image: productBackpackImg,
    moq: '60 pcs / color',
    sampleLead: '10–12 days',
    bulkLead: '30–35 days',
    dimensions: '30 × 41 × 13 cm',
    swatches: [
      { name: 'Saddle Tan', hex: '#8A5B3A' },
      { name: 'Obsidian', hex: '#1C1B1A' },
      { name: 'Olive Stone', hex: '#5A5848' },
    ],
    copy: {
      en: {
        name: 'Nordic Geometric Leather Backpack',
        shortDesc: 'Chrome-free vegetable-tanned saddle leather backpack with concealed magnetic flap.',
        description:
          'Designed for Scandinavian and DACH minimalist brands. Clean geometric lines conceal a padded 15-inch laptop vault, breathable quilted back panel, and ergonomic leather-backed straps.',
        material: 'Vegetable-Tanned Saddle Leather (Chrome-Free)',
        hardware: 'Concealed Magnetic Clasp & Solid Brass Buckles',
        lining: 'Heavyweight Unbleached Organic Cotton Canvas',
        highlights: [
          'Develops a distinctive warm patina with daily use',
          'Hidden side-zip quick access to main laptop compartment',
          'Optional GRS-certified recycled vegan leather edition',
        ],
      },
      de: {
        name: 'Nordic Geometrischer Lederrucksack',
        shortDesc: 'Chromfreier pflanzlich gegerbter Rucksack mit verdecktem Magnetüberschlag.',
        description:
          'Speziell für skandinavische und DACH-Minimalismus-Marken entworfen. Klare Linien verbergen ein gepolstertes 15-Zoll-Laptopfach und ergonomische Schulterriemen.',
        material: 'Pflanzlich Gegerbtes Sattelleder (Chromfrei)',
        hardware: 'Verdeckter Magnetverschluss & Messingschnallen',
        lining: 'Schwerer ungebleichter Bio-Baumwoll-Canvas',
        highlights: [
          'Entwickelt im Alltag eine charaktervolle warme Patina',
          'Verdeckter seitlicher Schnellzugriff auf das Laptopfach',
          'Optional in GRS-zertifiziertem veganem Leder erhältlich',
        ],
      },
      fr: {
        name: 'Sac à Dos Géométrique Nordic',
        shortDesc: 'Sac à dos en cuir tannage végétal sans chrome à rabat aimanté dissimulé.',
        description:
          'Conçu pour les maisons minimalistes européennes. Sa silhouette géométrique épurée dissimule un compartiment ordinateur 15 pouces et des bretelles ergonomiques.',
        material: 'Cuir Sellier Tannage Végétal (Sans Chrome)',
        hardware: 'Fermoir Aimanté Invisible & Boucles Laiton Massif',
        lining: 'Toile épaisse en coton biologique écru',
        highlights: [
          'Se patine chaleureusement au fil des années d’utilisation',
          'Accès latéral zippé discret vers le compartiment ordinateur',
          'Déclinable en cuir végan recyclé certifié GRS',
        ],
      },
    },
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((p) => p.featured);
}
