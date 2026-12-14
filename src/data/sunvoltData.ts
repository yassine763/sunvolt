export interface HeroSlide {
  id: string;
  headline: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  projectTitle: string;
  projectLocation: string;
  projectOutput: string;
  previewImage: string;
}

export interface ShowcaseProject {
  id: string;
  title: string;
  location: string;
  capacity: string;
  annualYield: string;
  carbonOffset: string;
  summary: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export interface MissionDetail {
  id: string;
  title: string;
  summary: string;
  metric: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  email: string;
  role: string;
  rating: string;
  stars: number;
  quote: string;
  initials: string;
  avatarBg: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'solar-power',
    headline: 'Experience the Benefits of Solar Power',
    subtitle:
      "Every panel is a step towards a cleaner, healthier planet. By harnessing the sun's energy, you're reducing your carbon footprint.",
    image: '/src/assets/images/hero_solar_engineers_1797164514853.jpg',
    imageAlt: 'Two solar engineers inspecting photovoltaic panel arrays beside a wind turbine at dusk',
    projectTitle: 'Solstice Valley Hybrid Array',
    projectLocation: 'Boulder County, CO',
    projectOutput: '42.6 MW Peak Clean Output',
    previewImage: '/src/assets/images/solar_turbine_closeup_1797164515845.jpg',
  },
  {
    id: 'hybrid-grid',
    headline: 'Clean Energy Engineered for Every Roof',
    subtitle:
      'High-efficiency monocrystalline arrays paired with smart battery storage deliver reliable power day and night.',
    image: '/src/assets/images/solar_wind_hybrid_1797164514339.jpg',
    imageAlt: 'Angled blue solar panel rows beneath wind turbines under a clear azure sky',
    projectTitle: 'Clearwater Community Microgrid',
    projectLocation: 'Sacramento, CA',
    projectOutput: '18.4 MW Solar + Storage',
    previewImage: '/src/assets/images/wind_turbine_meadow_1797164515015.jpg',
  },
  {
    id: 'utility-scale',
    headline: 'Sustainable Power That Pays Back Daily',
    subtitle:
      'Cut monthly electricity bills from day one with precision system sizing, certified installation, and 25-year performance care.',
    image: '/src/assets/images/solar_turbine_closeup_1797164515845.jpg',
    imageAlt: 'Rows of deep blue photovoltaic panels catching sunlight beside a tall wind turbine',
    projectTitle: 'Mesa Verde Solar Park',
    projectLocation: 'Austin, TX',
    projectOutput: '64.0 MW Clean Grid Feed',
    previewImage: '/src/assets/images/hero_solar_engineers_1797164514853.jpg',
  },
];

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: 'public-space-wind',
    title: 'Public Space',
    location: 'Highland Meadow Grid · Oregon',
    capacity: '28.5 MW',
    annualYield: '76,400 MWh / yr',
    carbonOffset: '54,100 tons CO2 saved',
    summary:
      'Open-pasture wind generation designed with low-footprint access roads so agricultural grazing continues uninterrupted beneath clean power turbines.',
    image: '/src/assets/images/wind_turbine_meadow_1797164515015.jpg',
    imageAlt: 'Modern white wind turbine standing on green rolling hills under a cobalt blue sky',
    imagePosition: 'object-center',
  },
  {
    id: 'public-space-hybrid',
    title: 'Public Space',
    location: 'Suncrest Hybrid Park · Arizona',
    capacity: '34.2 MW',
    annualYield: '89,100 MWh / yr',
    carbonOffset: '63,200 tons CO2 saved',
    summary:
      'Co-located photovoltaic arrays and high-output wind turbines sharing a unified substation to balance peak daytime solar with evening wind generation.',
    image: '/src/assets/images/solar_wind_hybrid_1797164514339.jpg',
    imageAlt: 'Solar panel rows beneath three wind turbines under a bright blue sky',
    imagePosition: 'object-center',
  },
  {
    id: 'public-space-coastal',
    title: 'Public Space',
    location: 'Northwind Clean Corridor · Texas',
    capacity: '52.0 MW',
    annualYield: '134,800 MWh / yr',
    carbonOffset: '95,700 tons CO2 saved',
    summary:
      'Utility-grade solar tracking strings paired with next-generation wind capacity supplying predictable renewable electricity to municipal public facilities.',
    image: '/src/assets/images/solar_turbine_closeup_1797164515845.jpg',
    imageAlt: 'Photovoltaic solar arrays angled toward sunlight beside a modern wind turbine',
    imagePosition: 'object-right',
  },
];

