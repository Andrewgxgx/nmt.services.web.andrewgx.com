export interface NavigationLink {
  label: string;
  href: string;
}

export interface DeveloperAttribution {
  name: string;
  url: string;
}

export interface ShowcaseImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

interface SiteConfig {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  baseUrl: string;
  navigation: NavigationLink[];
  contact: {
    email: string;
    phone: string;
    address: string;
  };
  footer: {
    privacyPolicyUrl: string;
    poweredBy: {
      andrewGx: DeveloperAttribution;
      gxServices: DeveloperAttribution;
    };
  };
  showcaseImages: ShowcaseImage[];
}

export const siteConfig: SiteConfig = {
  name: 'NAING MYITT THAR',
  shortName: 'NMT',
  tagline: 'Excellence in Clinical Care',
  description:
    'Naing Myitt Thar Clinic provides premium healthcare services with a commitment to excellence, compassion, and advanced medical treatments.',
  baseUrl: 'https://nmt-website.web.services.andrewgx.com',
  navigation: [
    { label: 'Home', href: './#hero' },
    { label: 'About', href: './#about' },
    { label: 'Services', href: './#showcase' },
    { label: 'Contact', href: './#contact' },
    { label: 'News', href: '/news' },
  ],
  contact: {
    email: 'hello@andrewgx.com',
    phone: '+95 999999999',
    address: 'Yangon, Myanmar',
  },
  footer: {
    privacyPolicyUrl: 'https://docs.andrewgx.com/legal/andrewgxcom/privacy-policy/',
    poweredBy: {
      andrewGx: { name: 'AndrewGx', url: 'https://andrewgx.com' },
      gxServices: { name: 'Gx Services', url: 'https://web.andrewgx.com' },
    },
  },
  showcaseImages: [
    {
      src: './showcase/1.jpg',
      alt: 'Modern Clinic Interior',
      width: 600,
      height: 400,
    },
    {
      src: '/showcase/2.jpg',
      alt: 'Consultation Room',
      width: 600,
      height: 400,
    },
    {
      src: '/showcase/3.jpg',
      alt: 'Advanced Medical Equipment',
      width: 600,
      height: 400,
    },
    {
      src: '/showcase/4.jpg',
      alt: 'Patient Care Area',
      width: 600,
      height: 400,
    },
    {
      src: '/showcase/5.jpg',
      alt: 'Pharmacy Section',
      width: 600,
      height: 400,
    },
    {
      src: '/showcase/6.jpg',
      alt: 'Reception Lounge',
      width: 600,
      height: 400,
    },
  ],
};