export const SITE_CONFIG = {
  brandName: 'ATELIER VÉRA',
  tagline: 'Private Label & ODM Leather Goods Manufacturer',
  domain: 'https://leather-odm-site.pages.dev',
  email: 'odm@atelier-vera.com',
  whatsappNumber: '8613800138000', // Replace with your actual WhatsApp number (digits only, with country code)
  whatsappDisplay: '+86 138 0013 8000',
  location: 'Guangzhou & Milan Design Desk',
  address: 'No. 88 Shiling Leather Avenue, Huadu District, Guangzhou, China',
  foundedYear: 2011,
  // Static form endpoint: replace with your Web3Forms access key, Formspree URL, or Cloudflare Pages Function (/api/inquiry)
  inquiryEndpoint: '/api/inquiry',
  web3FormsAccessKey: '', // Optional: paste your free Web3Forms key here for zero-backend email delivery
  certifications: ['LWG Gold Rated Tannery', 'BSCI Audited', 'ISO 9001:2015', 'REACH Compliant'],
  metrics: {
    years: '15+',
    moq: '50 pcs',
    samplingDays: '7–10 Days',
    monthlyCapacity: '35,000+',
  },
} as const;
