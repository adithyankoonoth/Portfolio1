export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  description: string;
  note?: string;
  current?: boolean;
}

export interface ProjectItem {
  index: string;
  fileTag: string;
  title: string;
  subtitle?: string;
  description: string;
  tech: string[];
  url: string;
  ctaLabel: string;
  featured?: boolean;
  handwrittenNote?: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export const PROFILE = {
  name: 'Adithyan K',
  shortName: 'Adithyan',
  handle: 'adithyan.k',
  eyebrow: 'Explorer · Tinkerer · Maker',
  tagline:
    'It started by breaking things open just to see what lived inside. Today I build at the intersection of embedded systems, open-source hardware, and the future of intelligent machines.',
  roles: [
    'Satellite Systems Intern @ GAIA Space',
    'Embedded Systems & PCB Designer',
    'Open-Source Builder & Community Lead',
    'Applied AI & Real-Time Systems Maker',
  ],
  location: 'Keralam, India',
  institution: 'SCMS School of Engineering and Technology',
  manifesto:
    "I'm a driven 4th-year ECE student at SCMS School of Engineering and Technology, passionate about leveraging cutting-edge technologies and open-source platforms to build innovative hardware-software solutions. My focus lies in microcontroller architecture, PCB designing, and embedded programming — bridging the gap between hardware reality and software intelligence. I'm always pushing the boundaries of what's possible with constrained systems. I lead communities, mentor peers, and contribute to open-source to make technology more accessible for everyone.",
  aboutParagraphs: [
    'As a kid, nothing stayed in one piece around me — I used to break things open just to see what was inside, and try to make something new out of the parts.',
    'That same curiosity still drives everything I build today. Whether I am working on electronics, writing software, or mentoring fellow makers on campus, I still approach every problem the same way: open it up, see how it ticks, and create something new.',
  ],
  stats: [
    { value: '4th', label: 'Year ECE Student' },
    { value: '7+', label: 'Shipped Projects' },
    { value: '5+', label: 'Leadership Roles' },
    { value: '∞', label: 'Ideas to Build' },
  ],
};

export const SKILLS: SkillCategory[] = [
  {
    id: 'core',
    title: 'Core Engineering',
    subtitle: 'Silicon, circuits & architecture',
    items: [
      'Embedded Systems',
      'Microcontrollers',
      'PCB Design',
      'Digital & Analog Circuits',
      'Circuit Simulation',
      'Computer Architecture',
      'IoT Systems',
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Low-level firmware to web',
    items: ['C', 'Embedded C', 'Python', 'Verilog / HDL', 'HTML / CSS / JavaScript'],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    subtitle: 'CAD, EDA & simulation suites',
    items: [
      'KiCad',
      'LTSpice',
      'Arduino IDE',
      'Keil µVision',
      'Vivado Design Suite',
      'VS Code',
      'Git & GitHub',
    ],
  },
  {
    id: 'hardware',
    title: 'Hardware & Comms',
    subtitle: 'Boards, buses & wireless links',
    items: ['ESP32 / ESP8266', 'STM32', 'Arduino', 'Raspberry Pi', 'UART', 'I2C', 'ESP-NOW'],
  },
  {
    id: 'libraries',
    title: 'Libraries & AI',
    subtitle: 'ML, vision & interactive apps',
    items: [
      'NumPy',
      'Pandas',
      'Matplotlib',
      'scikit-learn',
      'OpenCV',
      'Streamlit',
      'Speech Recognition',
    ],
  },
  {
    id: 'leadership',
    title: 'Professional & Community',
    subtitle: 'Leading teams & ecosystems',
    items: [
      'Team Leadership',
      'Mentorship',
      'Event Hosting',
      'Public Speaking',
      'Communication',
      'Teamwork',
      'Problem Solving',
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: 'March 2026 — Present',
    role: 'Convener',
    organization: 'IIC SSET',
    description:
      "Leading the Institution's Innovation Council student committee, coordinating innovation initiatives, startup-oriented activities, ideation programs, and technical events across campus. Managing cross-functional student teams, mentoring innovators, and bridging students with institutional and industry opportunities.",
    note: 'driving campus innovation',
    current: true,
  },
  {
    period: 'April 2026 — November 2026',
    role: 'Satellite Engineering Intern',
    organization: 'GAIA Space PVT LTD.',
    description:
      'Working on satellite systems engineering, contributing to the development of space-grade hardware and embedded systems for satellite missions.',
    note: 'space-grade hardware!',
    current: true,
  },
  {
    period: 'June 2025 — June 2026',
    role: 'Campus Lead',
    organization: 'TinkerHub SSET',
    description:
      'Led the TinkerHub community at SSET by organizing technical workshops, peer-learning sessions, hackathons, and collaborative projects. Built an active maker culture helping students get started with development, open source, and emerging technologies.',
    note: 'maker culture',
  },
  {
    period: 'March 2025 — March 2026',
    role: 'Innovation Coordinator',
    organization: 'IIC SSET',
    description:
      'Fostered innovation across campus through hands-on workshops, ideation sprints, and hackathons.',
  },
  {
    period: 'June 2024 — June 2025',
    role: 'Executive Committee Member',
    organization: 'FOSS Club SSET',
    description:
      'Promoted open-source culture within campus by organizing events, Linux/Git sessions, and mentoring students.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    index: '00',
    fileTag: 'aakaasham.py',
    title: 'Aakaasham (ആകാശം)',
    subtitle: 'Astronomical Visibility ML Predictor',
    description:
      'A Kerala-focused astronomical event predictor and sky visibility classifier. Combines a RandomForest ML model with Skyfield ephemeris data and Open-Meteo weather forecasts to predict when celestial events will actually be visible from your location, served through an interactive Streamlit dashboard.',
    tech: ['Python', 'scikit-learn', 'RandomForest', 'Skyfield', 'Open-Meteo', 'Streamlit'],
    url: 'https://github.com/adithyankoonoth',
    ctaLabel: 'View Project',
    featured: true,
    handwrittenNote: 'ML meets stargazing ✨',
  },
  {
    index: '05',
    fileTag: 'zerqon.exe',
    title: 'Zerqon AI',
    subtitle: 'Real-Time Conversational Co-Pilot',
    description:
      'A Windows desktop app that listens to conversations in real time and suggests timely, contextual responses — built to help users ace job interviews and client handling meetings. Acts as an invisible co-pilot, analysing speech and surfacing smart reply suggestions under pressure.',
    tech: ['Python', 'Windows App', 'Speech Recognition', 'AI / LLM', 'Real-time NLP'],
    url: 'https://github.com/adithyankoonoth',
    ctaLabel: 'Explore Build',
    featured: true,
    handwrittenNote: 'invisible AI co-pilot',
  },
  {
    index: '01',
    fileTag: 'airlert.ino',
    title: 'Airlert',
    description:
      'Carbon Monoxide poisoning prevention and alert system for automotive cabins. Uses an MQ-7 sensor with ESP8266 to detect dangerous CO levels and triggers an audible buzzer plus instant Android push notifications.',
    tech: ['Arduino', 'MQ-7 Sensor', 'Embedded C', 'ESP8266', 'IoT'],
    url: 'https://github.com/adithyankoonoth/Airlet',
    ctaLabel: 'View on GitHub',
    handwrittenNote: 'hardware safety net',
  },
  {
    index: '02',
    fileTag: 'platform.js',
    title: 'Project Submission Platform',
    description:
      'Full-stack web platform for hackathon participants. Features user authentication, an admin panel for event management, and real-time submission tracking built on a Supabase & PostgreSQL backend.',
    tech: ['HTML/CSS', 'JavaScript', 'Supabase', 'PostgreSQL'],
    url: 'https://github.com/adithyankoonoth/Project-Submission-Platform',
    ctaLabel: 'View on GitHub',
  },
  {
    index: '03',
    fileTag: 'roxy.py',
    title: 'Roxy: Voice Assistant',
    description:
      'Python-based voice chatbot performing tasks via natural voice commands — live weather updates, time queries, and web searches built with SpeechRecognition and pyttsx3.',
    tech: ['Python', 'SpeechRecognition', 'pyttsx3', 'API Integration'],
    url: 'https://github.com/adithyankoonoth/Python-Roxy-Assistant',
    ctaLabel: 'View on GitHub',
  },
  {
    index: '04',
    fileTag: 'attendance.html',
    title: 'KTU Attendance Tracker',
    description:
      'A fast utility that calculates exactly how many classes you need to attend (or can safely skip) to hit the mandatory 75% KTU requirement. Widely used by fellow students.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://github.com/adithyankoonoth/attendancecalculator',
    ctaLabel: 'View on GitHub',
    handwrittenNote: 'saved many semesters!',
  },
  {
    index: '06',
    fileTag: 'chayaspot.in',
    title: 'ChayaSpot',
    description:
      'A community-driven platform for chaya (tea) lovers to discover, rate, and add their favourite chaya spots across Kerala. Built for the culture — map your local tea haunt and let the community decide the best brew in town.',
    tech: ['React', 'HTML/CSS', 'Community', 'Maps'],
    url: 'https://chayaspot.in',
    ctaLabel: 'Visit ChayaSpot',
    handwrittenNote: 'built for the culture ☕',
  },
];

export const SOCIALS: SocialLink[] = [
  {
    label: 'Email',
    href: 'mailto:adithyankoonoth@gmail.com',
    handle: 'adithyankoonoth@gmail.com',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/adithyankoonoth',
    handle: '@adithyankoonoth',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/adithyankoonoth',
    handle: 'in/adithyankoonoth',
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com/offx.adithyan._',
    handle: '@offx.adithyan._',
  },
  {
    label: 'Substack',
    href: 'https://substack.com/@adithyankoonoth',
    handle: '@adithyankoonoth',
  },
];
