import content from '../content.json';

export type Detail = {group: Group; title: string; images: string[]; body: string[]; list: string[]; summary: string};
export type Group = 'expertise' | 'services' | 'insights';

const c = content as unknown as {groups: Record<Group, string[]>; pages: Record<string, Detail>; meta: Record<string, string>; linkedin: [string, string][]};

export const groups = c.groups;
export const details = c.pages;
export const linkedin = c.linkedin;

export const groupInfo: Record<Group, {label: string; index: string; intro: string}> = {
  expertise: {
    label: 'Our Expertise',
    index: '/our-expertise.html',
    intro: 'We have specialised, dedicated teams for the development and support of all SAP products.',
  },
  services: {
    label: 'Our Services',
    index: '/our-services.html',
    intro: 'Consulting, engineering, operations and people: the services that keep SAP landscapes and the teams behind them moving.',
  },
  insights: {
    label: 'Insights',
    index: '/insights.html',
    intro: 'The technologies our clients ask us about most, and how we look at them.',
  },
};

export const shortName: Record<string, string> = {
  '/sap-hana.html': 'S/4HANA',
  '/sap-fiori.html': 'Fiori',
  '/sap-cloud-platform.html': 'Cloud Platform',
  '/sap-mobility.html': 'Mobility',
  '/mobile-infrastructure.html': 'Mobile Infrastructure',
  '/sap-ecc.html': 'ECC',
  '/sap-hana-analytics.html': 'HANA Analytics',
};

export const serviceIcons: Record<string, string> = {
  '/consulting-and-support.html': '/legacy/images/Services/Home Services/consulting.png',
  '/product-development-engineering.html': '/legacy/images/Services/Home Services/product-development.png',
  '/bpo-services.html': '/legacy/images/Services/Home Services/bpo.png',
  '/staffing.html': '/legacy/images/Services/Home Services/human-resources.png',
  '/corporate-training.html': '/legacy/images/Services/Home Services/training.png',
  '/hire-train-and-deploy.html': '/legacy/images/Services/Home Services/hired.png',
};

export const company = {
  phone: '+91 84312 89089',
  phoneHref: 'tel:+918431289089',
  email: 'info@samkhyatec.com',
  cal: 'https://cal-assoc.com/',
  qwaj: 'https://www.qwajtechnologies.com/',
  careersForm: 'https://forms.gle/Bua4Ga8XvntF1f1N9',
  contactForm: 'https://docs.google.com/forms/d/e/1FAIpQLScE8ETwNvVLgyemwRl6R_62FUtheepnOKL_FXvpzvaADXOwqw/viewform?embedded=true',
  map: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.711511430691!2d77.761572!3d13.054026100000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae0f0030b32271%3A0x500b2c0f77047021!2sSamkhya%20Technologies%20Private%20Limited!5e0!3m2!1sen!2sin!4v1737962356290!5m2!1sen!2sin',
  linkedin: 'https://www.linkedin.com/company/samkhya-technologies-pvt-ltd/',
  offices: [
    {city: 'Bengaluru', lines: ['9th Floor, Unit A 901, Signature Tower', 'Brigade Golden Triangle, next to Zoho Corporation', 'Bengaluru 560049']},
    {city: 'Coimbatore', lines: ['No. C-23, Tank Street, Elysium Casa Del Sol', 'Chinna Mettupalayam, Saravanampatti', 'Coimbatore, Tamil Nadu 641035']},
    {city: 'Katy, Texas', lines: ['No. 8003, Bulrush Canyon Trail', 'Katy, Texas 77494', 'United States of America']},
  ],
};

export const about = {
  lead: 'Samkhya is a division of CAL & Associates, USA, a leading SAP Services Partner providing niche software services and solutions.',
  offices: 'Headquartered in Bengaluru, India, Samkhya has offices in Bengaluru, Hyderabad, Coimbatore and the USA.',
  customers:
    'With the goal of optimising customer value, we have built a track record of customer satisfaction and a wide portfolio of customers in India, Singapore, Africa, Europe and the U.S. They include Fortune 500 companies as well as small and mid-size businesses.',
  regions: ['India', 'Singapore', 'Africa', 'Europe', 'United States'],
  sectors: ['FMCG', 'Oil & Gas', 'Automotive', 'Energy', 'Electronics', 'Pharmaceutical'],
  mission: [
    'Exceed our customers’ expectations with innovative assurance, development and application services for their operations. Globally. 24/7.',
    'Make your work less work, with applications that are intuitive and quick to deploy.',
    'Help you increase value at any stage of your digital transformation journey.',
    'Improve user experience by reducing business complexity, increasing revenue, driving productivity and giving clients a competitive advantage.',
  ],
  vision: [
    'Deliver the highest levels of service through high performance, continuous improvement and outstanding efficiency.',
    'Be one of the most trusted partners for SAP product implementation.',
  ],
  values: [
    ['Commitment', 'We are dedicated to the long-term development and success of our clients and our people. We believe that embracing diversity leads to greater results for our people, our clients and society.'],
    ['Teaming', 'We share knowledge, tools and resources to get the best possible outcomes for our clients, our firm and our people. We help others succeed and celebrate individual and team accomplishments.'],
    ['Excellence', 'We lead by example to achieve our goals, and we work hard to exceed our clients’ expectations.'],
  ] as [string, string][],
  promises: [
    ['Challenging projects', 'We look forward to demanding client engagements. They are where we stand out.'],
    ['Current with the market', 'We adopt and implement new SAP releases and practices early, so our clients follow the latest standards.'],
    ['Faster everyday work', 'We review our clients’ processes regularly to speed up their day-to-day work.'],
  ] as [string, string][],
};

export const partners = [
  {
    name: 'CAL & Associates',
    href: 'https://cal-assoc.com/',
    logo: '/legacy/images/partnership/cal-associates.PNG',
    text: 'CAL & Associates provides third-party support for SAP products and solutions, so you can focus on smooth, business-as-usual technology operations with your existing SAP Business Suite investment and applications, without the need for upgrades or enhancement packs.',
  },
  {
    name: 'Qwaj Technologies',
    href: 'https://www.qwajtechnologies.com/',
    logo: '/legacy/images/partnership/qwajtechnologies.png',
    text: 'QWAJ Technologies has transformed staffing practices with artificial intelligence, building a bridge between employers and job seekers. By recognising talent, identifying solutions and valuing relationships, it delivers local, global and industry expertise.',
  },
];

export const nav: {label: string; href: string; group?: Group}[] = [
  {label: 'About', href: '/about-us.html'},
  {label: 'Expertise', href: '/our-expertise.html', group: 'expertise'},
  {label: 'Services', href: '/our-services.html', group: 'services'},
  {label: 'Insights', href: '/insights.html', group: 'insights'},
  {label: 'Partnership', href: '/partnership.html'},
  {label: 'Clients', href: '/clients.html'},
  {label: 'Careers', href: '/careers.html'},
];

export const titles: Record<string, string> = {
  '/': 'Samkhya Technologies | SAP services and solutions',
  '/about-us.html': 'About us | Samkhya Technologies',
  '/our-expertise.html': 'Our expertise | Samkhya Technologies',
  '/our-services.html': 'Our services | Samkhya Technologies',
  '/insights.html': 'Insights | Samkhya Technologies',
  '/partnership.html': 'Partnership | Samkhya Technologies',
  '/clients.html': 'Clients | Samkhya Technologies',
  '/careers.html': 'Careers | Samkhya Technologies',
  '/contact-us.html': 'Contact | Samkhya Technologies',
  '/blog.html': 'Blog | Samkhya Technologies',
};
