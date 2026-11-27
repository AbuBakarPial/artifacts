/* ------------------------------------------------------------------
   Single source of truth for all portfolio content.
   Everything rendered on the page comes from this file.
------------------------------------------------------------------- */

export const profile = {
  name: "Md. Abu Bakar Siddique",
  shortName: "Abu Bakar Siddique",
  alias: "ABS",
  handle: "AbuBakarPial",
  location: "Dhaka, Bangladesh",
  coordinates: "23.8103° N / 90.4125° E",
  timezone: "Asia/Dhaka",
  email: "sidd.abakar@gmail.com",
  phone: "+880 1775 811122",
  phoneHref: "tel:+8801775811122",
  linkedin: "https://bd.linkedin.com/in/abu-bakar-pial",
  github: "https://github.com/AbuBakarPial",
  cvPath: "./cv.pdf",
  photoPath: "./profile.jpg",
  status: "Open to opportunities",
  roles: [
    "DevSecOps Engineer",
    "Cloud Architect",
    "Security Practitioner",
    "Flutter Developer",
  ],
  tagline:
    "Bridging cloud infrastructure, mobile engineering and offensive security to deliver enterprise-grade systems for government and private sectors.",
} as const;

export const stats = [
  { value: 3, suffix: "+", label: "Years in production" },
  { value: 10, suffix: "+", label: "Certifications held" },
  { value: 4, suffix: "+", label: "Major systems shipped" },
  { value: 24, suffix: "/7", label: "Infrastructure uptime" },
] as const;

export const capabilities = [
  {
    code: "CAP-01",
    title: "Cloud Architecture",
    description:
      "Oracle OCI, APEX, Docker and CI/CD pipelines — enterprise cloud deployments from provisioning to production.",
  },
  {
    code: "CAP-02",
    title: "Offensive Security",
    description:
      "Penetration testing, OSINT, vulnerability assessment and threat intelligence against real infrastructure.",
  },
  {
    code: "CAP-03",
    title: "Mobile Engineering",
    description:
      "Flutter and Dart with clean MVVM architecture — cross-platform applications shipped to both app stores.",
  },
  {
    code: "CAP-04",
    title: "Infrastructure",
    description:
      "Windows and Linux servers, Active Directory and network administration in mission-critical environments.",
  },
] as const;

export interface Project {
  file: string;
  title: string;
  category: string;
  impact: string;
  year: string;
  description: string;
  highlights: string[];
  tech: string[];
  featured?: boolean;
}

export const projects: Project[] = [
  {
    file: "FILE-01",
    title: "Sharodio Shurokkha",
    category: "Government security",
    impact: "National scale",
    year: "2024",
    description:
      "Multi-tier incident response ecosystem for real-time election security monitoring and rapid mobilization across Bangladesh.",
    highlights: [
      "Role-based hierarchical observer modules with live geospatial heatmaps",
      "GPS-based click-to-call responder directories",
      "Real-time field navigation for command coordination",
    ],
    tech: ["Flutter", "Firebase", "Google Maps API", "Realtime DB"],
    featured: true,
  },
  {
    file: "FILE-02",
    title: "Location Finder",
    category: "Utility application",
    impact: "Production app",
    year: "2023",
    description:
      "BTS tower data visualization system with enterprise-grade architecture, deployed on Google Play and the Apple App Store.",
    highlights: [
      "MVVM structure built on Riverpod architecture",
      "Device IMEI binding and location tracking",
      "Cross-platform release to both app stores",
    ],
    tech: ["Flutter", "Riverpod", "Google Maps", "REST API"],
  },
  {
    file: "FILE-03",
    title: "Marriage & Divorce Registration",
    category: "Government digital service",
    impact: "Citizens portal",
    year: "2023",
    description:
      "Secure digital registry system with national ID verification and full regulatory compliance for civil records.",
    highlights: [
      "NID (national ID) verification integration",
      "Automated certificate generation",
      "Data privacy regulation compliance",
    ],
    tech: ["Flutter", "Oracle APEX", "PostgreSQL", "Security APIs"],
  },
  {
    file: "FILE-04",
    title: "Attack Detection Lab",
    category: "Cybersecurity research",
    impact: "Research lab",
    year: "2025",
    description:
      "Comprehensive security lab simulating a corporate network environment for threat detection research and blue-team training.",
    highlights: [
      "Active Directory attack scenario simulations",
      "SSH honeypot (Cowrie) implementation",
      "Wazuh SIEM with custom detection rules",
      "MITRE ATT&CK framework mapping",
    ],
    tech: ["Wazuh SIEM", "Active Directory", "Cowrie", "Kali Linux", "VMware"],
  },
];

export interface Experience {
  role: string;
  org: string;
  location: string;
  period: string;
  current?: boolean;
  log: string[];
}

