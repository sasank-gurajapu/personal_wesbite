export const SUMMARY =
  "Product manager working across AI, growth, and platform teams — most recently at Moloco, previously at Bicycle AI, CAY, Postman, and Deloitte, and pursuing a dual MBA/MS at Columbia."

export const EDUCATION = [
  {
    id: 'columbia',
    school: 'Columbia Business School & SEAS',
    degree: 'Dual MBA/MS, Technology & Product Management + Machine Learning & AI',
    dates: '2025 – May 2027',
    startYear: 2025,
    endYear: 2027 + 4 / 12,
    logo: '/logos/columbia-business-school.png',
  },
  {
    id: 'iit-guwahati',
    school: 'Indian Institute of Technology Guwahati',
    degree: 'B.Tech, Electronics and Electrical Engineering; Minor: Product Design',
    dates: '2015 – 2019',
    startYear: 2015,
    endYear: 2019,
    logo: '/logos/iit-guwahati.png',
  },
]

export const EXPERIENCES = [
  {
    id: 'moloco',
    company: 'Moloco',
    title: 'Product Manager, Trust & Safety (Intern)',
    dateRange: 'May 2026 – Aug 2026',
    year: 2026 + 4 / 12,
    logo: '/logos/moloco.png',
    description: [
      'Architected a tiered bid-evaluation and policy framework for restricted ad categories (RMG, prediction markets) by partnering with Legal and GTM teams, unlocking a $60M TAM in new supply while ensuring compliance across US/EU regulations.',
      'Shipped an LLM-based metadata review pipeline collaborating with Data and Engineering teams, incorporating a human-in-the-loop evaluation loop to achieve 99% precision and lift impressions by 120%.',
      'Launched a self-serve controls MVP for restricted advertisers working alongside Engineering, Data, and UX teams, cutting onboarding time by 85%.',
    ],
  },
  {
    id: 'bicycle-ai',
    company: 'Bicycle AI',
    title: 'Senior Product Manager, Customer Growth',
    dateRange: '2024 – 2025',
    year: 2024,
    logo: '/logos/bicycle-ai.png',
    description: [
      'Converted proof-of-concept integrations (Kafka, Snowflake) into $100K+ contracts driving 10% ARR growth by tailoring Python analytics and OpenAI API prompts to deliver automated, client-specific business insights.',
      'Led $400K TCV (~40% ARR) customer deployment by collaborating across Bicycle (Data and Front-End Engineers) and client teams (Data Engineers), integrating Shopify, Kafka, Snowflake, and GCS into live production workflows.',
      'Established project management framework for a 5-member team, improving implementation timelines and customer adoption while accelerating proof-of-concepts to contract conversion.',
    ],
  },
  {
    id: 'cay',
    company: 'CAY',
    title: 'Chief Product Officer & Co-Founder',
    dateRange: '2023 – 2024',
    year: 2023,
    logo: '/logos/cay.png',
    deepDive: 'cay',
    description: [
      'Drove full product lifecycle from 0-1, designing prototypes informed by 50+ customer interviews, collaborating with the CTO on UI/UX implementation to address eCommerce collaboration pain points and validate product-market fit.',
      'Designed a cross-promotion plugin on Shopify enabling 25+ D2C brands (incl. Shark Tank startups) across 2,000+ daily orders to acquire customers at an 11% CTR — 50% higher than Meta/Google ads.',
      'Developed and tested customer similarity / collaborative filtering algorithms through user behavior modelling, increasing ROAS by 60% and reducing CPA by 20% across Meta and Google campaigns.',
    ],
  },
  {
    id: 'postman',
    company: 'Postman',
    title: 'Associate Program Manager',
    dateRange: '2021 – 2023',
    year: 2021,
    logo: '/logos/postman.png',
    deepDive: 'postman-all-initiatives',
    description: [
      'Proposed a data-driven pricing transformation from flat enterprise licenses to feature-based add-ons through cross-functional alignment with Sales, Product, and Revenue Operations leadership, generating $10M+ revenue increase.',
      'Delivered flexible licensing architecture with billing engineering and legal teams, replacing contract-based changes with self-service license management and capturing $5M+ additional revenue from 50+ enterprise customers.',
      'Built an ML churn prediction model on SQL (80%+ accuracy), preventing $2M+ ARR loss through proactive interventions.',
    ],
  },
  {
    id: 'deloitte',
    company: 'Deloitte',
    title: 'Consultant / Analyst',
    dateRange: '2019 – 2021',
    year: 2019,
    logo: '/logos/deloitte.png',
    deepDive: 'deloitte-usi',
    description: [
      'Scoped a $3M AWS migration (1,000+ servers) for a US FinTech client and led 50+ enterprise app migrations for a US bank, earning 6 awards.',
    ],
  },
]

// Same shape as SIDE_PROJECTS. A card with neither href nor deepDive renders
// without a "Read more" link.
export const RECENT_PROJECTS = [
  {
    id: 'cloudflare-open-registry',
    title: 'Cloudflare Open Registry: Product Proposal',
    blurb: 'A neutral registry that helps independent stores get found by AI shopping agents.',
    deepDive: 'cloudflare-open-registry',
  },
  {
    id: 'robust-llm-moderation',
    title: 'Robust LLM Moderation: Safety Guardrails on Aegis 2.0',
    blurb: 'Testing how well prompt moderation catches unsafe requests without blocking safe ones.',
    deepDive: 'robust-llm-moderation',
  },
]

export const SIDE_PROJECTS = [
  {
    id: 'wire',
    title: 'Wire',
    blurb: 'A Shopify app for digital downloads — ★5 rated on the Shopify App Store.',
    deepDive: 'wire',
  },
  {
    id: 'job-project',
    title: 'The Job Project',
    blurb: 'A talent directory exclusive to IIT Guwahati — 5K MAU and 100+ job referrals within a month.',
    href: 'https://www.linkedin.com/company/the-job-project-iit-guwahati-talent-directory/about/?viewAsMember=true',
  },
  {
    id: 'responsible-step',
    title: 'Responsible Step',
    blurb:
      'A social-agreement system design proposal submitted to India’s "Innovate COVID-19" initiative for containing pandemic spread in urban areas.',
    href: 'https://docs.google.com/presentation/d/1J707SLcFzEJofYkkxCaf1SbHwGFK9yTGJaCd1nx49M4/edit?usp=sharing',
  },
  {
    id: 'survey-aggregator',
    title: 'Decentralised Survey Aggregator',
    blurb: 'An Ethereum + IPFS survey platform for secure data and transactions, built at EthIndia 2018.',
    href: 'https://devfolio.co/projects/thissurvey',
  },
]

export const PUBLICATIONS = [
  {
    id: 'softcom-2019',
    title: 'Spectrum Allocation and Power Management using Markov Chains and Beamforming in Underlay Cognitive Radios',
    venue: 'Softcom 2019, Croatia',
    href: 'https://ieeexplore.ieee.org/document/8903786',
  },
]