export const MISSION_DETAILS: MissionDetail[] = [
  {
    id: 'mission',
    title: 'Company Mission Statement',
    summary:
      'Accelerate the transition to clean, affordable energy by designing durable solar and hybrid power systems built to perform reliably for 25+ years.',
    metric: '100% Renewable Focus since 2016',
  },
  {
    id: 'community',
    title: 'Community Involvement',
    summary:
      'Through neighborhood solar co-ops, municipal microgrid grants, and local technician training, we help public spaces and families access lower utility rates.',
    metric: '42 Community Solar Parks Funded',
  },
  {
    id: 'achievements',
    title: 'Our Achievements',
    summary:
      'Over 14,800 residential and commercial rooftops energized, generating 410+ GWh of clean electricity annually with a 99.4% system uptime record.',
    metric: '14,800+ Systems Installed',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'james-oliver',
    name: 'James Oliver',
    email: 'jamesoliver@gmail.com',
    role: 'Homeowner · Austin, TX',
    rating: '4.9',
    stars: 5,
    quote:
      'Sunvolt is the most professional, transparent, and thoughtful solar company I have ever worked with. After meeting with three other providers, it was clear their engineering team was in a class of their own.',
    initials: 'JO',
    avatarBg: 'from-[#1E3A5F] to-[#1070DB]',
  },
  {
    id: 'jenny-wilson',
    name: 'Jenny Wilson',
    email: 'jenny@gmail.com',
    role: 'Operations Lead · Denver, CO',
    rating: '5.0',
    stars: 5,
    quote:
      'Switching to Sunvolt was an absolute pleasure from site survey to grid activation. Top-notch craftsmanship, clean conduit work, and our electric bill dropped by 78% in the very first billing cycle.',
    initials: 'JW',
    avatarBg: 'from-[#0F4C81] to-[#2563EB]',
  },
  {
    id: 'liam-noah',
    name: 'Liam Noah',
    email: 'liam@gmail.com',
    role: 'Facility Director · San Diego, CA',
    rating: '5.0',
    stars: 5,
    quote:
      'Sunvolt made our transition to solar effortless. They handled every utility permit, battery backup sizing, and inspection ahead of schedule, and patiently answered every question along the way.',
    initials: 'LN',
    avatarBg: 'from-[#1E293B] to-[#0284C7]',
  },
  {
    id: 'elena-vance',
    name: 'Elena Vance',
    email: 'elena.vance@gmail.com',
    role: 'Property Owner · Portland, OR',
    rating: '4.9',
    stars: 5,
    quote:
      'From initial shade modeling to live monitoring setup, every step felt deliberate and well-organized. Even during cloudy Pacific Northwest winters, our storage array keeps daily costs predictable.',
    initials: 'EV',
    avatarBg: 'from-[#0F172A] to-[#1070DB]',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'install-time',
    question: 'How long does it take to install a solar panel system?',
    answer:
      'Installation time depends on system size and roof complexity, but most residential installations take one to two days once utility permits and engineering approvals are finalized.',
  },
  {
    id: 'incentives',
    question: 'Are there any government incentives for solar panels?',
    answer:
      'Yes. Homeowners and commercial property owners may qualify for the 30% Federal Residential Clean Energy Credit, state solar rebates, and net-metering credits that offset surplus energy sent back to the grid.',
  },
  {
    id: 'electricity-generation',
    question: 'How much electricity can a solar panel system generate?',
    answer:
      'A typical 8 kW residential solar array generates between 10,500 and 13,500 kWh per year depending on roof orientation, local sunlight hours, and shading—enough to cover 70% to 100% of an average household electricity load.',
  },
  {
    id: 'maintenance',
    question: 'Do solar panels require maintenance?',
    answer:
      'Solar panels have no moving parts and require minimal maintenance. Periodic rainwater rinsing and an annual performance check through the Sunvolt monitoring app keep panels operating at peak efficiency for 25+ years.',
  },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Quick Links',
    links: [
      { label: 'Home', href: '#home' },
      { label: 'About', href: '#about' },
      { label: 'Services', href: '#services' },
      { label: 'Blog', href: '#blog' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    title: 'About',
    links: [
      { label: 'About Us', href: '#about' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Terms', modal: 'terms' as const },
      { label: 'Contact us', modal: 'contact' as const },
      { label: 'Dashboard', modal: 'estimator' as const },
    ],
  },
  {
    title: 'Our Services',
    links: [
      { label: 'Installation & Monitoring', href: '#services' },
      { label: 'After Sales Service', href: '#benefits' },
      { label: 'Free Replacement', href: '#about' },
      { label: 'Warranty Claims', href: '#faq' },
      { label: 'Energy Equipments', href: '#solutions' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'News & Blogs', href: '#blog' },
      { label: 'Job & Careers', modal: 'contact' as const },
      { label: 'Events', href: '#services' },
      { label: 'Contact Sales', modal: 'contact' as const },
      { label: 'Supports', href: '#faq' },
    ],
  },
];