export const experience: Experience[] = [
  {
    role: "Assistant Software Engineer",
    org: "Ministry of Home Affairs",
    location: "Dhaka, Bangladesh",
    period: "Sep 2022 — present",
    current: true,
    log: [
      "Develop and maintain mobile applications for internal and public services",
      "Oversee secure server deployments and system availability",
      "Implement security controls for data privacy, access management and verification systems",
      "Support critical IT infrastructure in an office environment",
    ],
  },
  {
    role: "XML Programmer",
    org: "Intellier Ltd.",
    location: "Dhaka, Bangladesh",
    period: "Aug 2022 — Sep 2022",
    log: [
      "Optimized data structures and XML configurations for enterprise software",
      "Streamlined data exchange protocols with cross-functional teams",
    ],
  },
  {
    role: "Quality Assurance Engineer",
    org: "Vcube Soft And Tech",
    location: "Dhaka, Bangladesh",
    period: "Jun 2022 — Jul 2022",
    log: [
      "Conducted manual and automated testing for reliability and security compliance",
      "Identified vulnerabilities and performance bottlenecks pre-production",
    ],
  },
  {
    role: "Flutter Trainer",
    org: "ICT Division, Bangladesh",
    location: "Dhaka, Bangladesh",
    period: "Sep 2021 — Dec 2021",
    log: [
      "Trained aspiring developers in mobile architecture, state management and secure coding practices",
    ],
  },
];

export interface SkillGroup {
  id: string;
  title: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "cloud_devops",
    title: "Cloud & DevOps",
    skills: [
      "Oracle Cloud Infrastructure",
      "Oracle APEX",
      "Docker",
      "CI/CD pipelines",
      "VMware ESXi",
      "VirtualBox",
      "Cloud deployment",
    ],
  },
  {
    id: "security",
    title: "Security & Privacy",
    skills: [
      "Penetration testing",
      "Vulnerability assessment",
      "OSINT & threat intel",
      "Digital privacy & data protection",
      "Security auditing",
      "Secure application design",
    ],
  },
  {
    id: "development",
    title: "Software Development",
    skills: [
      "Flutter & Dart",
      "Clean architecture (MVVM)",
      "Riverpod",
      "GetX",
      "Provider",
      "RESTful API design",
      "Firebase (Auth, Firestore, FCM)",
    ],
  },
  {
    id: "sysadmin",
    title: "System Administration",
    skills: [
      "Windows Server",
      "Active Directory",
      "Linux (Debian, Fedora, Arch)",
      "Server hardening",
      "Network troubleshooting",
      "DNS / DHCP configuration",
    ],
  },
  {
    id: "databases",
    title: "Databases",
    skills: ["MySQL", "PostgreSQL", "Firebase Firestore", "SQL optimization"],
  },
  {
    id: "tooling",
    title: "Tools & Platforms",
    skills: [
      "Git & GitHub",
      "Wazuh SIEM",
      "Kali Linux",
      "OpenBullet",
      "MITRE ATT&CK",
    ],
  },
];

export interface Certification {
  title: string;
  issuer: string;
  category: "Cloud" | "Security" | "Development";
}

export const certifications: Certification[] = [
  {
    title: "OCI 2025 DevOps Professional",
    issuer: "Oracle",
    category: "Cloud",
  },
  {
    title: "Oracle APEX Cloud Developer Professional",
    issuer: "Oracle",
    category: "Cloud",
  },
  {
    title: "OCI 2025 Foundations Associate",
    issuer: "Oracle",
    category: "Cloud",
  },
  { title: "Ethical Hacker", issuer: "CISCO", category: "Security" },
  {
    title: "Junior Cybersecurity Analyst",
    issuer: "CISCO",
    category: "Security",
  },
  {
    title: "Network Defense Essentials",
    issuer: "EC-Council",
    category: "Security",
  },
  {
    title: "Ethical Hacking Essentials",
    issuer: "EC-Council",
    category: "Security",
  },
  {
    title: "In-House Hacking & Pen Testing Lab",
    issuer: "EC-Council",
    category: "Security",
  },
  { title: "Learn-A-Thon", issuer: "CISCO", category: "Development" },
  {
    title: "Cloud Community Days India",
    issuer: "GDG Cloud India",
    category: "Cloud",
  },
];

export const education = [
  {
    degree: "B.Sc. in Computer Science & Engineering",
    institution: "Daffodil International University",
    year: "2021",
    result: "GPA 3.33",
  },
  {
    degree: "Higher Secondary Certificate",
    institution: "Chuadanga Govt. College",
    year: "2016",
    result: "GPA 4.33",
  },
  {
    degree: "Secondary School Certificate",
    institution: "V.J. Govt. High School",
    year: "2014",
    result: "GPA 4.94",
  },
] as const;

export const tickerItems = [
  "Cloud architecture",
  "Offensive security",
  "Flutter engineering",
  "SIEM & detection",
  "Server hardening",
  "Oracle OCI / APEX",
  "CI/CD pipelines",
  "Threat intelligence",
  "Active Directory",
  "Clean architecture",
] as const;

export const navSections = [
  { id: "profile", code: "01", label: "Profile" },
  { id: "operations", code: "02", label: "Operations" },
  { id: "service-log", code: "03", label: "Service log" },
  { id: "modules", code: "04", label: "Modules" },
  { id: "credentials", code: "05", label: "Credentials" },
  { id: "contact", code: "06", label: "Contact" },
] as const;
